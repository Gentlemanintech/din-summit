"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import {
  publishDocument,
  useApplyDocumentActions,
  useDocument,
  useDocumentPermissions,
  useDocumentSyncStatus,
} from "@sanity/sdk-react";
import { useDraftFrame } from "./use-draft-frame";
import { homeHandle } from "./types";
import { validateHomepage } from "./review-validation";
const emptyHome: Record<string, unknown> = {};
const publicUrl =
  process.env.NEXT_PUBLIC_PUBLIC_SITE_URL || "http://127.0.0.1:3000";
export function HeroReview() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="review-open" onClick={() => setOpen(true)}>
        Review & publish ↗
      </button>
      {open && <ReviewDialog close={() => setOpen(false)} />}
    </>
  );
}
function ReviewDialog({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="review-dialog"
      onCancel={close}
      onClose={close}
    >
      <Suspense
        fallback={
          <p className="editor-loading">Preparing the homepage draft…</p>
        }
      >
        <ReviewDocument close={close} />
      </Suspense>
    </dialog>
  );
}
function ReviewDocument({ close }: { close: () => void }) {
  const { data } = useDocument<Record<string, unknown>>(homeHandle);
  const home = data || emptyHome;
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(1280);
  useEffect(() => {
    if (!stage.current) return;
    const observer = new ResizeObserver((entries) =>
      setStageWidth(entries[0]?.contentRect.width || 1280),
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, stageWidth / 1280);
  const [width, setWidth] = useState<"desktop" | "phone">("desktop");
  const [confirmed, setConfirmed] = useState("");
  const [success, setSuccess] = useState(false);
  const { snapshot, rendered, ready } = useDraftFrame(home, frame);
  const errors = validateHomepage(home);
  const origin = new URL(publicUrl).origin;
  return (
    <>
      <header className="review-header">
        <div>
          <p className="editor-eyebrow">Homepage / Final review</p>
          <h2>See it before the world does.</h2>
        </div>
        <button onClick={close} aria-label="Close review">
          ✕
        </button>
      </header>
      <div className="review-toolbar">
        <div role="group" aria-label="Preview width">
          <button
            aria-pressed={width === "desktop"}
            onClick={() => setWidth("desktop")}
          >
            Laptop
          </button>
          <button
            aria-pressed={width === "phone"}
            onClick={() => setWidth("phone")}
          >
            Phone
          </button>
        </div>
        <span>
          {rendered === snapshot
            ? "Current draft preview"
            : "Connecting to public preview…"}
        </span>
      </div>
      <div className="review-layout">
        <div className="review-stage" ref={stage}>
          <iframe
            ref={frame}
            style={
              width === "desktop"
                ? { width: 1280, zoom: scale, height: 600 / scale }
                : undefined
            }
            className={`review-frame review-frame--${width}`}
            title="Interactive unpublished DIN homepage"
            src={`${origin}/review/homepage`}
            allow="autoplay; fullscreen"
          />
          <p>
            Scroll and interact inside the preview. Page links open in a
            separate tab.
          </p>
          {!ready && (
            <p role="status">
              The public site must be running at {origin} to load this preview.
            </p>
          )}
        </div>
        <aside className="review-publish">
          <p className="editor-eyebrow">Publication scope</p>
          <h3>The whole homepage.</h3>
          <p>This publishes all current Homepage draft content together:</p>
          <ul>
            <li>Hero slides and video settings</li>
            <li>Summit spotlight</li>
            <li>Partners</li>
            <li>Closing invitation</li>
          </ul>
          <p className="review-note">
            Footer settings and other pages are separate documents and are not
            published here. Local content on the page is shown as it is today.
          </p>
          {errors.length > 0 ? (
            <div role="alert" className="review-validation">
              <strong>Fix these before publishing</strong>
              <ul>
                {errors.map((error, i) => (
                  <li key={`${i}-${error}`}>{error}</li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="review-valid">✓ Homepage content checks passed</p>
          )}
          <label className="review-consent">
            <input
              type="checkbox"
              checked={confirmed === snapshot}
              disabled={rendered !== snapshot || errors.length > 0 || success}
              onChange={(event) =>
                setConfirmed(event.target.checked ? snapshot : "")
              }
            />
            <span>
              I have reviewed the interactive page and want to publish the
              entire Homepage draft.
            </span>
          </label>
          <Suspense fallback={<p>Checking draft sync…</p>}>
            <SyncGate
              enabled={
                confirmed === snapshot &&
                rendered === snapshot &&
                errors.length === 0 &&
                !success
              }
              onPublished={() => setSuccess(true)}
            />
          </Suspense>
          {success && (
            <p role="status" className="review-success">
              Homepage published successfully.{" "}
              <a href={publicUrl} target="_blank" rel="noopener noreferrer">
                View the live page ↗
              </a>
            </p>
          )}
          <button className="review-back" onClick={close}>
            ← Back to editing
          </button>
          <p className="review-note">
            If the draft changes during review, review and confirm it again
            before publishing.
          </p>
        </aside>
      </div>
    </>
  );
}
function SyncGate({
  enabled,
  onPublished,
}: {
  enabled: boolean;
  onPublished: () => void;
}) {
  const synced = useDocumentSyncStatus(homeHandle);
  return (
    <>
      <p className="review-note">
        {synced
          ? "All draft edits are synced."
          : "Waiting for draft edits to sync…"}
      </p>
      <Suspense fallback={<p>Checking publish permissions…</p>}>
        <PublishAction enabled={enabled && synced} onPublished={onPublished} />
      </Suspense>
    </>
  );
}
function PublishAction({
  enabled,
  onPublished,
}: {
  enabled: boolean;
  onPublished: () => void;
}) {
  const action = publishDocument(homeHandle);
  const permissions = useDocumentPermissions(action);
  const apply = useApplyDocumentActions();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const inFlight = useRef(false);
  async function publish() {
    if (!enabled || !permissions.allowed || inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      await apply(publishDocument(homeHandle));
      onPublished();
    } catch {
      setError(
        "Publication failed. Your draft is retained. Check your connection and permissions, review the latest draft, then try again.",
      );
    } finally {
      setBusy(false);
      inFlight.current = false;
    }
  }
  return (
    <>
      <button
        className="review-publish-button"
        disabled={!enabled || !permissions.allowed || busy}
        onClick={publish}
      >
        {busy ? "Publishing homepage…" : "Publish homepage"}
      </button>
      {!permissions.allowed && (
        <p role="status" className="field-error">
          Your Sanity role does not permit publication. {permissions.message}
        </p>
      )}
      {error && (
        <p role="alert" className="field-error">
          {error}
        </p>
      )}
    </>
  );
}
