import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { EDITORS, type CollectionKey, type SingletonKey } from "@din/content";
import { db, approval } from "@din/db";
import { adminContent, docData, isCollection, previewPath, stateFor } from "@/lib/content-admin";
import { refOptions, siteUrl } from "@/lib/refs";
import { Editor } from "./editor";

export async function EditorFor({ id, kind, canPublish }: { id: string; kind: SingletonKey | CollectionKey; canPublish: boolean }) {
  const { states, working, live } = await adminContent();
  const data = docData(working, id);
  if (!data) notFound();
  const s = stateFor(states, id);
  const open = await db.select({ id: approval.id, docs: approval.docs }).from(approval).where(eq(approval.status, "pending"));
  const openApproval = open.find((a) => a.docs.some((d) => d.id === id))?.id ?? null;
  return (
    <>
      <div className="page-head" style={{ marginBottom: 12 }}>
        <div>
          <p className="small" style={{ margin: "0 0 4px" }}>
            <Link href={isCollection(kind) ? `/content/${kind}` : "/content"}>← {isCollection(kind) ? EDITORS[kind].title : "Site pages"}</Link>
          </p>
          <h1>{isCollection(kind) ? String(data[EDITORS[kind].titleField ?? "title"] || "Untitled") : EDITORS[kind].title}</h1>
        </div>
      </div>
      <Editor
        id={id}
        kind={kind}
        initial={data}
        hasDraft={!!s?.draftRev && !!s.draft}
        isNew={!docData(live, id)}
        canPublish={canPublish}
        refs={refOptions(working)}
        siteUrl={siteUrl()}
        path={previewPath(id, working)}
        lastSaved={s?.updatedAt ?? null}
        openApproval={openApproval}
      />
    </>
  );
}
