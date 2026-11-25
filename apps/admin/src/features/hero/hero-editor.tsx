"use client";
import { Component, Suspense, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  useDocument,
  useEditDocument,
  useDocumentSyncStatus,
} from "@sanity/sdk-react";
import { homeHandle, fieldPath, type Slide } from "./types";
import { DraftField, PosterField } from "./hero-fields";
import { LayoutPicker } from "./layout-picker";
import { SlideMediaFields } from "./slide-media-fields";
import { HeroDraftPreview } from "./hero-preview";
import "./hero-editor.css";
import { HeroReview } from "./hero-review";
import { EditorAuth } from "./editor-auth";

class EditorBoundary extends Component<
  { children: ReactNode },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <div className="hero-editor__error" role="alert">
        <h2>The editor couldn’t connect.</h2>
        <p>
          Your published content has not changed. Check your Sanity sign-in and
          connection, then reload this page.
        </p>
        <button onClick={() => window.location.reload()}>Reload editor</button>
        <Link href="/overview">Back to admin</Link>
      </div>
    ) : (
      this.props.children
    );
  }
}
function SavingStatus() {
  const synced = useDocumentSyncStatus(homeHandle);
  return (
    <span className={`save-status${synced ? " is-saved" : ""}`} role="status">
      <span />
      {synced ? "Draft synced" : "Saving draft…"}
    </span>
  );
}
export default function HeroEditor() {
  return (
    <div className="hero-editor">
      <header className="editor-topbar">
        <Link href="/overview" aria-label="DIN admin home">
          <Image
            src="/din-logo.png"
            alt="DIN Summit"
            width={2172}
            height={724}
          />
        </Link>
        <div>
          <span className="draft-badge">DRAFT WORKSPACE</span>
          <a
            href={
              process.env.NEXT_PUBLIC_PUBLIC_SITE_URL ||
              "http://127.0.0.1:3000/"
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            View public site ↗
          </a>
        </div>
      </header>
      <EditorBoundary>
        <EditorAuth>
          <Suspense
            fallback={<div className="editor-loading">Loading draft…</div>}
          >
            <HeroDraftEditor />
          </Suspense>
        </EditorAuth>
      </EditorBoundary>
    </div>
  );
}

function HeroDraftEditor() {
  const { data } = useDocument<Slide[]>({ ...homeHandle, path: "heroSlides" });
  const editSlides = useEditDocument<Slide[]>({
    ...homeHandle,
    path: "heroSlides",
  });
  const [selected, setSelected] = useState<string | null>(null);
  const [tab, setTab] = useState<"slides" | "media">("slides");
  const [error, setError] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);
  const slides = data || [];
  const active = slides.find((slide) => slide._key === selected) || slides[0];
  function reorder(key: string, direction: number) {
    setError("");
    void editSlides((current) => {
      const next = [...(current || [])];
      const index = next.findIndex((slide) => slide._key === key),
        target = index + direction;
      if (index >= 0 && target >= 0 && target < next.length)
        [next[index], next[target]] = [next[target]!, next[index]!];
      return next;
    }).catch(() => setError("The order could not be saved. Try again."));
  }
  function addSlide() {
    const key = crypto.randomUUID();
    setError("");
    void editSlides((current) =>
      (current || []).length >= 6
        ? current
        : [
            ...(current || []),
            {
              _key: key,
              _type: "heroSlide",
              label: "New highlight",
              mediaType: "image",
              layout: "signature",
              eyebrow: "",
              title: "Your next headline",
              description: "Add a short introduction for this highlight.",
              action: "Learn more",
              href: "/summit",
              theme: "film",
            },
          ],
    )
      .then(() => setSelected(key))
      .catch(() => setError("The new slide could not be saved."));
  }
  function removeSlide(key: string) {
    setError("");
    void editSlides((current) =>
      (current || []).length <= 1
        ? current
        : (current || []).filter((slide) => slide._key !== key),
    )
      .then(() => {
        setRemoving(null);
        setSelected(null);
      })
      .catch(() => setError("The slide could not be removed."));
  }
  return (
    <>
      <div className="editor-heading">
        <div>
          <p className="editor-eyebrow">Homepage / Hero</p>
          <h1>The opening story.</h1>
          <p>Shape the first impression. Changes autosave to your draft.</p>
        </div>
        <Suspense fallback={<span>Checking sync…</span>}>
          <div className="editor-heading-actions">
            <SavingStatus />
            <HeroReview />
          </div>
        </Suspense>
      </div>
      <div className="editor-tabs" aria-label="Hero editor sections">
        <button
          aria-pressed={tab === "slides"}
          onClick={() => setTab("slides")}
        >
          Slides <span>{slides.length}</span>
        </button>
        <button aria-pressed={tab === "media"} onClick={() => setTab("media")}>
          Legacy defaults
        </button>
        <span>Draft editing</span>
      </div>
      {error && (
        <p className="editor-alert" role="alert">
          {error}
        </p>
      )}
      <div className="editor-workspace">
        <aside className="slide-sidebar">
          <div className="slide-sidebar__heading">
            <h2>Carousel highlights</h2>
            <span>{slides.length} / 6</span>
          </div>
          <ol>
            {slides.map((slide, index) => (
              <li
                key={slide._key}
                className={active?._key === slide._key ? "is-selected" : ""}
              >
                <button
                  className="slide-select"
                  aria-pressed={active?._key === slide._key}
                  onClick={() => {
                    setSelected(slide._key);
                    setTab("slides");
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{slide.label || "Untitled highlight"}</strong>
                    <small>{slide.title || "Add a headline"}</small>
                  </div>
                </button>
                <div className="slide-reorder">
                  <button
                    disabled={index === 0}
                    aria-label={`Move ${slide.label || "slide"} up`}
                    onClick={() => reorder(slide._key, -1)}
                  >
                    ↑
                  </button>
                  <button
                    disabled={index === slides.length - 1}
                    aria-label={`Move ${slide.label || "slide"} down`}
                    onClick={() => reorder(slide._key, 1)}
                  >
                    ↓
                  </button>
                </div>
              </li>
            ))}
          </ol>
          <button
            className="editor-add"
            disabled={slides.length >= 6}
            onClick={addSlide}
          >
            ＋ Add highlight
          </button>
          <p>One to six slides. Use the arrows to change their order.</p>
          <Link href="/overview">← Admin overview</Link>
        </aside>
        <section
          className="editor-form"
          aria-label={
            tab === "slides" ? "Slide fields" : "Video and poster settings"
          }
        >
          {tab === "slides" ? (
            active ? (
              <>
                <div className="editor-panel-heading">
                  <div>
                    <p className="editor-eyebrow">Selected highlight</p>
                    <h2>{active.label || "Untitled highlight"}</h2>
                  </div>
                  <button
                    className="editor-remove"
                    disabled={slides.length <= 1}
                    onClick={() => setRemoving(active._key)}
                  >
                    Remove
                  </button>
                </div>
                {removing === active._key && (
                  <div
                    className="editor-remove-confirm"
                    role="group"
                    aria-label="Confirm slide removal"
                  >
                    <p>
                      Remove this slide from the draft? Published content will
                      stay unchanged.
                    </p>
                    <button onClick={() => removeSlide(active._key)}>
                      Remove slide
                    </button>
                    <button onClick={() => setRemoving(null)}>
                      Keep slide
                    </button>
                  </div>
                )}
                <Suspense
                  key={active._key}
                  fallback={<p>Loading slide fields…</p>}
                >
                  <LayoutPicker slideKey={active._key} />
                  {active.layout === "announcement" && (
                    <div className="event-layout-fields">
                      <p className="editor-eyebrow">Event information</p>
                      <DraftField
                        path={fieldPath(active._key, "eventDate")}
                        label="Event date"
                        max={100}
                        hint="Use an approved date, or “Date to be announced”."
                      />
                      <DraftField
                        path={fieldPath(active._key, "eventLocation")}
                        label="Location"
                        max={100}
                        hint="Use a confirmed venue, or “Venue to be announced”."
                      />
                      <DraftField
                        path={fieldPath(active._key, "eventStatus")}
                        label="Announcement label (optional)"
                        required={false}
                        max={100}
                        hint="For example: Registration open"
                      />
                    </div>
                  )}
                  <SlideMediaFields slide={active} />
                  <DraftField
                    path={fieldPath(active._key, "label")}
                    label="Slide label"
                    max={60}
                    hint="Used in the carousel navigation and editor."
                  />
                  <DraftField
                    path={fieldPath(active._key, "title")}
                    label="Headline"
                    max={100}
                    hint="Keep it clear and short. The website displays this in uppercase."
                  />
                  <DraftField
                    path={fieldPath(active._key, "description")}
                    label="Supporting text"
                    multiline
                    max={350}
                  />
                  <div className="editor-field-row">
                    <DraftField
                      path={fieldPath(active._key, "action")}
                      label="Button label"
                      max={60}
                    />
                    <DraftField
                      path={fieldPath(active._key, "href")}
                      label="Destination"
                      kind="link"
                      hint="Use /summit, #pillars or an HTTPS URL."
                    />
                  </div>
                  <DraftField
                    path={fieldPath(active._key, "eyebrow")}
                    label="Short introduction (optional)"
                    required={false}
                    max={100}
                    hint="Shown above the headline; announcement slides also have their own event label."
                  />
                </Suspense>
              </>
            ) : (
              <p>No hero slides yet. Add a highlight to begin.</p>
            )
          ) : (
            <>
              <div className="editor-panel-heading">
                <div>
                  <p className="editor-eyebrow">Fallback for older slides</p>
                  <h2>Legacy defaults</h2>
                </div>
              </div>
              <p className="editor-help">
                Use a short, muted preview and a separate full film. Host the
                full film on a streaming service or media CDN.
              </p>
              <Suspense fallback={<p>Loading media settings…</p>}>
                <DraftField
                  path="heroMedia.previewSrc"
                  label="Preview video"
                  required={false}
                  kind="media"
                  hint="A direct MP4/WebM URL, or /videos/din-preview.mp4."
                />
                <DraftField
                  path="heroMedia.fullSrc"
                  label="Full film · direct URL"
                  required={false}
                  kind="https"
                  hint="Optional. A direct URL takes priority over an embed."
                />
                <DraftField
                  path="heroMedia.fullEmbedSrc"
                  label="Full film · embed URL"
                  required={false}
                  kind="embed"
                  hint="Drive /preview, YouTube /embed or Vimeo player URL."
                />
                <PosterField />
              </Suspense>
            </>
          )}
          <p className="editor-draft-notice">
            Edits autosave as drafts. Use Review & publish when you are ready to
            go live.
          </p>
        </section>
        <aside className="editor-preview">
          <div className="editor-panel-heading">
            <h2>Draft preview</h2>
            <span>Live · selected slide</span>
          </div>
          <Suspense
            fallback={
              <div className="editor-preview-loading">Loading preview…</div>
            }
          >
            <HeroDraftPreview selectedKey={active?._key} />
          </Suspense>
          <p>
            Shows your edits using the public carousel. The public site
            continues to show its existing content until publication.
          </p>
        </aside>
      </div>
    </>
  );
}
