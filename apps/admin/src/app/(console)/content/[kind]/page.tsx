import Link from "next/link";
import { notFound } from "next/navigation";
import { docId, EDITORS, formatDate, PARTNER_ROLE_LABEL, SINGLETONS, type CollectionKey, type SingletonKey } from "@din/content";
import { requirePage } from "@/lib/session";
import { can } from "@/lib/permissions";
import { adminContent, docData, isCollection, stateFor } from "@/lib/content-admin";
import { EditorFor } from "@/components/editor-page";
import { DeleteButton } from "@/components/delete-button";
import { createItem } from "../actions";

export async function generateMetadata({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  return { title: EDITORS[kind as CollectionKey]?.title ?? "Content" };
}

export default async function KindPage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  const me = await requirePage("content.edit");
  if ((SINGLETONS as readonly string[]).includes(kind)) return <SingletonEditor kind={kind as SingletonKey} canPublish={can(me.role, "content.publish")} />;
  if (!isCollection(kind)) notFound();
  const def = EDITORS[kind];
  const { states, working, live } = await adminContent();
  const items = [...(working[kind] as unknown as Record<string, unknown>[])];
  // Items waiting for their deletion to be approved are gone from the draft, but still live: keep them listed.
  for (const x of live[kind] as unknown as Record<string, unknown>[]) {
    if (stateFor(states, docId(kind, String(x.slug)))?.draftDeleted && !items.some((y) => y.slug === x.slug)) items.push(x);
  }
  const tf = def.titleField ?? "title";
  const create = createItem.bind(null, kind);
  return (
    <>
      <div className="page-head">
        <div>
          <h1>{def.title}</h1>
          <p>{HELP[kind]}</p>
        </div>
        <form action={create} className="row add-form">
          <label className="sr-only" htmlFor="new-name">Name of the new {def.itemName}</label>
          <input id="new-name" name="name" className="input" placeholder={`Name of the new ${def.itemName}`} required />
          <button className="btn">+ Add {def.itemName}</button>
        </form>
      </div>
      <div className="card table-wrap">
        <table className="t cards">
          <thead><tr><th>{def.itemName![0].toUpperCase() + def.itemName!.slice(1)}</th><th className="hide-phone">Details</th><th>Status</th><th /></tr></thead>
          <tbody>
            {items.map((x) => {
              const id = docId(kind, String(x.slug));
              const s = stateFor(states, id);
              const isLive = !!docData(live, id);
              const draft = !!s?.draftRev && (!!s.draft || s.draftDeleted);
              return (
                <tr key={id}>
                  <td><Link href={`/content/${kind}/${x.slug}`} style={{ fontWeight: 800 }}>{String(x[tf] || x.slug)}</Link></td>
                  <td className="hide-phone small muted" style={{ whiteSpace: "nowrap" }}>{detail(kind, x)}</td>
                  <td>
                    <span className={`chip ${s?.draftDeleted ? "declined" : !isLive ? "pending" : draft ? "draft" : "live"}`}>
                      {s?.draftDeleted ? "Deletion waiting for approval" : !isLive ? "New, not live" : draft ? "Draft" : "Live"}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {s?.draftDeleted ? (
                      <Link className="btn secondary small" href="/approvals">See approval</Link>
                    ) : (
                      <span className="row" style={{ gap: 6, justifyContent: "flex-end", flexWrap: "nowrap" }}>
                        <Link className="btn secondary small" href={`/content/${kind}/${x.slug}`}>Edit</Link>
                        <DeleteButton id={id} itemName={def.itemName ?? "item"} title={String(x[tf] || x.slug)} live={isLive} />
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
            {items.length === 0 && <tr><td colSpan={4} className="muted">Nothing here yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

const HELP: Record<CollectionKey, string> = {
  pillars: "The four pillars. Each has its own page and appears on the homepage and in the menu.",
  sectors: "The sectors the platform works in. Each has its own page, a card on the homepage and a place in the Sectors menu. Resources and requests are tagged with these.",
  summits: "Every edition. Add the next one here and the homepage, menu and request form follow its dates.",
  resources: "Reports, communiqués and briefs. Tag each with sectors and the summit it came from.",
  albums: "The curated photo selections for the gallery, one per edition. The gallery is linked from the footer and the homepage.",
  partners: "Every organisation, with its role. The About page, homepage and Partners page read from here; the Partners page is linked from the footer.",
  people: "Names, titles and photos. A title changed here changes everywhere it appears.",
};

const RESOURCE_KIND: Record<string, string> = { report: "Report", communique: "Communiqué", speech: "Speech", video: "Video", news: "In the news" };

function detail(kind: CollectionKey, x: Record<string, unknown>) {
  switch (kind) {
    case "summits":
      return `${x.date ? formatDate(String(x.date)) : "No date"} · ${x.venue ?? ""}${x.requestsOpen ? " · Requests open" : ""}`;
    case "partners":
      return PARTNER_ROLE_LABEL[x.role as keyof typeof PARTNER_ROLE_LABEL] ?? "";
    case "resources":
      return [RESOURCE_KIND[String(x.kind)] ?? "", x.date ? formatDate(String(x.date)) : ""].filter(Boolean).join(" · ");
    case "albums":
      return `${(x.photos as unknown[] | undefined)?.length ?? 0} photos`;
    case "people":
      return String(x.role ?? "");
    default:
      return String(x.promise ?? x.summary ?? "").slice(0, 90);
  }
}

async function SingletonEditor({ kind, canPublish }: { kind: SingletonKey; canPublish: boolean }) {
  const id = docId(kind);
  return <EditorFor id={id} kind={kind} canPublish={canPublish} />;
}
