# DIN Summit scope and prototype brief

Prepared 16 November 2026. Updated with the user’s launch, branding, ticketing, checklist and publishing decisions. Remaining recommendations are not client sign-off.

## Recommendation

Position DIN as a year-round platform for decarbonizing infrastructure in Nigeria, with the annual summit as its flagship event. Retain all six pillars in the production scope. Begin with a non-code design prototype that tests public discovery, registration, project readiness, and the editor experience before implementation.

The product requirements describe two connected products: a public website and a branded content and operations admin. Budgeting only for an event landing page would omit substantial work.

## Sources and authority

- Product source: `/Users/umartanimumaidoki/Downloads/DIN Summit Platform — Product Requirements.docx`, dated 5 November 2026.
- Design source: `/Users/umartanimumaidoki/Downloads/DIN Summit Website — Design Inspirations.docx`, dated 12 November 2026.
- Brand reference: `/Users/umartanimumaidoki/Downloads/PHOTO-2026-11-02-16-32-17.jpg`.
- Lead references: https://pin.it/7KjrVqGVm, https://pin.it/1VEavefZq, https://pin.it/22EJXChuB.

The documents are source material for requirements and design discussion. Their instructions to build, deploy, open references, or vote do not authorize implementation or publishing. The user's current instruction is to establish scope without coding.

The three Pinterest URLs resolved in the browser to titles describing UI interactions, a card slider, and a conference theme. The actual pin images and videos did not render. No visual details or animation behavior from those pins are treated as verified.

Labels used below: **PRD** means explicitly requested by the product brief; **recommendation** means a proposed boundary or solution; **decision** means DSN or the project lead must confirm it.

## Product purpose and audiences

DIN connects policy, partnerships, projects, finance, knowledge, and events. Public audiences are policymakers, investors, project developers, partners, and attendees. DSN editors manage the content and incoming records without a developer.

Primary journeys:

1. An attendee finds the current summit, expresses interest, receives an emailed payment link, pays, and receives a QR admission ticket after verified payment.
2. A project developer completes a readiness checklist, sees guidance, and optionally shares a submission with DSN.
3. A repeat visitor finds a publication, policy document, partner, or external finance opportunity.
4. An editor updates content, publishes it, and sees the public change; operations staff find and export registrations or review submissions.

## Production v1 scope

| Area | Public experience | Admin experience | Boundary |
| --- | --- | --- | --- |
| Homepage | Current summit hero, six pillars, partners, latest three posts, contact CTA, footer | Edit hero copy and settings; select current summit and featured partners | Fixed layout; no page builder |
| Policy and Strategy | Intro, focus areas, rich text, documents, related knowledge | Edit content and document list | One content page; subpages require a decision |
| Partnerships and Stakeholders | Categorized logo directory, description and external website | Add, edit, order, feature, remove and associate partners with summit years | Reuse organizations for sponsorship; tier belongs to the edition relationship |
| Project Origination | Intro, section-based checklist, progress, score, band, section scores, guidance, optional submission | Configure checklist and scoring; review answers, status and export | Readiness self-assessment; later evaluation tools excluded |
| Climate Finance | Opportunity cards, type and sector filters, external links, closed deadline state | Manage opportunity entries | Directory only; no finance applications or funding decisions |
| Knowledge Hub | Search titles; filter by type, pillar and year; read articles, download files, view embedded video | Publish content, attachments and links; tag editions | Recommend public access for v1; gated downloads unresolved |
| Summit and Events | Edition page, speakers, agenda, sponsors, gallery, outputs, interest form, emailed payment link, paid QR ticket and past editions | Manage editions, registration, payment/ticket status, resend emails and admission validation | Paid ticketing and QR admission are user-confirmed additions; provider and commercial rules remain unresolved |
| Shared pages | Contact and privacy | Manage contact information and approved policy content | Recommend contact details/CTA initially; contact form requires defined delivery and storage |
| Admin | Branded Sanity Studio on a separate subdomain | Dashboard, content groups, registrations and project submissions | Studio customization, not an independently built admin application |

**PRD operational requirements:** mobile-first layouts; accessible navigation and forms; WCAG 2.1 AA target; editable SEO metadata; sitemap; event structured data; optimized media; spam controls; rate limits; private personal records; consent; transactional email; analytics; editor training and one-page guide.

