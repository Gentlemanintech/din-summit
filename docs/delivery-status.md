# Public site delivery status

## First working slice

Public application scaffold; typed local content; responsive header and hero; expanding six-pillar section; summit spotlight; footer; pillar landing pages; resource browsing and original draft articles; browser-only sample checklist; event-information, closed registration, contact and privacy placeholder pages; shared styling; error states; CI and documentation.

## Deliberately deferred

- Custom admin editing screens beyond the homepage hero.
- Registration collection and transactional storage.
- Payment provider, confirmation email and QR admission tickets.
- Final event date, year, venue, agenda, speakers, partner directory and official policy/download documents.
- Approved privacy notice, data retention and data-protection contact.
- CMS-backed search, summit archives, analytics and live publication revalidation.
- Production hosting and domain configuration.

The draft resource library and sample readiness assessment are demonstration content. Draft metadata and robots restrictions prevent intended indexing; they are not authentication or a substitute for private hosting.

## Sanity integration — November 20, 2026

Standalone Studio and a separate custom admin with a homepage hero editor are implemented. Homepage and site-setting schema deployed to `5zfa1v0o` / `production`. Existing editorial content is in two unpublished singleton drafts; the user requested they remain unpublished. Public homepage sections and footer read validated published content with local fallbacks via the Live Content API. The pillar pages, resource library and checklist remain local.

The custom hero editor supports text, CTA links, slide order, adding/removing highlights, preview/full-video URLs and poster uploads. Fields autosave to Sanity drafts. Review & publish provides an interactive whole-homepage preview and guarded publication of the entire Homepage document. No content was published during implementation. The local sign-in screen and login-provider redirect were verified; end-to-end draft persistence remains to be verified after an authorized user signs in. Other editing areas open Studio. No payment, registration or QR features have been implemented.

Per-slide media is implemented in Studio, custom admin, public carousel and interactive review: image default, optional mobile image, focal points, existing-image selection, short-clip uploads and hosted full-video links. Video uploads are limited in the custom admin to 30 seconds / 20 MB; dedicated full-film streaming uploads remain unconfigured. Existing draft content is preserved and no documents were published.

Three hero compositions are implemented: Signature default, Editorial split and Summit announcement. The custom admin uses illustrated selection cards. Announcement date/location are validated before publication. Existing slides remain Signature until an editor selects a different composition. No draft was published during implementation.

Fixed published-slide fallback caused by null optional event fields; replaced the approximate inline preview with the actual public hero using SDK-local draft messages. Public routes read the published origin without persistent caching and refresh on published document events. Added four colour-only backgrounds with visual swatches. Existing published event details were verified on the public page; preview text and palette changes were verified with a local sample harness. No document publication was performed during verification.

The public summit experience has been redesigned: homepage photo feature with a forest-green information panel and keyboard-accessible priority tabs; dedicated `/summit` page with a photographic introduction, participation themes, event-status banner and practical attendance FAQ. Both use the published Sanity summit content. No speakers, dates or attendance counts were invented or published.

A shared speaker-list section now appears below the summit agenda on the homepage and `/summit`. Four clearly labelled, illustrative profile slots use DIN-toned SVG placeholders; no names, affiliations or confirmations are fabricated. Confirmed speaker data and photos still need to be supplied and connected.
