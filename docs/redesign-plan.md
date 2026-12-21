# DIN Summit — redesign plan (post client meeting)

Status: **planning, nothing built yet.** Written 17 Dec 2026 after the DIN team meeting, a full pass through `DSN Resources/`, the two shared Google Drive folders, the Nigerian Design System and comparable convening sites.

---

## 1. What the client asked for

| Correction | How this plan handles it |
| --- | --- |
| Six pillars, Knowledge Hub and Summit spotlight should not be part of it | Removed from the homepage. The six pillar pages and the pillar interaction are deleted outright. |
| Knowledge Hub → **Resources**, in the nav | New `/resources` page in the main nav. Real documents only; the draft articles and sample checklist are removed. |
| Programme is from the **Office of the Vice President**; spotlight him without being political | A "From the Convener" pattern (section 4). |
| Spotlight "some other guy" too | Same pattern, second slot. **Who this is still needs confirming** (see section 9). |
| Add a **Gallery** | New `/gallery`, organised by edition, fed from the 640 Summit 2.0 photos on Drive. |
| Admin for registrations etc., **custom, not Sanity**, easy for non-technical staff | One custom admin with its own login. Sanity stays as a hidden content store, and staff never see it (section 6). |

**Decisions after review (17 Dec):**
- **Second convener:** shown as "Placeholder Name · [Title to be confirmed]" until the name is known. Changed from the admin, not in code.
- **Summits** is a nav **dropdown** listing every edition, newest first and marked LATEST.
- The DIN team can **add a new summit from the admin** without a developer. A 5-step form (Basics → Theme and summary → Photos → Speakers and partners → Review and publish) creates the edition page, its gallery album, its menu entry and its homepage card.
- **VP portrait is approved**, provided it is an official one and not a political photo.
- **DIN's brand guide is not overridden.**
- **Gallery is curated:** the team uploads only the photos they choose, through the admin, into Sanity. Not all 640.
- **Launch host:** not decided yet.
- Visual direction canvas: https://claude.ai/artifact/TLoP9ymGPeTCbe7GjBnkkv
- **We own the whole direction, copy included.** The DIN team has given no brief beyond the corrections above.
- **Four sectors:** Energy, Transport, Urban development, Agriculture. These come from the 2025 report's pre-summit workshops. They replace the old invented six pillars, and each gets a homepage card and a detail page.

**Voice:** plain, confident, institutional. Short sentences, real numbers with their source, no hype and no party-political language. Headlines state an outcome or a tension:
- "Close the infrastructure gap. Build it low-carbon."
- "Power the economy, cleanly."
- "Grow more, lose less, emit less."

**Pages drawn on the canvas, all with final copy:**
- Homepage
- Summit edition page
- Gallery
- About
- Sector detail (four sectors)
- Resources
- Resource detail (2025 report)
- Request to participate
- Admin: add a summit
- Admin: participants

Square brackets mark only the facts DIN must supply (quotes, speakers, Summit 2.0 outcomes, photo credit).

## 2. What the resources actually contain

**Local folder (`DSN Resources/`)**
- **Brand guide (3 pages).** Midnight Teal `#00332E`, Forest Green `#004830`, Leaf Green `#5B9140`, Golden Yellow `#FEBB0B` (the guide prints it as `FEBBOB`, a typo), black, white. The typeface is **Stem** (Bold/Medium/Regular).
- **Strategic objectives deck.** A partnership pitch to MOFI dated 24 Aug 2026. It is the best source of site copy:
  - The **convening chain**: OVP (convening authority), then NCCC (co-convener), then UNIDO (lead technical partner), with QEC as engagement technical partner.
  - The **"two speeds, one system"** thesis.
  - Vision, mission and six strategic objectives.
  - 2025 proof points: 400+ stakeholders, 44 senior officials, a VP keynote, and APM Terminals' US$60M net-zero commitment.
  - The 2026 format: 29 Sept 2026, UN House Abuja, closed-door, 120 curated participants.
- **2025 Summit Report (78 pages, two copies).**
  - `Final Report WA 2.pdf` (83 MB) has selectable text.
  - `DINSUMMIT Final Report.pdf` (134 MB) is image-only: not searchable and too heavy to serve as a download.
  - Key facts: held 2 July 2025 at the State House Conference Hall, theme "Unlocking Climate Finance for Sustainable Development", 333 documented participants, 44 senior officials, 43 experts, 12 development partners, 24 states, 174 pre-summit workshop experts.
  - Most of its imagery is stock photography, not event photos.