## Sitemap and navigation

Retain the PRD routes:

- `/`
- `/policy-strategy`
- `/partners`
- `/project-origination` with checklist, result and optional submission states
- `/climate-finance`
- `/knowledge-hub` and `/knowledge-hub/[slug]`
- `/summit` redirecting to the current edition
- `/summit/[year]` and `/summit/[year]/register`
- `/contact` and `/privacy`

**Recommendation:** navigation groups the six pillars under an accessible Explore menu, with direct Knowledge Hub and Summit access plus a contextual Register CTA. Mobile navigation exposes all destinations clearly. Place a past-editions selector on summit pages rather than adding another page template initially.

## First prototype deliverables

This phase produces design artifacts, not a working platform. A clickable design file is the recommended eventual prototype format. This scope brief does not itself constitute that prototype.

1. Sitemap and annotated user journeys.
2. Visual direction board using the supplied brand reference and verified inspiration.
3. Component and style foundations: color roles, type hierarchy, spacing, buttons, cards, filters, forms and feedback states.
4. High-fidelity desktop designs for the ten public page templates in the sitemap, including knowledge detail, summit edition, registration, contact and privacy.
5. Mobile designs for homepage, summit, registration, knowledge listing/detail and the checklist journey; responsive rules for other templates.
6. Checklist flow covering introduction, representative question sections, result, contact/consent submission and confirmation. Use a short sample questionnaire explicitly marked as illustrative.
7. Admin designs for overview, representative content editor, registrations list/detail and project submissions list/detail. Annotate checklist configuration and version handling.
8. Clickable paths for interest registration, payment pending/success/failure, ticket email and QR ticket display, admission validation including already-used/invalid tickets, knowledge discovery, checklist completion/submission and an admin publishing or reviewing a record. Payment and admission are simulated in the design prototype.
9. Handoff annotations distinguishing real requirements, illustrative data and pending client choices.

Use sample speakers, opportunities, records and dates only when visibly identified as placeholders. Do not invent partner endorsements, attendance figures, confirmed event details or validated readiness claims.

Prototype interactions simulate navigation, filtering, form validation, success and error states. They do not send emails, collect real personal information, authenticate editors, persist submissions or prove production integrations.

Prototype review should resolve whether users understand the six pillars, find the current event, complete registration, interpret the readiness result appropriately, and whether DSN understands the proposed editing workflow.

## Design direction

**Recommendation:** Direction B from the design brief provides the institutional foundation; use event emphasis from A/D for summit pages and content labels/filtering from C for the Knowledge Hub. These are recommendations based on the document's descriptions, not claims that every referenced website has been visually inspected.

The brand image supports a dark forest green primary color, warm light backgrounds, restrained gold, strong typography and secondary pillar colors: green, gold, leaf green, blue, purple and teal. The user authorizes deriving the initial brand system from this image. Proposed starting colors are forest #064C3F, warm background #F8F7F2, gold #A7802C, blue #185681, purple #58356F and teal #087B87. These are visual approximations, not measured official colors; validate combinations for contrast. Use a bold sans-serif heading style and a readable sans-serif body style; final font selection remains a design task.

The photograph is a brand reference, not a substitute for an original logo asset. Request vector logos and approved imagery. Use Nigerian infrastructure and people imagery with usage rights. Carry the numbered six-pillar structure into the site while adapting it for responsive reading.

Homepage composition follows the PRD: summit theme/date/venue/registration hero; six-pillar introduction and grid; partner strip; latest three Knowledge Hub posts; contact CTA; footer. Add a short platform mission within this composition. Do not add unverified impact metrics. Registration CTA changes when registration is closed; post-event pages prioritize outputs and archive access.

Use motion sparingly to support hierarchy and state changes. Essential information remains accessible without animation, autoplay or a carousel. Reduced-motion behavior and keyboard access must be designed. Pinterest slider or parallax details remain unconfirmed.

## Proposed baseline assumptions

These contain unresolved work; they are not confirmed client requirements.

