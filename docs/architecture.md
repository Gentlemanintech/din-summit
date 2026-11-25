# Public site architecture

## Current boundary

The public Next.js app, custom admin hero editor and standalone Sanity Studio are separate npm workspaces. Studio runs with Vite on port 3333; the custom admin Next.js app uses port 3334. Studio is not embedded in Next.js. Existing planning and preview files remain untouched at the root.

App Router pages compose features; they do not contain persistence or provider logic. Server-rendered pages are the default. Client boundaries are limited to interactive navigation, pillar selection, resource filters and the sample readiness questionnaire. CSS handles card transitions, including reduced-motion behavior.

`src/content` owns typed, reviewable local content. This is the integration boundary for later Sanity queries: preserve the view models consumed by the UI, map CMS data into them, validate external responses and keep server-only credentials outside client modules. Do not introduce a provider dependency before one is needed.

`src/lib/readiness.ts` contains the pure indicative scoring calculation and invariants. It rejects ambiguous question IDs, invalid answers and invalid weights. If submissions are introduced, compute authoritative scores server-side using a pinned immutable questionnaire version. A browser result must never become a trusted submitted score.

## Planned, not implemented

Additional custom admin editing forms; private registration storage; transactional emails; hosted payment links and verified webhooks; QR ticket issuance and authenticated single-use admission validation. These are independent future workstreams, not hidden behind mock success responses.

The later admission/payment system needs transactional consistency. Do not select its store solely because Sanity is used for editorial content. Stable registration, payment and ticket identifiers and idempotent provider-event handling are necessary.

## Conventions

- TypeScript strict mode and small feature-owned modules.
- Local assets, with Next Image sizing and object-fit defined at each slot.
- Tokens centralize the agreed green, neutrals, typography and transitions.
- Content pending client approval is explicit. No invented partners, dates, testimonials or attendee figures.
- Native dialogs handle modal focus containment and Escape. Controls have visible focus and accessible names.
- Keep the root no-index and robots restriction during development. Changing those is an explicit launch task.
- Lockfile and CI provide reproducible installation and verification.
- The current dependency audit reports seven moderate development-tool advisories in the TypeScript ESLint dependency chain; production dependencies report none. Review upstream fixes before release.

## Validation

`npm run check` covers static analysis and scoring invariants. `npm run build` validates production compilation and route generation. Browser review covers responsive sizing, navigation/dialog behavior, pillar switching, filtering and questionnaire completion. Do not infer animation or keyboard correctness from a static screenshot alone.

## Sanity content boundary

Project `5zfa1v0o` / `production`. Studio schema is authoritative and deployed. `homePage` and `siteSettings` are singleton documents. Current site content is seeded only into drafts; publication is explicitly withheld at the user's request.

The public app uses `next-sanity` `defineLive`, `sanityFetch` and `SanityLive`. A single explicit GROQ projection is generated with TypeGen and mapped through Zod validation into existing component view models. Missing/invalid sections fall back to local content. No draft endpoint or preview token is exposed. A server-only optional Viewer token can support future authenticated previews; do not add write tokens to public environment variables.

The custom admin provides a hero editor at `/hero`, with Sanity App SDK field edits, stable keyed slide ordering, media settings and image uploads. The SDK owns form values and autosaves draft changes. An approximate preview reads the same draft; Review & publish uses the same public components in an origin-checked preview iframe, with responsive widths and interactive cards, carousel and video. The entire Homepage draft is validated and must be synced, rendered and explicitly confirmed before the SDK publish action is enabled for an authorized editor. A standalone sign-in gate uses the project’s Sanity providers before mounting SanityApp. Other editing areas still open Studio. No visitor data is stored.

Local CORS origins `http://127.0.0.1:3333` and `http://127.0.0.1:3000` were added. Add production origins deliberately when hosting is selected.

The dependency audit currently includes transitive Sanity CLI advisories (`js-yaml` and `smol-toml`, among others). Do not use the audit's suggested major downgrade automatically; review upstream patch compatibility before release.

The hero draft iframe now renders the actual public carousel instead of an approximate hard-coded miniature. It follows the selected slide and receives edits without requiring publication. The public parser handles GROQ null optional fields; the draft parser accepts incomplete edits while keeping invalid destinations inert. Colour-only media has four allowlisted DIN palettes and mounts no background image or video.
