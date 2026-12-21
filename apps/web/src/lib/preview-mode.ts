/**
 * Preview mode: the site is running without its database, for example on a
 * Netlify preview for the DIN team to check. Pages show the approved built-in
 * copy and forms are switched off. Setting DATABASE_URL turns everything on.
 */
export const previewOnly = process.env.NODE_ENV === "production" && !process.env.DATABASE_URL;

export const PREVIEW_FORM_MESSAGE = "This is a preview of the new DIN Summit website. Forms are switched off until it goes live. To reach the secretariat now, email exhibitions@dinsummit.org.";