- One readiness checklist for v1, using scored single-choice answers; other answer types require confirmation. Text contact/project fields are separate from scored answers.
- Anonymous checklist completion, optional contact submission afterward, no account and no save-and-resume.
- User-confirmed: expression of interest followed by an emailed payment link and QR admission ticket. Recommendation: issue the valid admission QR only after verified payment; distinguish acknowledgement from a ticket.
- One annual summit per year; no parallel event series or multiple editions in the same year.
- One Policy and Strategy page and public Knowledge Hub downloads.
- User-confirmed: admins publish. Recommendation: no separate review workflow or scheduled release; access permissions must reflect this admin boundary.
- Contact CTA instead of newsletter integration until a provider and subscription requirements are defined.
- English content initially; localization is outside the proposed base scope.

## Exclusions and change control

Exclude from the proposed base scope: badge printing; offline check-in synchronization; delegate accounts; member networking; saved applications; sector-specific questionnaires; project file uploads; automated PDF reports; project evaluation/due diligence; public project marketplace or map; investor matching; applications to finance providers; gated content; newsletter automation; additional languages; complex agenda tracks/rooms; calls for speakers/projects; custom approval workflows; unrestricted page building.

Several of these are client questions in the PRD rather than expressly rejected features. If DSN needs one at launch, record its requirements and revise the scope, estimate and acceptance criteria before implementation. A reference website containing a feature does not bring it into scope.

## Requirements to clarify before implementation

| Issue | Why it matters | Proposed resolution |
| --- | --- | --- |
| Save versus Publish | Overview says saves are immediately public; detailed flow uses Publish | Autosave remains draft; an explicit Publish action changes the public site. Confirm wording and workflow |
| Homepage fixed versus editable hero | Settings and current edition both claim hero ownership | Edition owns event facts/theme/media; settings owns introductory or supporting copy; define precedence |
| Checklist versioning | Editing a draft must not alter historical scores | Immutable published versions; stable question and option IDs; submissions retain version and score breakdown |
| Scoring edge cases | Missing answers, zero totals, weights, rounding and boundary values are unspecified | Agree rules and examples; prevent invalid score configurations from publishing; label sample bands as illustrative |
| Readiness language | Example says Investment-ready without a validated assessment model | DSN approves wording and methodology; explain assessment limits in the result copy |
| Mid-session checklist edits | A user could answer an older version while a new version is published | Pin each attempt to its starting version and define whether older attempts can still be submitted |
| Capacity and duplicates | Capacity is a field but enforcement, duplicate rules and waitlists are undefined | Confirm whether capacity blocks submissions; define edition/email duplicate behavior; scope waitlists separately |
| Email failure | A saved registration can exist even if confirmation delivery fails | Keep one registration; define retry and operator visibility; avoid duplicate records on retry |
| Current summit | Several current flags or no current edition create ambiguity | Enforce one current edition; design a fallback when none is available |
| Deadline and event time | Closed status and session timing need a time-zone rule | Store explicit event timezone and date semantics; agree deadline cutoff and displayed timezone |
| Public/private boundary | Admin tools must read private records without exposing them publicly | Define operator roles, server access and minimum necessary exports |
| Content removal | Deleting partners, speakers or posts can break references | Agree archive/unpublish behavior and referenced-record restrictions |
| Media | Photo galleries and uploaded video storage are ambiguous | Use images/files and externally hosted video URLs in v1; define approved formats and size limits |
| Analytics | Completion and submission are different events | Track registration success, checklist result and optional submission separately; choose provider |
| Privacy operations | Consent alone does not define data handling | DSN supplies approved wording, retention/deletion rules, access owners and contact before launch |

## Architecture baseline

The PRD proposes a monorepo with a Next.js public app, self-hosted branded Sanity Studio, shared schemas/types, a public content dataset and private submissions dataset. Public forms pass through server-side validation and scoring. Publishing triggers page revalidation. Transactional email is external; Vercel hosting is proposed but unconfirmed.

Treat this as the documented architecture baseline, not a fresh assessment of current vendor capabilities or pricing. Before implementation, verify current Sanity plan/user/permission/dataset limits, private-record access from Studio, Vercel hosting constraints, webhook verification and email provider requirements against expected usage. No production stack change is proposed in this brief.

Core entities: site settings, policy content, partners, finance opportunities, posts, summit editions, speakers, agenda sessions, edition sponsorships, checklist definitions/versions, interest registrations, payment attempts/provider references, admission tickets/check-in records and project submissions. Published checklist versions must remain interpretable if the questionnaire later changes. Preserve the distinction between an organization and its sponsorship role in a particular edition.