- **Logos.** DIN Summit 2.0 badge, round emblem and horizontal lockups; OVP seal; NCCC (light/dark); UNIDO; MOFI; Family Homes Funds; RIPLE (SVG); APM Terminals (full SVG pack); Quintessence (SVG); Africa Finance Corporation; a 2025 sponsor strip.
  - `Logo/Din Summit Logo and Icon` and `Logo/Dinsummit Logo and Icon` are identical.
- **Flyers and carousel.** Summit 2.0 social designs; the green photo backgrounds are reusable.
  - `Branding and marking/Summit Poster.jpeg` is **an empty file (0 bytes)**. Ask them to resend it.
- Contact details found in the report: exhibitions@dinsummit.org, +234 803 476 1383, @dinsummitng.
  - `dinsummitng.com` does not currently resolve.

**Google Drive (different from the local folder)**
- *Images*: **Camera 1 (331 photos) and Camera 2 (309 photos)**. These are professional Summit 2.0 photos at UN House: plenary, speakers at the UN lectern, delegates, the registration desk, group photos at the backdrop, networking.
  - Good quality throughout, and the real hero and gallery material the site has been missing.
- *Videos*: 8 clips (`UNIDO 1–7.mp4`, `UNIDO_2.mp4`). Good for a muted hero loop and a video row in the gallery.

## 3. Direction, and why

The 2026 edition is **private, closed-door and curated (120 participants)**. So the site is not a ticket-selling event site. It is the **public record and credibility layer** of a government-convened investment platform. Its readers are DFIs, investors, ministries, partners and press. They come to check:
1. who convenes it;
2. what it has produced;
3. what they can read or download;
4. how to get involved.

The structure follows the sites that do this best:

- **Hamburg Sustainability Conference** (sustainability-conference.org). It gives the *initiators* (a federal ministry, UNDP, the city, a foundation) a calm, equal-weight institutional block rather than a personality-led hero. This is the model for showing OVP's authority without politics.
- **Africa Investment Forum** (africainvestmentforum.com). The headline is the *outcome* ("$15.3B, 39 bankable projects"), not the date. DIN's equivalent is US$60M committed, 333 participants, a policy communiqué and a pipeline. It also has photo and video galleries per edition.
- **Mission 300** (mission300africa.org). Impact stories, photos and video, plus a partners and hosts page, which suits a recurring programme.

**Design language**
- **Photography-led.** Use the real Summit 2.0 photos everywhere; no stock images.
- **Deep teal and forest surfaces**, white space, and golden yellow used sparingly for accents only.
- **Editorial rather than a card grid.** Large serif-free headlines in Stem, long readable measure, numbers set large.
- **Restrained motion** (section 7). The tone is "State House briefing", not "tech conference".

## 4. Spotlighting the Vice President without it reading as political

Do:
- Put the convening chain in a **slim strip above the header**: OVP seal, "Convened by the Office of the Vice President · with the National Council on Climate Change · Lead technical partner UNIDO". Institutional, and on every page.
- Add one **"From the Convener"** section on the homepage, in position 3 after the outcomes:
  - one formal portrait (official, not a rally photo);
  - name and title: *H.E. Sen. Kashim Shettima, GCON, Vice President of the Federal Republic of Nigeria*;
  - one **policy-substance quote** from his DIN keynote (e.g. climate action as "an economic necessity", from the 2025 address);
  - a link to "Read the keynote address" in Resources.
- On **About**, a "Convening authority" section that explains *why* the OVP convenes it: infrastructure spans ministries and needs cross-government ownership. Framing it by the institution and its role is what keeps it non-political.
- A **second convener slot** using the identical pattern, for the other person they named.

Don't:
- No party colours, slogans or "Renewed Hope" branding.
- No multiple portraits or carousel of the VP.
- No hero takeover.
- No photos of the VP with politicians outside the summit.
- The seal and the wording carry the authority, not the size of the photo.

## 5. Information architecture

**Main nav:** About · Summits · Resources · Gallery · Partners · Contact, plus a primary button **Request to participate**. The current `/project-origination` page is dropped unless the client wants it.

