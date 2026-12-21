# DIN Console: sign-in, roles and setup

## How sign-in works

- Staff sign in to the DIN Console with their **email and password**, then a **six-digit code sent to their email**. Every role gets the code; it expires after 5 minutes and is never stored in readable form.
- **Invite-only.** An account can only be created for an email address an Admin has invited. The invitation decides the role.
- **Roles live in our database** (Admin, Publisher, Editor, Programme, Read-only). The server checks the role on every page and every action.
- Removing someone's access signs them out everywhere at once.

## Where things live

Everything is in one Postgres database: website content (drafts, published versions and history), approvals, accounts, participants and emails. Uploaded photos and files are stored on the server in `MEDIA_DIR`. There is no outside content service.

## Setup

1. Start Postgres and create the tables:
   ```
   npm run db:up
   npm run db:migrate
   ```
2. Copy `apps/admin/.env.example` to `apps/admin/.env.local` and `apps/web/.env.example` to `apps/web/.env.local`, then fill in:
   - `BETTER_AUTH_SECRET`: `openssl rand -base64 32`
   - `SMTP_URL` and `MAIL_FROM`: Resend, `smtps://resend:<API key>@smtp.resend.com:465`, sending from a verified domain. Without `SMTP_URL`, emails are kept in the console under Messages and email, and sign-in codes are printed in the console's server log (development only).
   - `REGISTRATION_SECRET`: the same value in both apps (`openssl rand -base64 36`). It builds participants' personal links; changing it breaks links already emailed.
   - `CRON_SECRET`: protects `/api/jobs`.
3. Invite the first Admin (nobody exists yet to invite from the console):
   ```
   npm run invite --workspace=@din/admin -- name@example.org "Their Name" admin
   ```
   They open the printed link to set a password.
4. Run both apps: `npm run dev` (site, port 3000) and `npm run dev:admin` (console, port 3334).
5. In production, call the scheduled jobs every 15 minutes (lapsed invitations, reminders, deleting old personal details):
   ```
   curl -fsS -X POST -H "Authorization: Bearer $CRON_SECRET" https://<console>/api/jobs
   ```

## The publishing workflow

1. An Editor (or anyone who can edit) changes a page. Every change autosaves as a draft and appears in the live preview beside the form. The public site doesn't change.
2. **Send for approval** pins the exact draft that was sent. Publishers are emailed.
3. A Publisher opens **Review & publish**, sees each changed field (before and after) and the page as it will look, then publishes or sends it back with a comment.
4. If the draft changes after it was sent, the request says so and has to be reviewed again before it can be published.
5. If two Publishers press Publish together, only the first goes through.
6. The homepage, contact and footer, readiness questions, privacy notice and participant emails need a second person, even when a Publisher made the change.
7. Deleting a live item goes through the same approval. Items never published are deleted straight away.
8. Every published version, including deletions, is kept and can be restored from **Version history**.
