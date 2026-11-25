type Obj = Record<string, unknown>;
export function validateHomepage(home: Obj): string[] {
  const errors: string[] = [];
  const object = (v: unknown): Obj =>
    v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {};
  function text(value: unknown, path: string, max = 300) {
    if (typeof value !== "string" || !value.trim() || value.length > max)
      errors.push(`${path}: add text (up to ${max} characters).`);
  }
  function fields(obj: Obj, names: string[], prefix: string, max = 300) {
    names.forEach((name) => text(obj[name], `${prefix} · ${name}`, max));
  }
  function link(value: unknown, path: string) {
    if (
      typeof value !== "string" ||
      !/^(\/(?!\/)[^\s]*|#[\w-]+|https:\/\/[^\s]+)$/.test(value)
    )
      errors.push(`${path}: use a local path, section anchor or HTTPS URL.`);
  }
  function array(value: unknown, min: number, max: number, path: string) {
    if (!Array.isArray(value) || value.length < min || value.length > max) {
      errors.push(`${path}: requires ${min}–${max} items.`);
      return [];
    }
    return value.map(object);
  }
  const slides = array(home.heroSlides, 1, 6, "Hero slides");
  const keys = new Set();
  slides.forEach((s, i) => {
    const p = `Slide ${i + 1}`;
    if (
      s.layout &&
      !["signature", "editorial", "announcement"].includes(String(s.layout))
    )
      errors.push(`${p}: choose a supported layout.`);
    if (s.layout === "announcement") {
      text(s.eventDate, `${p} · event date`, 100);
      text(s.eventLocation, `${p} · location`, 100);
    }
    fields(s, ["label", "title", "action"], p);
    text(s.description, `${p} · description`, 800);
    link(s.href, `${p} · destination`);
    if (!["film", "summit", "knowledge"].includes(String(s.theme)))
      errors.push(`${p}: select a visual treatment.`);
    if (typeof s._key !== "string" || !s._key || keys.has(s._key))
      errors.push(`${p}: invalid or duplicate identifier.`);
    keys.add(s._key);
  });
  slides.forEach((slide, index) => {
    if (!slide.mediaType) return;
    const prefix = `Slide ${index + 1}`;
    if (!["image", "video", "color"].includes(String(slide.mediaType)))
      errors.push(`${prefix}: choose image, video or a colour background.`);
    if (
      slide.mediaType === "color" &&
      slide.backgroundStyle &&
      !["forest", "sage", "ivory", "teal"].includes(
        String(slide.backgroundStyle),
      )
    )
      errors.push(`${prefix}: choose a supported colour look.`);
    const image = object(object(slide.image).asset);
    if (
      slide.mediaType !== "color" &&
      (typeof image._ref !== "string" ||
        !/^image-[a-zA-Z0-9]+-\d+x\d+-(jpg|png|webp|gif|avif)$/.test(
          image._ref,
        ))
    )
      errors.push(`${prefix}: upload a slide image or video poster.`);
    if (slide.mediaType !== "color" && slide.mobileImage) {
      const ref = object(object(slide.mobileImage).asset)._ref;
      if (
        typeof ref !== "string" ||
        !/^image-[a-zA-Z0-9]+-\d+x\d+-(jpg|png|webp|gif|avif)$/.test(ref)
      )
        errors.push(`${prefix}: choose a valid phone image.`);
    }
    const clip = object(object(slide.previewVideo).asset)._ref;
    if (
      slide.mediaType === "video" &&
      clip &&
      (typeof clip !== "string" || !/^file-[a-zA-Z0-9]+-(mp4|webm)$/.test(clip))
    )
      errors.push(`${prefix}: select a valid MP4/WebM preview.`);
    if (slide.mediaType === "video" && !clip && !slide.previewSrc)
      errors.push(
        `${prefix}: upload a short preview or add a hosted preview URL.`,
      );
    validateVideo(
      {
        ...slide,
        previewSrc: slide.mediaType === "video" ? slide.previewSrc : undefined,
      },
      prefix,
    );
  });
  function validateVideo(media: Obj, prefix: string) {
    for (const name of ["previewSrc", "fullSrc", "fullEmbedSrc"]) {
      const value = media[name];
      if (!value) continue;
      try {
        if (
          name === "previewSrc" &&
          typeof value === "string" &&
          /^\/(?!\/)/.test(value)
        )
          continue;
        const url = new URL(String(value));
        if (url.protocol !== "https:") throw Error();
        if (
          name === "fullEmbedSrc" &&
          ![
            "drive.google.com",
            "www.youtube.com",
            "www.youtube-nocookie.com",
            "player.vimeo.com",
          ].includes(url.hostname)
        )
          throw Error();
      } catch {
        errors.push(`${prefix} · ${name}: enter a supported HTTPS URL.`);
      }
    }
  }
  validateVideo(object(home.heroMedia), "Video");
  const summit = object(home.summit);
  fields(summit, ["eyebrow", "theme", "heading", "note", "status"], "Summit");
  fields(summit, ["introduction", "description"], "Summit", 800);
  array(summit.priorities, 1, 5, "Summit priorities").forEach((p, i) => {
    text(p.title, `Priority ${i + 1} · title`);
    text(p.description, `Priority ${i + 1} · description`, 800);
  });
  const partners = object(home.partners);
  fields(partners, ["eyebrow", "heading", "note"], "Partners");
  text(partners.description, "Partners · description", 800);
  array(partners.partners, 1, 12, "Partners").forEach((p, i) => {
    fields(p, ["name", "descriptor"], `Partner ${i + 1}`);
    if (
      !["landmark", "bridge", "network", "leaf", "sun"].includes(
        String(p.symbol),
      )
    )
      errors.push(`Partner ${i + 1}: select a symbol.`);
  });
  const invitation = object(home.invitation);
  fields(invitation, ["eyebrow", "heading"], "Invitation");
  text(invitation.description, "Invitation · description", 800);
  for (const name of ["primary", "secondary"]) {
    const button = object(invitation[name]);
    text(button.label, `Invitation · ${name} label`);
    link(button.href, `Invitation · ${name} link`);
  }
  return errors;
}