| Page | Contents |
| --- | --- |
| **Home** | Convening strip. Hero: muted UNIDO video loop or a strong photo, headline thesis, edition line ("DIN Summit 2.0 · 29 Sept 2026 · UN House, Abuja"), CTAs *Read the 2025 report* and *View the gallery*. Outcomes band with count-up numbers. From the Convener. "Two speeds, one system" thesis. Editions timeline (2025 → 2026 → next). Gallery strip. Partners wall (tiered). Stay connected. |
| **About** | Vision and mission, convening chain diagram (OVP → NCCC → UNIDO → QEC), the thesis, six strategic objectives as a plain numbered list (their own wording, not the old pillar cards), how the platform works between editions. |
| **Summits** (`/summits`, `/summits/2025`, `/summits/2026`) | One page per edition: theme, date and venue, format, figures, key outcomes and commitments, speakers, photo highlights linking to that edition's gallery album, and downloads (report, communiqué). The homepage no longer has a Summit spotlight, so this is where edition detail lives. |
| **Resources** | Filterable list of real documents: Summit reports, communiqués, keynote addresses, presentations, videos and press coverage (ThisDay, Arise, Guardian, State House). Each has a detail page with summary, metadata and download size. |
| **Gallery** | Albums by edition, then by session (Arrivals, Opening, Plenary, Panels, Networking, Group photos). Masonry grid, keyboard-accessible lightbox with captions and photographer credit, video row, "Download for press" on approved images only. |
| **Partners** | Grouped by role per edition: Convening, Technical, Strategic, Sponsors, Exhibitors. |
| **Request to participate** | Short expression-of-interest form (section 6). |
| **Contact / Privacy** | Contacts from the report; an NDPA 2023 privacy notice, needed because we collect personal data. |

**Removed:** the six pillar pages, the pillar section, the Knowledge Hub preview, the draft articles, the sample readiness checklist, and the homepage Summit spotlight.

## 6. Admin recommendation

**Recommendation: one custom admin ("DIN Console") with its own email login. Staff never see or need a Sanity account.**

- **Content** (pages, editions, resources, gallery, partners, speakers, hero) stays in **Sanity** as the storage and image CDN. The admin talks to it server-side with a write token.
  - Sanity handles image resizing and cropping for 600+ photos well, and the hero work already done is kept.
  - The existing hero editor moves from the Sanity App SDK (which forces Sanity login) to server actions behind our own login.
- **People data** (participation requests, invitations, check-in, admin users, activity log) goes in **PostgreSQL**. It is transactional and personal, so it should not live in a CMS.
- **Email:** invitation, confirmation and decline templates sent through a transactional provider.

**Screens, in plain language:**
1. **Home**: "Needs your attention", e.g. "12 new participation requests", "3 photos missing captions".
2. **Participants**:
   - a table with search and filters (status, organisation type, edition);
   - one-click **Approve / Waitlist / Decline** (also in bulk), which sends the matching email;
   - **Export to Excel**;
   - a printable or tablet **check-in list** for the day.
3. **Gallery**: drag in a whole folder of photos, pick the album, and they upload, resize and appear in order. Set a cover, optionally caption, hide or show.
4. **Resources**: upload a PDF, fill in title, type, edition and a one-line summary. File size and preview are generated automatically.
5. **Summits**: edition details, figures, speakers, partners.
6. **Homepage**: the existing hero editor and the convener spotlight.
7. **Team**: invite staff as **Admin** (everything), **Editor** (content only) or **Viewer** (read-only participants).

Every change shows a **preview before publish**. Every action goes into an activity log.

**Registration model.** Summit 2.0 was invite-only, so this is an **expression of interest → review → invitation** flow, not paid ticketing. The earlier plan of payment links and QR tickets is shelved unless they reopen paid attendance.

**Form fields:**
- name, title, organisation and type (government, DFI/investor, private sector, development partner, civil society, academia, media);
- email, phone;
- reason for interest;
- NDPA consent checkbox.

## 7. Animation

- Calm, slow reveals (fade and 12px rise, ~500 ms) as sections enter.
- Outcome numbers count up once.
- Hero video crossfades between 6–8 s clips, with a pause control.
- Gallery lightbox zooms from its thumbnail.
- Partner logos sit still, as a grid, not a marquee.
- Everything is off under `prefers-reduced-motion`.
- No parallax, no scroll-jacking.

