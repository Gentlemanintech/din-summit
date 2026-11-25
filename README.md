# DIN Summit

The public website for Decarbonizing Infrastructure in Nigeria. This first implementation follows the agreed DIN header, six-pillar interaction and summit spotlight. It uses Next.js App Router, React, TypeScript and CSS design tokens.

## Get started

Requires Node 24 and npm 11. Run from the repository root:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The public site reads published content from Sanity project `5zfa1v0o`, dataset `production`, with local editorial fallbacks when content is missing or unavailable. No write token is exposed to the browser. Copy `apps/web/.env.example` to `apps/web/.env.local` to override settings.

Run the other apps in separate terminals:

```sh
npm run dev:studio # http://127.0.0.1:3333 — standalone Sanity Studio
npm run dev:admin  # http://127.0.0.1:3334 — custom admin and hero editor
```

Studio is not embedded in either Next.js app. The custom admin edits the homepage hero at `/hero` using the Sanity App SDK. It supports slide text, links, ordering, up to six slides, video URLs, poster uploads and an approximate draft preview. Changes autosave to drafts. Review & publish opens an interactive full-page preview at laptop and phone widths, validates all Homepage sections and requires explicit confirmation plus publish permission. Other content areas open in standalone Studio. Both use Sanity editor authentication.

## Project structure

```text
apps/web/
  public/              Versioned static assets
  src/
    app/               Routing, page metadata and error boundaries
      (public)/        Public page composition
    components/
      layout/          Navigation, brand and footer
      ui/              Small shared presentation components
    content/           Typed draft content; future CMS integration boundary
    features/          Home, pillars, knowledge and readiness experiences
    lib/               Pure scoring logic and site configuration
    styles/            Tokens, base styles and domain styles
docs/                  Architecture, status and asset provenance
```

The npm workspace contains `apps/web` (public Next.js), `apps/admin` (custom Next.js dashboard) and `studio` (standalone Vite-based Sanity Studio). Keep schema changes in `studio/schema-types`; queries live in `apps/web/src/sanity`. Run `npm run typegen` after changing schemas or queries.

## Commands

| Command         | Purpose                                           |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Local development                                 |
| `npm run check` | Lint, strict type checking and scoring tests      |
| `npm run build` | Production compilation and static page generation |
| `npm start`     | Serve the production build                        |

## Working public features

- Responsive navigation and native accessible menu/search dialogs.
- Six animated pillar cards, with a compact gallery on smaller screens and reduced-motion support.
- Summit spotlight, pillar pages and summit/registration-information pages.
- Searchable/filterable Knowledge Hub with clearly labelled editorial drafts.
- Eight-question browser-only sample checklist with weighted section scoring, guidance and restart.
- Metadata, development no-index safeguards, 404 and error states.

## Phase boundaries

Homepage hero slides/media, summit spotlight, partner identities, closing invitation, footer links and social profiles are connected to Sanity. Pillar pages, the knowledge library and the sample questionnaire still use local typed content.

Two singleton drafts, `drafts.homePage` and `drafts.siteSettings`, were prepared from the existing site. They remain **unpublished at the user's request**. Edit the hero in the custom admin and other sections in Studio; published content is loaded directly from Sanity’s origin by the public app. Do not publish as part of setup or testing. The public app uses its existing fallback content until publication.

`studio/scripts/seed-drafts.ts` is idempotent and skips any document with an existing draft or published version. Run only when intentionally initializing a new dataset: `cd studio` then `../node_modules/.bin/sanity exec scripts/seed-drafts.ts --with-user-token`.

Full films use external streaming/embed URLs, not Sanity file assets. Sanity image uploads are supported for the hero poster.

The public site does not submit personal information, process payments or issue tickets. Registration displays a closed state. The readiness rubric is provisional and answers are not persisted. Contact details, partners, event facts and official documents remain pending.

See [architecture](docs/architecture.md), [delivery status](docs/delivery-status.md) and [asset provenance](docs/assets.md). Before a public launch, approve content and assets, connect the required services, set the production URL and deliberately remove the no-index gate. Run the checks and production build before merging.

### Custom hero admin

Open `http://127.0.0.1:3334/hero` and sign in with an account that has access to DIN. The local origin is registered with credentialed Sanity CORS. Sign-in uses Sanity’s project providers and the SDK handles the callback and session; no shared write token is shipped. Public pages keep the published perspective. Authenticated browser save/publish verification requires signing in; lint, TypeScript and production-build checks can run without a session.

Before deploying this admin beyond localhost, configure the supported Sanity application hosting/OAuth flow, register its callback and CORS origins, and verify the entire authenticated workflow there.

The review iframe at `/review/homepage` receives draft content only in memory via origin- and source-checked messages from the custom admin. It uses the public page components and published footer settings. No draft token or persistent draft API is exposed. Set `NEXT_PUBLIC_ADMIN_URL` in the web app for a different trusted admin origin. Publishing affects the whole `homePage` document, including summit, partners and closing invitation; `siteSettings` is separate. The implementation was not used to publish content during development.

### Per-slide hero media

New highlights default to an image background. Each slide owns its image, optional phone image, hotspot/focal point, image description, short preview clip and full-film links. The custom admin can upload images, choose existing Sanity image assets and upload a short MP4/WebM preview (up to 30 seconds / 20 MB). Full-film uploads to a streaming provider are not configured; full films use hosted direct/embed URLs. Image slides can also open a full film. Only the active slide mounts its preview video, and the carousel pauses while the full-film dialog is open. Legacy slides keep their shared fallback media until explicitly changed; no migration overwrites existing drafts. The interactive review uses the same per-slide normalization and public components.

### Hero layout selection

Each slide has an illustrated, keyboard-accessible radio-card selector for Signature (default), Editorial split and Summit announcement. Missing layout values render as Signature without migrating or overwriting existing drafts. Summit announcement exposes event date, location and an optional announcement label; publication requires date and location, which may explicitly say “to be announced”. All three compositions support the same slide-owned media and responsive full-page review.

### Draft preview and publication freshness

The inline admin preview and full review both use the real public carousel, fed SDK-local draft state through an origin/source-checked in-memory message channel. Draft validation permits unfinished text without replacing it with sample content; public normalization accepts null optional event fields returned by GROQ. Public server reads use `useCdn: false`, `cache: no-store` and the published perspective (React cache deduplicates only within a request). A published-document listener refreshes open public routes after committed `homePage` / `siteSettings` mutations and when the tab becomes active. Private preview frames are outside that listener. No draft or write token is sent to public browsers.

Select Background → Colour to use Forest, Sage, Ivory or Teal without uploading an asset. The chooser uses visual swatches; public layouts apply matching foreground and button colours. Existing image/video selections remain saved when switching backgrounds.
