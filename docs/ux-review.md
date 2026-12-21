# DIN Summit: UX and content review before build

17 December 2026. This reviews the design canvas (https://claude.ai/artifact/TLoP9ymGPeTCbe7GjBnkkv): 15 public pages and 23 admin screens.

## Already fixed on the canvas (pass 1)

| Issue | Fix |
|---|---|
| The site spoke about DIN Summit 2.0 (29 Sept 2026) as upcoming, but it has already happened. | Homepage line now reads "held 29 September 2026". The Request page now opens on a **"Requests for the next edition aren't open yet"** state with an email "Notify me". The open form returns automatically when a summit's "Requests open" switch is on. |
| Leaf green text (#5B9140) on white is 3.8:1, which fails WCAG AA for small text (74 uses). | Small text now uses a darker leaf, **#3E7A2A** (5.2:1). Leaf stays for fills, borders, icons and bars, so the brand palette is unchanged. Tell the client this is an accessibility tint, not a new colour. |
| The same action had two labels ("Register your interest" and "Request to participate"). | One label when open ("Request to participate"). Between editions it reads "Get notified when requests open". |
| The admin sidebar had 13 flat items. | Grouped under **Website**, **Programme** and **Admin**, which also matches the roles. |

## Recommended next, in priority order

### P1: before build starts

1. **Design the phone versions.** Most visitors in Nigeria will arrive on a phone from a WhatsApp link, and nothing on the canvas is drawn at phone width. Draw the homepage, a pillar page, the readiness check, the Request page and the mobile menu (with both dropdowns) at 390px. This is the biggest gap.
2. **Make the site aware of where it is in the summit cycle.** The site moves through three states every year, and each should change the hero, buttons and Request page without anyone rewriting copy:
   - *Next edition announced:* date and venue; requests open or opening soon.
   - *Summit week:* programme, livestream or "happening now".
   - *Between editions:* outcomes; "notify me". This is where it is today.

   It's driven by the summit record (date plus the "Requests open" switch), which keeps the [one-place rule](redesign-plan.md).
3. **Shorten the homepage** from 12 sections to 9. Recommendation:
   - fold "Two speeds" into the intro line of the pillars section;
   - turn the four-sector cards into a single strip of four links;
   - show partners as one logo row linking to the Partners page.

   The pillars, outcomes, Convener and summits sections then get the attention.
4. **Get Summit 2.0's real outcomes.** The event was three months ago. The communiqué, figures, speakers and photos should exist now. Until they arrive, the Summit 2.0 page and the pillar "From the summits" lists show brackets. Hide sections that are empty, which the design already supports. Don't launch with brackets.
5. **One headline number.** The strategy deck says "400+ stakeholders" and the report counts 333 documented participants. The site uses 333 everywhere, which is right. Make sure the client's press and partners material doesn't contradict it, or footnote the difference ("333 registered; 400+ engaged across the programme").

### P2: during build

6. **Role-aware admin.** Hide what a role can't use. An Editor doesn't see the Programme group; Programme staff don't see Website. Each role's Home shows only its own "needs attention" cards.
7. **A generic Review & publish.** It's currently drawn for the homepage. Make the title, scope and checks come from what's being published (a summit page, an album, the privacy notice, the readiness questions).
8. **Empty, error and loading states.** Needed for: a failed upload, a photo too small, a lost connection while editing ("saved on this device, will sync"), a session timing out mid-edit, and a publish that fails because a colleague changed the page.
9. **Required alt text and captions.** Make a photo description required before a gallery album can be published (an accessibility requirement). Offer "Use the caption" as a one-click fill.
10. **Version history.** Add a "History" link on every editor showing the last 20 published versions, with "Preview" and "Restore". Restoring creates a draft that goes through review again.
11. **Participants at scale.** Add:
    - bulk select (approve or waitlist many at once);
    - duplicate detection by email;
    - saved invitation templates;
    - an accreditation list export for the venue (name, organisation, badge type);
    - a simple check-in list for the day.
12. **Admin on a phone.** Publishers and Programme leads will approve on their phones. Make Home, approvals, Review & publish and Participant detail work at phone width; editing can stay desktop-first.

### P3: polish

13. **Readiness check:** add "Email me my result" without sharing it with DIN, and a printable result page. Show the band thresholds on the result.
14. **Resources:** add search once there are more than about 20 items, and file size and page count on downloads (people are often on mobile data).
15. **Performance:** follow the Nigerian Design System guidance of about 700KB per page. Serve AVIF/WebP, size images for the screen, lazy-load the gallery, and use a poster image instead of autoplay video on phones.
16. **Microcopy:**
    - every button says what happens ("Send my request", not "Submit");
    - form errors say how to fix it ("Enter an email like name@organisation.org");
    - dates are always written in full ("29 September 2026").
17. **Share previews:** set an Open Graph image and description per summit and pillar page, so WhatsApp and LinkedIn links look official.

## Content still needed from the client

- Summit 2.0 communiqué, outcome figures, speakers, and approved photos with credits.
- VP's approved quote and official portrait; the second person's name and title.
- Secretariat address; privacy retention period and data-protection contact; legal sign-off on the privacy notice.
- Approval of the readiness questions, weights and bands.
- Stem font files and licence (Manrope is standing in).
- A domain, and the Summit poster file again (the copy received is empty).