## 8. Nigerian Design System: borrow principles, don't adopt the look

The NDS ([design.gov.ng](https://www.design.gov.ng), launched 7 Dec 2026, maintained by NITDA) is built **for MDA websites and online services**. It mandates Inter, Naija Green `#007345`, and an "official website" masthead.

DIN is a convening platform with its **own approved brand guide** (Stem, Midnight Teal, Golden Yellow), and its domain is not `.gov.ng`. Adopting NDS components would override the client's brand, and the masthead would claim a status the site doesn't have.

**Adopt from NDS:**
- the WCAG 2.2 AA accessibility baseline;
- its page-weight budget (~700 KB per page before images load lazily);
- plain-language writing;
- its coat-of-arms usage rules for the OVP seal.

**Revisit** if the site ever moves to a `.gov.ng` domain under the OVP.

## 9. Open questions for the DIN team

1. **Who is the second person to spotlight?** The report credits Deputy Chief of Staff Sen. Ibrahim Hadejia for "guidance and direction on all proceedings". NCCC DG Dr Nkiruka Maduekwe also speaks at each edition.
2. Confirm we read "the 6 pillars, the knowledge hub and summit should not be part of it" correctly: removed from the homepage, with edition detail moving to Summits pages.
3. Official **portrait and approved quote** for the VP (and the second person), plus the keynote text.
4. **Stem font files and web licence.** Until then we use a close fallback.
5. **Summit 2.0 outcomes**: final attendance, commitments, communiqué, speakers list.
6. **Photo permission**: may all 640 photos be published? Photographer credit name? Any photos to exclude?
7. The **domain** to launch on, and whether future editions stay invite-only.
8. Resend the empty `Summit Poster.jpeg`.

## 10. Build order once approved

1. Strip removed sections and routes; new nav; brand tokens from the guide.
2. Homepage, About and the convener pattern.
3. Gallery: curated ~100-photo launch set across sessions; the rest added through the admin.
4. Resources: the 2025 report (compressed text version), deck-derived summaries, press links.
5. Summits pages for 2025 and 2026.
6. Admin foundations: own auth, Postgres, roles, activity log.
7. Admin screens: Participants and email, Gallery, Resources, Summits, hero migration.
8. Request-to-participate form wired to the admin.
9. Accessibility and performance pass, privacy notice, launch tasks (domain, indexing on).

## Page inventory (updated 17 Dec)

The "Convened by the Office of the Vice President" line no longer sits in a strip above the header. On the homepage it is a badge card overlapping the bottom of the hero (OVP seal, plus NCCC as co-convener and UNIDO as lead technical partner). On every other page it appears in the footer.

**Public website (13):** Home, About, Sector detail, Summits (all editions), Summit edition page, Resources, Resource detail, Gallery, Partners, Request to participate, Contact, Privacy notice (draft, needs legal review), Page not found.

**Admin, DIN Console (11):** Sign in, Home (needs your attention), Participants, Participant request detail (decision and editable invitation email), Summits list, Add a summit, Gallery manager (albums, folder upload, captions, cover), Resources manager, Partners manager, Site pages editor (section order and live preview), Team and activity log (Admin / Editor / Viewer roles).

## Correction: the four pillars stay (17 Dec)

The old six pillars were these four plus "Knowledge Hub" and "Summit & Events", which have become Resources and Summits. The four that remain are DIN's work programme and are back in the design:

1. Policy and strategy: "Set the rules that make low-carbon infrastructure the default."
2. Partnerships and stakeholders: "Put government, capital and project developers in the same room."
3. Project origination: "Turn investor appetite into projects that are ready for finance."
4. Climate finance: "Lower the cost of capital for green infrastructure."

- **Nav:** About · Our pillars ▾ · Summits ▾ · Resources · Gallery · Partners · Contact. The pillars dropdown lists all four and links to the sectors. "Sectors" leaves the top nav and is reached from the homepage, the pillars dropdown, each pillar page and the footer.
- **Homepage:** a new "Our pillars" section sits right after the "Two speeds" thesis, the why followed by the how. It shows the flow "Policy sets the rules → Partners commit → Projects get prepared → Capital flows" above four cards, each with a "So far" proof point. The sectors section is retitled "Where the pillars apply".
- **Pillar page** (`/pillars/[slug]`): intro and photo, three "Why it matters" figures, "What DIN does", "From the summits so far", the strategic objectives it serves (from the August 2026 deck) and a call to action. Every figure comes from the 2025 report or the strategy deck.
- **Footer:** an "Our pillars" column. **Admin:** the site pages editor has a "Our pillars" tab.

## Admin editing, pillar visuals, homepage resources (17 Dec)

- **Every editor uses the existing hero-editor pattern.** The form is on the left and a live "Draft preview" is on the right, with a Laptop/Phone switch. A status line reads "Draft saved just now", and the header has a "Review & publish ↗" button.
- **Review & publish** opens a full-screen review with:
  - the whole page as visitors will see it, on Laptop or Phone;
  - "What's changing", showing each change as before → after;
  - content checks, where errors block publishing and warnings don't (for example, placeholder text in brackets);
  - a "I have checked this draft on laptop and phone" tick, which unlocks Publish;
  - a success screen that confirms the change is in the activity log and can be restored.

  Publishing covers the whole page draft; other pages are untouched.
- **Pillar visuals:** the client rejected both generic line icons and photos, so each pillar on the homepage has a custom two-tone icon in brand colours. The four icons:
  - Policy: a policy document sealed with a gold leaf seal.
  - Partnerships: three overlapping circles for government, capital and developers.
  - Project origination: a bridge rising off its blueprint, with a flag on top.
  - Climate finance: a coin stack with a sprout and an upward arrow.

  SVG files are in `docs/pillar-icons/`. The pillar detail page keeps its summit photos.
- **Resources on the homepage:** one dark band after the gallery. It holds the featured 2025 report (cover and link) and the three newest items, which the editor ticks with "Show in Latest on the homepage". The client removed the old Knowledge Hub preview, which held draft articles and a checklist. This band holds only real documents, but **confirm it with the client**.

## Project readiness check restored (17 Dec)

The readiness checklist from the first build returns as part of **Pillar 03, Project origination**. It is how DIN finds projects for the investment pipeline. Removing it earlier was our call, not the client's.

- **Public page** (`/project-origination/readiness-check`): 8 questions in 4 sections (definition, delivery, climate and safeguards, finance), answered Yes / Partly / No and scored 2 / 1 / 0. Each section is weighted 25%.
  - **Result:** a score out of 100, a band (Early stage 0–39, Developing 40–69, Advanced preparation 70–100), a bar per section, and advice for every Partly or No answer.
  - **Disclaimer:** "not an investment appraisal or a decision on funding".
  - **Sharing with the secretariat is optional and needs explicit consent.** No account is needed, and nothing is stored unless the developer shares.
- **Links to it:** the Project origination pillar page call to action, the "Our pillars" dropdown and the footer.
- **Admin "Project checks":** shared results with score, band, sector and status (New / Contacted / In pipeline), plus Excel export. The questions and scoring are versioned: editing them creates version 2 through Review & publish, and results already shared keep their original score.
- **Still needed from the client:** approval of the question wording, weights, bands and advice before launch. The current set is the team's draft.

## Admin: every page editable, every fact entered once (17 Dec)

All public pages have an editor in the DIN Console. The **Site pages** screen lists them all, and every editor has a live preview with Review & publish. Staff never open Sanity.

**One place for each fact.** The build must keep these as single records that pages read from, not copies:

| Fact | Entered in | Also appears on (read-only) |
|---|---|---|
| Pillar name, promise, "So far" line | Our pillars editor | Homepage cards, Our pillars menu, pillar page |
| Summit name, date, venue, theme | The summit's page editor | Summits menu, homepage hero line, About "story so far", Summits list |
| Requests open / closed, and for which edition | The summit's page editor | Request form page, summit page button |
| Outcomes and commitments | The summit's page editor (tagged to a pillar, optionally "Homepage figure") | Pillar "From the summits so far", homepage figures band |
| People (name, title, portrait) | People | Homepage Convener and second voice, summit speakers |
| Partners and their roles | Partners | Partners page, homepage, About convening chain, summit pages |
| Documents | Resources (tagged to a summit) | Resources page, summit downloads, homepage "Latest" |
| Photos | Gallery albums (one per summit) | Gallery, summit photo strip, cover and photo pickers |
| Email, phone, social, address | Contact and footer | Contact page, footer, emails |
| Readiness questions and scoring | Readiness check editor | Public check, Project checks results |

"Add a summit" and "Edit a summit page" are the same record: Add is the guided first pass. The footer's convening sentence is a separate wording on purpose, because the Office of the Vice President approves it as written.

## Admin access and roles (17 Dec)

Today the admin signs staff in with **Sanity accounts** (`apps/admin/src/features/hero/editor-auth.tsx`, Sanity App SDK), so access is whatever Sanity allows. That is replaced:

**Roles.** Most staff are one of the first four.
- **Admin:** everything, including team and site-wide settings.
- **Publisher:** edits and publishes content, and approves editors' changes.
- **Editor:** edits drafts and uses "Send for approval" instead of Publish.
- **Programme:** participation requests, invitations, Project checks and personal data.
- **Read-only:** the dashboard and counts, with no personal details.

The full matrix is on the canvas (Team and access).

**How it is enforced**
1. **Our own sign-in.** Email and password, invite-only, with passwords hashed (argon2) and sessions in httpOnly cookies stored in Postgres. Two-step sign-in (an authenticator app) is mandatory for Admin, Publisher and Programme. Recommended library: Better Auth (or Auth.js) with the Postgres adapter.
2. **Postgres tables:** `users`, `sessions`, `invitations`, `activity_log`. The role sits on `users`, and the permissions for each role live in code (`can(user, "site.publish")`), so they are reviewed and tested like code.
3. **Every action is checked on the server**, in each server action and API route, not just hidden in the interface. A hidden button is convenience; the server check is the security.
4. **Sanity is invisible.** A single server-side write token is held only by the admin server, and the browser never gets it. Staff have no Sanity accounts, and only developers can open Sanity Studio. Drafts are written as Sanity drafts; publishing is a server action allowed only for Publisher and Admin.
5. **Personal data is fenced.** Participant and readiness queries run only for Admin and Programme. Read-only sees aggregates. Every export is logged with its row count.
6. **Approval flow.** Editor → "Send for approval" → the Publisher is notified (home card and email) → they use the same Review & publish screen → publish or send back with a comment.
7. **Everything is logged:** who did what and when, including role changes. Removing someone revokes all their sessions at once.

**Build order:** auth and roles come first (step 6, "Admin foundations"), before migrating the editors off the Sanity App SDK.

## Stage one: ready for client review (17 Dec 2026)

Canvas version `1797542747-ca42` is the **stage-one** set: 16 desktop public pages, 23 desktop admin screens, 5 public phone screens and 7 admin phone screens. The client reviews this set; corrections are made on the canvas before any build. Never remove or replace boards during review rounds, only update them, and record each round here.

**How an announced summit shows on the homepage.** It happens automatically once the team adds the summit in the admin and switches on "Requests open". Nothing on the homepage is edited by hand.
- A gold bar across the top of every page: "DIN Summit 3.0 · date · venue · Requests to participate are open →".
- The hero changes:
  - from "Close the infrastructure gap…" to "Next summit · in N days" with the edition name, theme, date and venue;
  - a focus line and the date requests close;
  - two buttons: "Request to participate" and "About this edition".
- The Summits menu lists it first, marked "UPCOMING".
- In "The summits" section, an upcoming card sits first, followed by the latest held edition.
- The final call to action and the Request page switch to the open form.
- After the summit date passes, the hero returns to the outcomes version and the summit becomes "Latest". Requests close when the team switches them off, or automatically on the closing date.

**Admin on a phone.** Work that needs a quick decision is fully usable on a phone:
- sign in, including the two-step code;
- Home, with what needs attention and the "Requests open" switch;
- a Menu that shows only what the person's role allows;
- Participants: filter, then Approve, Waitlist or Decline, with Undo;
- a participant's details, with the invitation email shown before it is sent;
- approving a change: preview, what's changing, checks, then Publish or Send back.

Full page editing stays on a computer. On a phone, "Site pages" offers quick edits only:
- summit facts and the requests switch;
- adding photos from the camera roll;
- fixing a typo.

All of these still go through Review & publish.