## Client inputs and ownership

DSN/project lead supplies or approves:

- Final logo/source assets and image rights when available. The project team derives provisional branding from the supplied image now.
- Current summit year, theme, dates, timezone, venue, registration window, categories and capacity rules.
- Approved page copy, policy documents, partner categories/logos, sponsorship tiers, speakers, agenda and gallery assets.
- Review and approve the project team’s draft checklist questions, weights, bands and guidance before production use; provide audience and confidentiality requirements. Missing questions do not block prototype design.
- Registration fields, required/optional rules, confirmation copy and sender identity.
- Knowledge content types, authorship rules, initial content and year tagging requirements.
- Privacy copy, data contact, retention rules and access/export responsibilities.
- Editor numbers and role boundaries; hosting, domain, email and analytics account ownership.
- Target launch date, budget range, decision-maker, review turnaround and ongoing support expectations.

The project team supplies information architecture, UX/UI, component specification, content schema design, implementation after authorization, verification, deployment setup, training and handover within the agreed scope. Copywriting, photography and content migration volume should be explicitly allocated rather than assumed.

## Delivery gates

1. Scope review: agree baseline, exclusions, owners and unresolved decisions.
2. UX review: approve sitemap, journeys, wireframes and content inventory.
3. Visual/prototype review: approve representative screens, responsive behavior and simulated journeys.
4. Technical readiness: validate providers, plan limits, access and approved scoring/content inputs; estimate implementation by workstream.
5. Implementation: foundations/admin, public content, summit/registration, Knowledge Hub, checklist, hardening.
6. Acceptance and handover: content loading, editor exercise, operational checks, training and launch readiness.

Do not commit to a fixed implementation date or fee from page count alone. The checklist builder/versioning and private-record admin tools are significant workstreams. Obtain the deadline, content volume, team capacity and decision turnaround before estimating.

## Production acceptance baseline

- All six pillars operate within their agreed boundaries and can be maintained through fixed templates by DSN.
- Publishing changes the affected public content within an agreed measurable interval; define the PRD's within seconds requirement during technical planning.
- Interest registration validates inputs, stores records privately and sends a payment link. Verified payment issues one ticket; duplicate notifications do not issue extra tickets. Pending, failed, expired and cancelled states cannot grant admission. Admins can inspect status, resend emails and export records. Admission validation detects wrong-event, invalid, revoked and already-used tickets and records the first successful check-in atomically.
- Checklist scores match approved worked examples; historical submissions remain tied to the original version; optional submission consent is recorded.
- Filters/search and summit-year relationships behave consistently, including empty results and archived editions.
- Personal records are unavailable through unauthenticated public queries; credentials remain server-side; authorized staff access is verified.
- Mobile layouts, keyboard navigation, focus, form errors, contrast and media alternatives meet the agreed accessibility target.
- SEO, performance budgets, analytics events, email failure handling and deployment recovery are verified against agreed criteria.
- DSN completes representative editing, publishing, registration export and submission review tasks using the handover guide.

## Decisions needed first

Confirmed direction: November launch month; branding derived from the supplied image; interest-to-payment-to-QR registration; team-drafted checklist content editable by admins; admin publishing; final assets to follow. Exact launch date/year, payment provider, prices/currency, refund rules, admission operations and production checklist approval remain implementation dependencies. No questions are required to continue prototype planning.


## User decisions and November launch target

Launch month is November. The exact day and year were not provided. As this brief is dated 16 November 2026, do not assume November 2027 or promise the remaining November 2026 window. Keep dates relative until the deadline is established. Prototype design can proceed immediately using placeholders; production timing must account for payment setup, transactional email, ticket issuance and admission verification.

Branding starts from the uploaded image. Final assets are pending and should replace provisional assets without changing templates. Admins publish site content. The project team will propose initial checklist questions and scoring, editable through the planned admin; draft methodology is not presented as approved investment advice or funding eligibility.

## Paid ticketing and QR admission

This user instruction supersedes the earlier PRD base-scope exclusion of paid tickets and QR admission.

Proposed flow:

