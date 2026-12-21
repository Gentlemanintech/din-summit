/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";
import { can, ROLE_LABEL } from "@/lib/permissions";
import type { Me } from "@/lib/session";
import { NavLink, SignOut, TabLink } from "./nav-client";

type Counts = { waiting: number; approvals: number; checks: number; messages: number };

export function Shell({ me, counts, children }: { me: Me; counts: Counts; children: ReactNode }) {
  const website = can(me.role, "content.edit");
  const programme = can(me.role, "participants.view");
  const initials = me.name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="shell">
      <aside className="side" aria-label="DIN Console">
        <Link href="/" className="side-brand"><img src="/din-emblem.png" alt="" />DIN Console</Link>
        <nav aria-label="Sections">
          <NavLink href="/" exact>Home</NavLink>
          {(website || can(me.role, "content.publish")) && <NavLink href="/approvals" count={counts.approvals}>Approvals</NavLink>}
          {website && (
            <>
              <p className="side-group">WEBSITE</p>
              <NavLink href="/content" exact>Site pages</NavLink>
              <NavLink href="/content/summits">Summits</NavLink>
              <NavLink href="/content/albums">Gallery</NavLink>
              <NavLink href="/content/resources">Resources</NavLink>
              <NavLink href="/content/partners">Partners</NavLink>
              <NavLink href="/content/people">People</NavLink>
            </>
          )}
          {programme && (
            <>
              <p className="side-group">PROGRAMME</p>
              <NavLink href="/participants" count={counts.waiting}>Participants</NavLink>
              {can(me.role, "checkin") && <NavLink href="/check-in">Check-in</NavLink>}
              <NavLink href="/project-checks" count={counts.checks}>Project checks</NavLink>
              <NavLink href="/inbox" count={counts.messages}>Messages and email</NavLink>
            </>
          )}
          <p className="side-group">{can(me.role, "team.manage") ? "ADMIN" : "RECORDS"}</p>
          {can(me.role, "team.manage") && <NavLink href="/team">Team and access</NavLink>}
          <NavLink href="/activity">Activity log</NavLink>
        </nav>
        <div className="side-me">
          <strong>{me.name}</strong>
          {ROLE_LABEL[me.role]}
          <div className="row" style={{ gap: 14 }}>
            <Link href="/account">Your account</Link>
            <SignOut />
          </div>
        </div>
      </aside>
      <header className="topbar">
        <Link href="/"><img src="/din-emblem.png" alt="" />DIN Console</Link>
        <Link href="/account" aria-label={`Signed in as ${me.name}`}><span className="avatar">{initials}</span></Link>
      </header>
      <main className="main" id="main">{children}</main>
      <nav className="tabbar" aria-label="Console">
        <TabLink href="/" exact icon="M3 9.5 10 4l7 5.5V17H3z">Home</TabLink>
        {programme ? (
          <TabLink href="/participants" icon="M7 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-5 8c0-3 2.5-5 5-5s5 2 5 5M14 9a2.5 2.5 0 1 0 0-5M15 12c2 .5 3.5 2.3 3.5 5" count={counts.waiting}>Participants</TabLink>
        ) : (
          <TabLink href="/content" icon="M4 3h12v14H4zM7 7h6M7 10h6M7 13h4">Pages</TabLink>
        )}
        <TabLink href="/approvals" icon="M4 10.5 8 14.5 16 5.5" count={counts.approvals}>Approvals</TabLink>
        <TabLink href="/menu" icon="M3 5h14M3 10h14M3 15h14">Menu</TabLink>
      </nav>
    </div>
  );
}
