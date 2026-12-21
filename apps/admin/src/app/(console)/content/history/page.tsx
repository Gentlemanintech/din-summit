import Link from "next/link";
import { notFound } from "next/navigation";
import { parseDocId } from "@din/content";
import { versionsOf } from "@din/db/store";
import { requirePage } from "@/lib/session";
import { adminContent, docTitle } from "@/lib/content-admin";
import { RestoreButton } from "./restore";

export const metadata = { title: "Version history" };

export default async function History({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requirePage("content.edit");
  const { id } = await searchParams;
  const ref = id ? parseDocId(id) : null;
  if (!id || !ref) notFound();
  const { live } = await adminContent();
  const versions = await versionsOf(id);
  const back = ref.slug ? `/content/${ref.kind}/${ref.slug}` : `/content/${ref.kind}`;
  return (
    <>
      <div className="page-head">
        <div>
          <p className="small" style={{ margin: "0 0 4px" }}><Link href={back}>← Back to the editor</Link></p>
          <h1>Version history</h1>
          <p>{docTitle(live, id)}. Every published version is kept. Restoring one makes it a draft, which then goes through approval like any change.</p>
        </div>
      </div>
      <div className="card table-wrap">
        <table className="t cards">
          <thead><tr><th>Published</th><th>By</th><th /></tr></thead>
          <tbody>
            {versions.map((v, i) => (
              <tr key={v.id}>
                <td>{new Date(v.publishedAt).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}{i === 0 && <span className="chip live" style={{ marginLeft: 8 }}>Live now</span>}{v.deleted && <span className="chip declined" style={{ marginLeft: 8 }}>Removed</span>}</td>
                <td>{v.publishedBy ?? ""}</td>
                <td style={{ textAlign: "right" }}>{v.deleted ? v.data && <RestoreButton versionId={v.id} back={back} label="Restore what was deleted" /> : i > 0 && <RestoreButton versionId={v.id} back={back} />}</td>
              </tr>
            ))}
            {versions.length === 0 && <tr><td colSpan={3} className="muted">This hasn&apos;t been published from the console yet. What&apos;s live is the launch version.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
