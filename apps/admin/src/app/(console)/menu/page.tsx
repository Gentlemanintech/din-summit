import Link from "next/link";
import { requirePage } from "@/lib/session";
import { can, ROLE_LABEL } from "@/lib/permissions";
import { SignOut } from "@/components/nav-client";

export const metadata = { title: "Menu" };

/** The phone menu: everything the bottom bar doesn't hold. */
export default async function Menu() {
  const me = await requirePage();
  const sections: [string, [string, string][]][] = [];
  if (can(me.role, "content.edit")) sections.push(["Website", [["Site pages", "/content"], ["Summits", "/content/summits"], ["Gallery", "/content/albums"], ["Resources", "/content/resources"], ["Partners", "/content/partners"], ["People", "/content/people"], ["Our pillars", "/content/pillars"], ["Sectors", "/content/sectors"]]]);
  if (can(me.role, "participants.view")) sections.push(["Programme", [["Participants", "/participants"], ...(can(me.role, "checkin") ? [["Check-in", "/check-in"] as [string, string]] : []), ["Project checks", "/project-checks"], ["Messages and email", "/inbox"]]]);
  sections.push(["Records", [...(can(me.role, "team.manage") ? ([["Team and access", "/team"]] as [string, string][]) : []), ["Activity log", "/activity"], ["Your account", "/account"]]]);
  return (
    <>
      <div className="page-head"><div><h1>Menu</h1><p>{me.name} · {ROLE_LABEL[me.role]}</p></div></div>
      {sections.map(([title, links]) => (
        <section key={title} style={{ marginBottom: 18 }}>
          <h2 className="h2" style={{ marginTop: 0 }}>{title}</h2>
          <div className="card">
            {links.map(([l, h], i) => (
              <Link key={h} href={h} className="spread" style={{ padding: "14px 16px", borderTop: i ? "1px solid var(--line)" : 0, textDecoration: "none", fontWeight: 700 }}>{l}<span aria-hidden="true">›</span></Link>
            ))}
          </div>
        </section>
      ))}
      <div className="card pad"><SignOut className="btn secondary" /></div>
    </>
  );
}
