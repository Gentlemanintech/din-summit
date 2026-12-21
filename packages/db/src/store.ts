import { desc, eq, inArray, sql } from "drizzle-orm";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { db } from "./index.ts";
import { contentDoc, contentVersion } from "./schema.ts";

/**
 * Where content lives: Postgres. Drafts, approvals, publishing and version
 * history all run here; uploaded files go to MEDIA_DIR on the server.
 */
export type StoredDoc = { id: string; data: Record<string, unknown>; deleted?: boolean };
export type DocState = {
  id: string;
  draft: Record<string, unknown> | null;
  draftRev: string | null;
  draftDeleted: boolean;
  published: Record<string, unknown> | null;
  publishedDeleted: boolean;
  updatedAt: string | null;
  updatedBy: string | null;
};

export class StaleDraftError extends Error {
  constructor(public docId: string) {
    super(`The draft of ${docId} changed after it was sent for approval.`);
  }
}

export type DraftOpts = { deleted?: boolean; liveSnapshot?: Record<string, unknown> };

export interface ContentStore {
  readonly kind: "postgres";
  listPublished(): Promise<StoredDoc[]>;
  listStates(): Promise<DocState[]>;
  getState(id: string): Promise<DocState>;
  /**
   * With deleted, data is ignored; liveSnapshot is the item as it is live now, kept so a
   * published deletion can be restored (items that only came from the built-in defaults have no stored copy).
   */
  saveDraft(id: string, data: Record<string, unknown>, by: string, opts?: DraftOpts): Promise<string>;
  discardDraft(id: string): Promise<void>;
  /** Publishes every draft at exactly the given revision, all or nothing. */
  publish(items: { id: string; rev: string }[], by: string): Promise<void>;
  restore(versionId: number, by: string): Promise<string>;
  uploadAsset(file: Buffer, filename: string, contentType: string): Promise<string>;
}

const emptyState = (id: string): DocState => ({
  id, draft: null, draftRev: null, draftDeleted: false, published: null, publishedDeleted: false, updatedAt: null, updatedBy: null,
});

async function recordVersion(id: string, data: Record<string, unknown> | null, deleted: boolean, by: string) {
  await db.insert(contentVersion).values({ docId: id, data, deleted, publishedBy: by });
}

/* ---------- Postgres ---------- */

class PostgresStore implements ContentStore {
  readonly kind = "postgres" as const;

  async listPublished() {
    const rows = await db.select().from(contentDoc);
    return rows
      .filter((r) => r.published || r.publishedDeleted)
      .map((r) => ({ id: r.id, data: r.published ?? {}, deleted: r.publishedDeleted }));
  }

  async listStates() {
    const rows = await db.select().from(contentDoc);
    return rows.map((r) => this.toState(r));
  }

  private toState(r: typeof contentDoc.$inferSelect): DocState {
    const hasDraft = r.draft !== null || r.draftDeleted;
    return {
      id: r.id,
      draft: r.draft,
      draftRev: hasDraft ? String(r.draftRev) : null,
      draftDeleted: r.draftDeleted,
      published: r.published,
      publishedDeleted: r.publishedDeleted,
      updatedAt: r.updatedAt.toISOString(),
      updatedBy: r.updatedBy,
    };
  }

  async getState(id: string) {
    const [r] = await db.select().from(contentDoc).where(eq(contentDoc.id, id));
    return r ? this.toState(r) : emptyState(id);
  }

  async saveDraft(id: string, data: Record<string, unknown>, by: string, opts?: DraftOpts) {
    const deleted = !!opts?.deleted;
    // Same content as what's live, so storing it changes nothing on the website.
    const snapshot = deleted && opts?.liveSnapshot ? opts.liveSnapshot : null;
    const [row] = await db
      .insert(contentDoc)
      .values({ id, draft: deleted ? null : data, draftRev: 1, draftDeleted: deleted, updatedBy: by, published: snapshot })
      .onConflictDoUpdate({
        target: contentDoc.id,
        set: {
          draft: deleted ? null : data,
          draftDeleted: deleted,
          updatedBy: by,
          updatedAt: new Date(),
          draftRev: sqlInc(),
          ...(snapshot ? { published: sql`coalesce(${contentDoc.published}, ${JSON.stringify(snapshot)}::jsonb)` } : {}),
        },
      })
      .returning();
    return String(row.draftRev);
  }

  async discardDraft(id: string) {
    await db.update(contentDoc).set({ draft: null, draftDeleted: false, draftRev: sqlInc() }).where(eq(contentDoc.id, id));
  }

  async publish(items: { id: string; rev: string }[], by: string) {
    await db.transaction(async (tx) => {
      const rows = await tx.select().from(contentDoc).where(inArray(contentDoc.id, items.map((i) => i.id))).for("update");
      for (const item of items) {
        const r = rows.find((x) => x.id === item.id);
        if (!r || String(r.draftRev) !== item.rev || (r.draft === null && !r.draftDeleted)) throw new StaleDraftError(item.id);
      }
      for (const r of rows) {
        await tx
          .update(contentDoc)
          .set({ published: r.draftDeleted ? null : r.draft, publishedDeleted: r.draftDeleted, draft: null, draftDeleted: false, draftRev: sqlInc(), updatedAt: new Date(), updatedBy: by })
          .where(eq(contentDoc.id, r.id));
        // A deletion keeps what was deleted, so it can be restored.
        await tx.insert(contentVersion).values({ docId: r.id, data: r.draftDeleted ? r.published : r.draft, deleted: r.draftDeleted, publishedBy: by });
      }
    });
  }

  async restore(versionId: number, by: string) {
    const [v] = await db.select().from(contentVersion).where(eq(contentVersion.id, versionId));
    if (!v) throw new Error("That version no longer exists.");
    // Restoring a deletion brings back what was deleted.
    if (v.deleted) {
      if (!v.data) throw new Error("This deletion has no saved copy to restore.");
      return this.saveDraft(v.docId, v.data, by);
    }
    return this.saveDraft(v.docId, v.data ?? {}, by);
  }

  async uploadAsset(file: Buffer, filename: string) {
    const dir = process.env.MEDIA_DIR ?? path.resolve(process.cwd(), "../../.data/media");
    await mkdir(dir, { recursive: true });
    const safe = filename.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+/, "").slice(-60);
    const name = `${randomUUID().slice(0, 8)}-${safe}`;
    await writeFile(path.join(dir, name), file);
    return `/media/${name}`;
  }
}


const sqlInc = () => sql`${contentDoc.draftRev} + 1`;

const g = globalThis as unknown as { __dinStore?: ContentStore };

export function contentStore(): ContentStore {
  g.__dinStore ??= new PostgresStore();
  return g.__dinStore;
}

/** Read-only access for the public site (published documents only). */
export async function publishedDocs(): Promise<StoredDoc[]> {
  return contentStore().listPublished();
}

export async function versionsOf(id: string) {
  return db.select().from(contentVersion).where(eq(contentVersion.docId, id)).orderBy(desc(contentVersion.publishedAt)).limit(20);
}


