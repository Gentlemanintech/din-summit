import Image from "next/image";
const areas = [
  {
    title: "Homepage highlights",
    description: "Hero headlines, slide order, links and event film.",
    group: "heroSlides",
  },
  {
    title: "Summit spotlight",
    description:
      "The summit introduction, priorities and next-event announcement.",
    group: "summit",
  },
  {
    title: "Partner identities",
    description: "Partner names and the homepage collaboration section.",
    group: "partners",
  },
  {
    title: "Closing invitation",
    description: "The final call to action and contact links.",
    group: "invitation",
  },
];
export default function AdminHome() {
  const publicUrl =
    process.env.NEXT_PUBLIC_PUBLIC_SITE_URL || "http://127.0.0.1:3000";
  const studioUrl =
    process.env.NEXT_PUBLIC_STUDIO_URL || "http://127.0.0.1:3333";
  return (
    <main className="setup">
      <header className="setup-header">
        <Image
          src="/din-logo.png"
          width={2172}
          height={724}
          className="setup-logo"
          alt="DIN Summit"
        />
        <a href={publicUrl} target="_blank" rel="noopener noreferrer">
          View public website ↗
        </a>
      </header>
      <div className="setup-intro">
        <p className="eyebrow">DIN • Administration</p>
        <h1>
          Shape the story.
          <br />
          Keep it moving.
        </h1>
        <p>
          Your content workspace for DIN. The public site reads published
          content from Sanity; drafts remain in the editorial workspace until
          published.
        </p>
      </div>
      <div className="setup-grid">
        <section className="setup-panel">
          <h2>Homepage content</h2>
          <ul className="content-list">
            {areas.map((area) => (
              <li key={area.group}>
                <strong>{area.title}</strong>
                <span>{area.description}</span>
                <a
                  className="admin-edit-link"
                  href={
                    area.group === "heroSlides"
                      ? "/hero"
                      : `${studioUrl}/intent/edit/id=homePage;type=homePage;path=${encodeURIComponent(area.group)}`
                  }
                  target={area.group === "heroSlides" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  {area.group === "heroSlides"
                    ? "Edit hero →"
                    : "Open in Studio ↗"}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="setup-panel">
          <h2>Site settings</h2>
          <p>
            Manage the footer navigation and official social profiles. Leave
            unconfirmed profile URLs blank.
          </p>
          <a
            className="setup-link"
            href={`${studioUrl}/intent/edit/id=siteSettings;type=siteSettings`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open site settings ↗
          </a>
          <div className="setup-step">
            <strong>Your publishing workflow</strong>
            <p>
              Open a content area, edit the draft, review it, then publish.
              Published changes appear on the public site through Sanity’s live
              content connection.
            </p>
          </div>
          <div className="setup-step">
            <strong>Custom admin • First foundation</strong>
            <p>
              Edit the homepage hero here with an autosaving draft and preview.
              Other content areas open in the standalone Studio.
            </p>
          </div>
        </section>
      </div>
      <p className="setup-status">
        <span className="status-dot" />
        Project 5zfa1v0o · production · Sanity authentication is required in the
        hero editor and Studio to make changes.
      </p>
    </main>
  );
}