1. Visitor submits an interest form with contact details, attendee category and consent.
2. The server creates a private interest record and sends an acknowledgement containing a payment link tied to the registration, summit edition and intended amount/currency.
3. A hosted checkout collects payment. The payment provider is not yet chosen. No provider integration or transaction is authorized by this planning work.
4. Server-side verification of the provider’s payment notification confirms the expected registration, event, amount, currency and successful payment. A browser return page alone never proves payment.
5. The system issues one unique admission ticket and emails its QR code/ticket link. A payment-pending page explains what happens while verification is delayed.
6. Authorized event staff scan the QR and validate it against ticket/payment/event status. The first successful admission is recorded; repeat scans show already checked in. Minimal online admission validation is recommended as part of QR admission; staffing, devices and connectivity remain operational inputs.

Suggested separate states:

- Interest: received, cancelled.
- Payment: pending, paid, failed, expired, refunded.
- Ticket: not issued, issued, revoked; checked-in timestamp recorded separately.

Recommendations: use an opaque unguessable ticket identifier rather than personal information in the QR; protect scanning and check-in access; define reissue/revocation and refund behavior; avoid duplicate payment requests, ticket issuance and check-ins on retries. A static external payment link with no reliable registration reconciliation is insufficient for automatic ticket issuance.

Additional scope: payment-link email, hosted checkout handoff, payment verification, ticket generation/delivery, status and resend tools, minimal online QR validation, failure/retry states and admission audit records. Badge printing, seat allocation, transfer/resale, complex discounts and offline multi-device synchronization remain excluded unless added.

Sanity remains the proposed content/checklist system. Do not assume it provides atomic payment reconciliation or single-use admission guarantees merely because it stores documents. Validate a suitable private transactional store or ticketing service for payments and check-ins during technical planning; this may extend the original two-dataset architecture.

## Provisional checklist content

The following is team-proposed prototype content, not a validated assessment. Use Yes = 2, Partly = 1, No = 0 for each question, equal section weights of 25%, and provisional bands Early stage 0–39, Developing 40–69, Advanced preparation 70–100. Each section has a maximum of 4 points. Overall score is the weighted average of section percentages. Require all scored answers; omit critical-question caps in the first draft. Admins can later revise wording, options, weights, guidance and bands through versioned configuration.

| Section | Draft question | Guidance for a weak answer |
| --- | --- | --- |
| Project definition | Is the infrastructure problem, target location and intended beneficiary group clearly documented? | Define the problem, location and beneficiaries in a short project brief |
| Project definition | Is there a defined technical solution and initial feasibility assessment? | Document solution options and commission or complete initial feasibility work |
| Delivery readiness | Is a responsible delivery organization and accountable project lead identified? | Name the delivery organization, project lead and responsibilities |
| Delivery readiness | Have land/access, permits and relevant stakeholder requirements been identified? | Prepare a requirements register with owners and outstanding actions |
| Climate and safeguards | Is there an initial estimate of climate benefits with a stated baseline and assumptions? | Establish baseline data and document the estimation method |
| Climate and safeguards | Have environmental, social and climate resilience risks been screened? | Complete an initial risk screening and list mitigation actions |
| Finance preparation | Is there an initial capital and operating cost estimate with stated assumptions? | Prepare a cost estimate and document its basis |
| Finance preparation | Is the proposed revenue or funding model documented, including the financing gap? | Explain funding sources, revenue assumptions and the remaining gap |

The result should explain that it is an indicative self-assessment, not certification, due diligence or a funding commitment. DSN review is required before public production scoring. Versioned questions and server-recalculated results remain required even when admins configure the content.

## Event imagery sources

User-provided asset folders:

- https://drive.google.com/drive/folders/1QMZI4h9vYkWKznisCztEZuFbyY_vazUQ
- https://drive.google.com/drive/u/0/mobile/folders/15yhlPcr9PIfewPlu73zVZ9VEH_n9_b4a?usp=share_link

Folder access and image selection are separate from permission to publish any particular image. Verify event/year attribution and usage approval before production use. Do not describe or select images until accessible and inspected. Final source files remain pending.

Access check on 16 November 2026: the original first-folder URL returned Google’s 404 page. The user supplied a corrected URL (without the hyphen before Y); this is now the asset reference. Browser access to the corrected URL failed with a connection/protocol error, so its contents remain unverified. The second resolved to a folder titled Videos, but no media rows appeared in the available browser view. No event image or video has yet been visually inspected. Google Drive connection has been offered as an alternative access path and is not confirmed connected.
