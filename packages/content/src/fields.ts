import { HOME_LIMITS, type CollectionKey, type SingletonKey } from "./model.ts";
import { videoEmbed } from "./derive.ts";

/**
 * What the admin editors show. One definition drives the form, the validation
 * and the preview path, so every editor behaves the same way.
 */
export type Field =
  | { key: string; label: string; kind: "text" | "textarea" | "date" | "url" | "number"; help?: string; required?: boolean; max?: number }
  | { key: string; label: string; kind: "bool"; help?: string }
  | { key: string; label: string; kind: "image"; help?: string; required?: boolean }
  | { key: string; label: string; kind: "file"; help?: string }
  | { key: string; label: string; kind: "link"; help?: string }
  | { key: string; label: string; kind: "pair"; help?: string; a: string; b: string }
  | { key: string; label: string; kind: "select"; help?: string; options: { value: string; label: string }[] }
  | { key: string; label: string; kind: "ref"; help?: string; to: CollectionKey; multiple?: boolean }
  | { key: string; label: string; kind: "strings"; help?: string; item: string }
  | { key: string; label: string; kind: "list"; help?: string; item: string; of: Field[]; max?: number }
  | { key: string; label: string; kind: "note"; help: string; href?: string; linkLabel?: string }
  | { key: string; label: string; kind: "email"; help?: string; required?: boolean };

export type Group = { title: string; fields: Field[] };

export type EditorDef = {
  kind: SingletonKey | CollectionKey;
  /** Name in the admin. */
  title: string;
  /** For collections: what one item is called. */
  itemName?: string;
  /** Public path that previews this document. `{slug}` is replaced. */
  preview: string;
  groups: Group[];
  /** Changes need a second person to approve, even from a Publisher. */
  sensitive?: boolean;
  /** Which field names a collection item in lists. */
  titleField?: string;
};

const SECTOR_OPTS = [
  { value: "energy", label: "Energy" },
  { value: "transport", label: "Transport" },
  { value: "urban-development", label: "Urban development" },
  { value: "agriculture", label: "Agriculture" },
];

export const EDITORS: Record<SingletonKey | CollectionKey, EditorDef> = {
  emails: {
    kind: "emails",
    title: "Emails to participants",
    preview: "",
    sensitive: true,
    groups: [
      { title: "How these work", fields: [
        { key: "_placeholders", label: "Placeholders", kind: "note", help: "Words in curly brackets are filled in for each person: {name}, {fullName}, {summit}, {date}, {time}, {venue}, {reference}, {link}, {deadline}, {arrival}, {contact}. Keep {link} in emails that need it." },
        { key: "copyTo", label: "Send a copy of every email to", kind: "text", help: "The DIN team's inbox. Leave empty to send no copies." },
      ] },
      ...([
        ["received", "Request received"],
        ["invited", "Invitation (with the link to confirm)"],
        ["waitlist", "Waiting list"],
        ["declined", "Declined"],
        ["confirmed", "Place confirmed (entry pass attached)"],
        ["reminder7", "Reminder, one week before"],
        ["reminder1", "Reminder, the day before"],
        ["released", "Invitation lapsed"],
        ["cancelled", "Place cancelled"],
      ] as const).map(([k, title]) => ({ title, fields: [
        { key: k, label: "Email", kind: "email" as const, required: true },
      ] })),
    ],
  },
  home: {
    kind: "home",
    title: "Homepage",
    preview: "/",
    sensitive: true,
    groups: [
      {
        title: "Hero",
        fields: [
          { key: "_eyebrow", label: "Line above the headline", kind: "note", help: "Filled in from the latest summit (or the next one, once it is announced). Change it on the summit's page.", href: "/content/summits", linkLabel: "Open Summits" },
          { key: "heroHeadline", label: "Headline", kind: "text", required: true, max: 70 },
          { key: "heroLead", label: "Introduction", kind: "textarea", required: true, max: 260 },
          { key: "heroImage", label: "Background photo", kind: "image", required: true },
          { key: "heroPrimary", label: "Main button", kind: "link" },
          { key: "heroSecondary", label: "Second button", kind: "link" },
          { key: "_nextSummit", label: "When a summit is announced", kind: "note", help: "This first slide switches to the next summit's date, venue and buttons by itself, and back again after the summit." },
        ],
      },
      {
        title: "More hero slides",
        fields: [
          {
            key: "slides",
            label: "Extra slides",
            kind: "list",
            item: "slide",
            max: HOME_LIMITS.slides,
            help: `Up to ${HOME_LIMITS.slides} more slides after the main one, five in all. Visitors move between them with the arrows; slides never change on their own. Use the dates to show a slide only for a while.`,
            of: [
              { key: "headline", label: "Headline", kind: "text", required: true, max: 70 },
              { key: "lead", label: "Introduction", kind: "textarea", max: 200 },
              { key: "image", label: "Background photo", kind: "image", required: true },
              { key: "button", label: "Button", kind: "link" },
              { key: "showFrom", label: "Show from", kind: "date", help: "Empty: straight away." },
              { key: "showUntil", label: "Show until", kind: "date", help: "Empty: until you remove it." },
            ],
          },
        ],
      },
      {
        title: "Highlights strip (below the convening badge)",
        fields: [
          { key: "highlightsShow", label: "Show the highlights strip", kind: "bool" },
          {
            key: "highlights",
            label: "Highlights",
            kind: "list",
            item: "highlight",
            max: HOME_LIMITS.highlights,
            help: `Up to ${HOME_LIMITS.highlights} short items, for example a new report, a call for projects or a date to remember.`,
            of: [
              { key: "title", label: "Title", kind: "text", required: true, max: 40 },
              { key: "text", label: "Text", kind: "textarea", max: 140 },
              { key: "link", label: "Link", kind: "link" },
            ],
          },
          { key: "highlightsFrom", label: "Show from", kind: "date", help: "Empty: straight away." },
          { key: "highlightsUntil", label: "Show until", kind: "date", help: "Empty: until you switch it off." },
        ],
      },
      {
        title: "What the platform has delivered",
        fields: [
          { key: "outcomesEyebrow", label: "Small heading", kind: "text" },
          { key: "outcomesHeading", label: "Heading", kind: "text" },
          { key: "_figures", label: "The four figures", kind: "note", help: "Figures come from each summit's “Key figures”, wherever “Show on the homepage” is ticked.", href: "/content/summits", linkLabel: "Open Summits" },
        ],
      },
      {
        title: "From the Convener",
        fields: [
          { key: "convenerPerson", label: "Person", kind: "ref", to: "people", help: "Name, title and portrait come from People. Upload the official portrait on that person in People; until then the homepage shows a grey box saying it is to be supplied." },
          { key: "convenerQuote", label: "Quote", kind: "textarea", max: 320, help: "Use the approved wording only, without the square brackets. The text in brackets is a placeholder and shows on the website until it is replaced." },
          { key: "convenerLink", label: "Link under the quote", kind: "link" },
          { key: "secondPerson", label: "Second voice", kind: "ref", to: "people", help: "Pick the person in People, and add their name, title and photo there. “Placeholder Name” is a stand-in to replace." },
          { key: "secondQuote", label: "Second voice: quote", kind: "textarea", max: 200, help: "One approved sentence. Leave it empty to hide the second voice." },
        ],
      },
      {
        title: "Video (after the Convener's quote)",
        fields: [
          { key: "videoShow", label: "Show the video", kind: "bool" },
          { key: "videoEyebrow", label: "Small heading", kind: "text", max: 40 },
          { key: "videoHeading", label: "Heading", kind: "text", max: 80 },
          { key: "videoBody", label: "Text", kind: "textarea", max: 240 },
          { key: "videoUrl", label: "Video address", kind: "url", help: "A YouTube, Vimeo or Google Drive link. A Drive file must be shared with anyone who has the link. The video only loads when a visitor presses play." },
          { key: "videoPoster", label: "Cover photo", kind: "image", help: "Shown until someone presses play." },
          { key: "videoFrom", label: "Show from", kind: "date", help: "Empty: straight away." },
          { key: "videoUntil", label: "Show until", kind: "date", help: "Empty: until you switch it off." },
        ],
      },
      {
        title: "Why the summit exists",
        fields: [
          { key: "speedsEyebrow", label: "Small heading", kind: "text" },
          { key: "speedsHeading", label: "Heading", kind: "text" },
          { key: "speedsBody", label: "Text", kind: "textarea" },
          { key: "speedOne", label: "Speed one", kind: "pair", a: "Title", b: "Text" },
          { key: "speedTwo", label: "Speed two", kind: "pair", a: "Title", b: "Text" },
        ],
      },
      {
        title: "Section headings",
        fields: [
          { key: "pillarsHeading", label: "Our pillars: heading", kind: "text" },
          { key: "pillarsBody", label: "Our pillars: text", kind: "textarea", help: "Each pillar's name, promise and “So far” line are edited in Our pillars." },
          { key: "sectorsHeading", label: "Sectors: heading", kind: "text" },
          { key: "sectorsBody", label: "Sectors: text", kind: "textarea" },
          { key: "summitsHeading", label: "Summits: heading", kind: "text" },
        ],
      },
      {
        title: "Photo strip",
        fields: [
          { key: "galleryShow", label: "Show the photo strip", kind: "bool" },
          { key: "galleryHeading", label: "Heading", kind: "text" },
          { key: "galleryAlbum", label: "Album", kind: "ref", to: "albums", help: "Empty: the newest photos from all albums." },
          { key: "galleryCount", label: "Number of photos", kind: "number", help: `Between ${HOME_LIMITS.gallery.min} and ${HOME_LIMITS.gallery.max}.` },
        ],
      },
      {
        title: "Resources band",
        fields: [
          { key: "resourcesShow", label: "Show the resources band", kind: "bool", help: "The featured resource, with the latest ones beside it. Choose the featured one in Resources." },
          { key: "resourcesCount", label: "Number of latest resources beside it", kind: "number", help: `Between ${HOME_LIMITS.resources.min} and ${HOME_LIMITS.resources.max}.` },
        ],
      },
      {
        title: "Closing invitation",
        fields: [
          { key: "ctaHeading", label: "Heading", kind: "text" },
          { key: "ctaClosed", label: "Text while requests are closed", kind: "textarea" },
          { key: "ctaOpen", label: "Text while requests are open", kind: "textarea" },
        ],
      },
    ],
  },
  about: {
    kind: "about",
    title: "About",
    preview: "/about",
    groups: [
      { title: "Introduction", fields: [
        { key: "eyebrow", label: "Small heading", kind: "text" },
        { key: "heading", label: "Heading", kind: "text", required: true },
        { key: "lead", label: "Introduction", kind: "textarea", required: true },
        { key: "vision", label: "Vision", kind: "textarea" },
        { key: "mission", label: "Mission", kind: "textarea" },
      ] },
      { title: "Who convenes it", fields: [
        { key: "conveneHeading", label: "Heading", kind: "text" },
        { key: "conveneBody", label: "Text", kind: "textarea" },
        { key: "_roles", label: "Convening and technical partners", kind: "note", help: "The organisations and their one-line roles come from Partners.", href: "/content/partners", linkLabel: "Open Partners" },
      ] },
      { title: "How it works", fields: [
        { key: "cycleHeading", label: "Heading", kind: "text" },
        { key: "cycle", label: "Steps", kind: "list", item: "step", of: [
          { key: "a", label: "Step", kind: "text" },
          { key: "b", label: "What happens", kind: "textarea" },
        ] },
        { key: "_story", label: "The story so far", kind: "note", help: "Listed automatically from Summits." },
      ] },
    ],
  },
  pillars: {
    kind: "pillars",
    title: "Our pillars",
    itemName: "pillar",
    preview: "/pillars/{slug}",
    titleField: "title",
    groups: [
      { title: "On the homepage and in the menu", fields: [
          { key: "_readiness", label: "Project origination and the readiness check", kind: "note", help: "The Project origination page also shows the readiness check band and the steps a project takes through DIN. Edit that wording, and the questions, in the readiness check.", href: "/content/readiness", linkLabel: "Open the readiness check" },
        { key: "title", label: "Pillar name", kind: "text", required: true },
        { key: "promise", label: "Promise (one sentence)", kind: "text", required: true, max: 90 },
        { key: "proof", label: "“So far” line on the homepage card", kind: "text", max: 110 },
      ] },
      { title: "Pillar page", fields: [
        { key: "intro", label: "Introduction", kind: "textarea" },
        { key: "who", label: "Who it is for", kind: "text" },
        { key: "image", label: "Photo", kind: "image" },
        { key: "figures", label: "Why it matters: figures", kind: "list", item: "figure", of: [
          { key: "a", label: "Figure", kind: "text" },
          { key: "b", label: "What it means", kind: "textarea" },
        ] },
        { key: "does", label: "What DIN does", kind: "list", item: "item", of: [
          { key: "a", label: "Title", kind: "text" },
          { key: "b", label: "Text", kind: "textarea" },
        ] },
        { key: "objectives", label: "Strategic objectives served", kind: "list", item: "objective", of: [
          { key: "a", label: "Number", kind: "text" },
          { key: "b", label: "Objective", kind: "text" },
        ] },
        { key: "cta", label: "Button at the end", kind: "link" },
        { key: "_outs", label: "From the summits so far", kind: "note", help: "Filled in automatically from summit outcomes tagged with this pillar.", href: "/content/summits", linkLabel: "Open Summits" },
      ] },
    ],
  },
  sectors: {
    kind: "sectors",
    title: "Sectors",
    itemName: "sector",
    preview: "/sectors/{slug}",
    titleField: "name",
    groups: [
      { title: "Sector", fields: [
        { key: "name", label: "Name", kind: "text", required: true, help: "Shown in the Sectors menu, on the homepage card and at the top of the sector page." },
        { key: "teaser", label: "Homepage card text", kind: "textarea", max: 160 },
        { key: "headline", label: "Headline", kind: "text", help: "The big line on the sector page. It also appears under the name in the Sectors menu, so keep it short." },
        { key: "intro", label: "Introduction", kind: "textarea" },
        { key: "stats", label: "The picture today", kind: "list", item: "figure", of: [
          { key: "n", label: "Figure", kind: "text" },
          { key: "t", label: "What it means", kind: "text" },
        ] },
        { key: "barriers", label: "What is holding investment back", kind: "list", item: "barrier", of: [
          { key: "h", label: "Title", kind: "text" },
          { key: "t", label: "Text", kind: "textarea" },
        ] },
        { key: "opportunities", label: "Where the opportunity is", kind: "list", item: "opportunity", of: [
          { key: "h", label: "Title", kind: "text" },
          { key: "t", label: "Text", kind: "textarea" },
        ] },
      ] },
    ],
  },
  summits: {
    kind: "summits",
    title: "Summits",
    itemName: "summit",
    preview: "/summits/{slug}",
    titleField: "title",
    groups: [
      { title: "The basics", fields: [
        { key: "title", label: "Name", kind: "text", required: true, help: "For example: DIN Summit 3.0" },
        { key: "edition", label: "Edition number", kind: "text", help: "For example: 3.0" },
        { key: "ordinal", label: "Edition label", kind: "text", help: "For example: Third edition" },
        { key: "theme", label: "Theme", kind: "text", required: true },
        { key: "subtitle", label: "Theme, second line", kind: "text" },
        { key: "date", label: "Date", kind: "date", required: true, help: "Once the date is set and it is in the future, the homepage switches to announce this summit." },
        { key: "venue", label: "Venue (short)", kind: "text", required: true, help: "For example: UN House, Abuja" },
        { key: "venueLong", label: "Venue (full)", kind: "text" },
        { key: "format", label: "Format", kind: "text" },
        { key: "participants", label: "Participants", kind: "text" },
        { key: "image", label: "Main photo", kind: "image", help: "Used on the homepage, the Summits page and the top of this summit's page. Give every edition a photo so the cards match." },
      ] },
      { title: "Requests to participate", fields: [
        { key: "requestsOpen", label: "Requests are open", kind: "bool", help: "Turns on the request form, the gold bar at the top of every page and the “Request to participate” buttons." },
        { key: "registrationMode", label: "How people join", kind: "select", options: [
          { value: "request", label: "Request: the team reviews every request (closed-door editions)" },
          { value: "register", label: "Register: places are confirmed straight away until full" },
        ] },
        { key: "capacity", label: "Number of places", kind: "number", help: "Leave empty for no limit. When places run out, people go on the waiting list." },
        { key: "requestsOpenFrom", label: "Requests open on", kind: "date", help: "Leave empty to open as soon as the switch is on." },
        { key: "requestsClose", label: "Requests close on", kind: "date", help: "Requests close automatically after this date." },
        { key: "confirmDays", label: "Days to confirm an invitation", kind: "number", help: "Invited people who don't confirm in time lose their place to the waiting list. Usually 7." },
        { key: "focus", label: "Focus (one line, shown on the homepage)", kind: "text" },
      ] },
      { title: "Extra questions on the form", fields: [
        { key: "askDietary", label: "Dietary needs", kind: "bool" },
        { key: "askAccessibility", label: "Accessibility needs", kind: "bool" },
        { key: "askProject", label: "“Are you bringing a project?”", kind: "bool", help: "Links to the Project Readiness Check." },
        { key: "askHeardFrom", label: "“How did you hear about the summit?”", kind: "bool" },
        { key: "askSecurity", label: "Venue security details", kind: "bool", help: "Asks for name as on ID, ID type and number when people confirm. Deleted with the rest of their details after the summit." },
      ] },
      { title: "On the day", fields: [
        { key: "startTime", label: "Start time", kind: "text", help: "For example: Doors open 8:30, programme starts 9:30" },
        { key: "arrivalNote", label: "Arrival notes", kind: "textarea", max: 500, help: "Goes into the entry pass and reminder emails. For example: Bring the ID you registered with. Parking is limited." },
      ] },
      { title: "Summary", fields: [
        { key: "headline", label: "Overview heading", kind: "text" },
        { key: "summary", label: "Overview", kind: "textarea" },
        { key: "summaryNote", label: "More detail", kind: "textarea" },
      ] },
      { title: "Key figures and outcomes", fields: [
        { key: "figures", label: "Key figures", kind: "list", item: "figure", of: [
          { key: "value", label: "Figure", kind: "text" },
          { key: "label", label: "What it counts", kind: "text" },
          { key: "homepage", label: "Show on the homepage", kind: "bool" },
        ] },
        { key: "outcomes", label: "Outcomes and commitments", kind: "list", item: "outcome", help: "Tag an outcome with a pillar and it also appears on that pillar's page.", of: [
          { key: "figure", label: "Figure (optional)", kind: "text" },
          { key: "text", label: "Commitment, and who made it", kind: "textarea" },
          { key: "pillar", label: "Also show on pillar", kind: "ref", to: "pillars" },
          { key: "label", label: "Label (optional)", kind: "text", help: "Leave empty to show the summit name and year." },
        ] },
      ] },
      { title: "Speakers", fields: [
        { key: "speakers", label: "Speakers", kind: "ref", to: "people", multiple: true, help: "Pick from People. Add a new person there first." },
        { key: "_more", label: "Photos, downloads and partners", kind: "note", help: "Photos come from Gallery albums for this summit, downloads from Resources, partners from Partners." },
      ] },
    ],
  },
  resources: {
    kind: "resources",
    title: "Resources",
    itemName: "resource",
    preview: "/resources/{slug}",
    titleField: "title",
    groups: [
      { title: "Resource", fields: [
        { key: "kind", label: "Type", kind: "select", options: [
          { value: "report", label: "Report" }, { value: "communique", label: "Communiqué" }, { value: "speech", label: "Speech" },
          { value: "video", label: "Video" }, { value: "news", label: "In the news" },
        ] },
        { key: "title", label: "Title", kind: "text", required: true },
        { key: "date", label: "Published (YYYY-MM)", kind: "text" },
        { key: "publisher", label: "Publisher", kind: "text" },
        { key: "meta", label: "Line under the title", kind: "text" },
        { key: "summary", label: "Summary", kind: "textarea" },
        { key: "fileUrl", label: "File (PDF)", kind: "file" },
        { key: "url", label: "Or a link", kind: "url", help: "For press coverage and films hosted elsewhere." },
        { key: "pages", label: "Pages", kind: "text" },
        { key: "summit", label: "Edition", kind: "ref", to: "summits" },
        { key: "sectors", label: "Sectors", kind: "strings", item: "sector", help: "energy, transport, urban-development or agriculture" },
        { key: "featured", label: "Feature on Resources and the homepage", kind: "bool" },
        { key: "cover", label: "Cover image", kind: "image" },
      ] },
      { title: "Detail page (reports)", fields: [
        { key: "body", label: "Paragraphs", kind: "strings", item: "paragraph" },
        { key: "highlights", label: "Decisions at a glance", kind: "strings", item: "decision" },
        { key: "targets", label: "Targets", kind: "list", item: "target", of: [
          { key: "n", label: "Figure", kind: "text" }, { key: "t", label: "Target", kind: "text" },
        ] },
        { key: "contents", label: "What's inside", kind: "strings", item: "chapter" },
        { key: "citation", label: "How to cite", kind: "textarea" },
      ] },
    ],
  },
  albums: {
    kind: "albums",
    title: "Gallery",
    itemName: "album",
    preview: "/gallery",
    titleField: "title",
    groups: [
      { title: "Album", fields: [
        { key: "title", label: "Album name", kind: "text", required: true },
        { key: "summit", label: "Edition", kind: "ref", to: "summits" },
        { key: "credit", label: "Photo credit (optional)", kind: "text", help: "Shown on the gallery under the album. Leave it empty to show none." },
        { key: "photos", label: "Photos", kind: "list", item: "photo", help: "Every photo needs a short description before the album can go live.", of: [
          { key: "src", label: "Photo", kind: "image" },
          { key: "alt", label: "Description (for screen readers)", kind: "text" },
          { key: "caption", label: "Caption (optional)", kind: "text" },
          { key: "tag", label: "Session", kind: "select", options: ["Arrivals", "Opening", "Plenary", "Panels", "Networking", "Group photos"].map((v) => ({ value: v, label: v })) },
        ] },
      ] },
    ],
  },
  partners: {
    kind: "partners",
    title: "Partners",
    itemName: "partner",
    preview: "/partners",
    titleField: "name",
    groups: [
      { title: "Partner", fields: [
        { key: "name", label: "Name", kind: "text", required: true, help: "Shown with the logo on the Partners page. For the convening authority it is also written beside the seal on the homepage." },
        { key: "role", label: "Role", kind: "select", options: [
          { value: "convening", label: "Convening authority" }, { value: "co-convener", label: "Co-convener" },
          { value: "lead-technical", label: "Lead technical partner" }, { value: "engagement-technical", label: "Engagement technical partner" },
          { value: "strategic", label: "Strategic partner" }, { value: "sponsor", label: "Sponsor or exhibitor" },
        ] },
        { key: "logo", label: "Logo", kind: "image" },
        { key: "logoOnDark", label: "Logo for dark backgrounds (optional)", kind: "image" },
        { key: "about", label: "One line on their role", kind: "text", help: "Shown on About and Partners." },
        { key: "url", label: "Website", kind: "url" },
        { key: "summits", label: "Editions", kind: "ref", to: "summits", multiple: true },
      ] },
    ],
  },
  people: {
    kind: "people",
    title: "People",
    itemName: "person",
    preview: "/",
    titleField: "name",
    groups: [
      { title: "Person", fields: [
        { key: "name", label: "Name as it should appear", kind: "text", required: true },
        { key: "title", label: "Title", kind: "text", help: "Change it here and it changes everywhere this person appears." },
        { key: "organisation", label: "Organisation", kind: "text" },
        { key: "photo", label: "Official photo", kind: "image" },
      ] },
    ],
  },
  settings: {
    kind: "settings",
    title: "Contact and footer",
    preview: "/contact",
    sensitive: true,
    groups: [
      { title: "Contact details", fields: [
        { key: "email", label: "Email", kind: "text", required: true },
        { key: "phone", label: "Phone", kind: "text" },
        { key: "address", label: "Secretariat address", kind: "text", help: "Shown in the footer and on Contact. It reads “Abuja, Nigeria” until the full address is confirmed." },
        { key: "socialHandle", label: "Social handle", kind: "text" },
        { key: "socialNote", label: "Social platforms", kind: "text" },
        { key: "socialLinks", label: "Social links", kind: "list", item: "link", of: [
          { key: "label", label: "Platform", kind: "text" }, { key: "href", label: "Address", kind: "url" },
        ] },
      ] },
      { title: "Footer", fields: [
        { key: "conveningLine", label: "Convening sentence", kind: "textarea", help: "Deliberately separate wording from the homepage badge. Changes need a second person's approval." },
        { key: "footerBlurb", label: "About the summit", kind: "textarea" },
        { key: "siteDescription", label: "Description for search and link previews", kind: "textarea", max: 200 },
      ] },
    ],
  },
  readiness: {
    kind: "readiness",
    title: "Project origination › Readiness check",
    preview: "/pillars/project-origination/readiness-check",
    sensitive: true,
    groups: [
      { title: "Introduction", fields: [
        { key: "heading", label: "Heading", kind: "text" },
        { key: "lead", label: "Introduction", kind: "textarea" },
        { key: "disclaimer", label: "Note under the result", kind: "textarea" },
      ] },
      { title: "On the Project origination page", fields: [
        { key: "_where", label: "Where this shows", kind: "note", help: "The check lives under the Project origination pillar. This band and the steps appear on that pillar's page.", href: "/content/pillars/project-origination", linkLabel: "Open the pillar page" },
        { key: "teaserHeading", label: "Band heading", kind: "text", max: 70 },
        { key: "teaser", label: "Band text", kind: "textarea", max: 320 },
        { key: "pathHeading", label: "Steps heading", kind: "text", max: 70 },
        { key: "path", label: "Steps", kind: "list", item: "step", max: 5, of: [
          { key: "a", label: "Step", kind: "text", required: true, max: 40 },
          { key: "b", label: "What happens", kind: "textarea", max: 200 },
        ] },
      ] },
      { title: "Questions", fields: [
        { key: "_v", label: "Versions", kind: "note", help: "Publishing changed questions starts a new version. Results already shared keep the score they were given." },
        { key: "questions", label: "Questions", kind: "list", item: "question", of: [
          { key: "sec", label: "Section key", kind: "select", options: [
            { value: "definition", label: "definition" }, { value: "delivery", label: "delivery" }, { value: "climate", label: "climate" }, { value: "finance", label: "finance" },
          ] },
          { key: "secTitle", label: "Section name", kind: "text" },
          { key: "text", label: "Question", kind: "textarea" },
          { key: "guide", label: "Advice if the answer is Partly or No", kind: "textarea" },
        ] },
      ] },
    ],
  },
  request: {
    kind: "request",
    title: "Request form",
    preview: "/request",
    groups: [
      { title: "Request to participate", fields: [
        { key: "_status", label: "Open or closed", kind: "note", help: "Requests open and close on the summit's page.", href: "/content/summits", linkLabel: "Open Summits" },
        { key: "heading", label: "Heading", kind: "text" },
        { key: "lead", label: "Introduction", kind: "textarea" },
        { key: "orgTypes", label: "Types of organisation", kind: "strings", item: "type" },
        { key: "nextSteps", label: "What happens next", kind: "strings", item: "step" },
        { key: "partnerNote", label: "Note for partners and exhibitors", kind: "text" },
      ] },
    ],
  },
  contact: {
    kind: "contact",
    title: "Contact page",
    preview: "/contact",
    groups: [
      { title: "Contact page", fields: [
        { key: "heading", label: "Heading", kind: "text" },
        { key: "lead", label: "Introduction", kind: "textarea" },
        { key: "topics", label: "Message topics", kind: "strings", item: "topic" },
        { key: "_details", label: "Email, phone and address", kind: "note", help: "Entered once in Contact and footer.", href: "/content/settings", linkLabel: "Open Contact and footer" },
      ] },
    ],
  },
  privacy: {
    kind: "privacy",
    title: "Privacy notice",
    preview: "/privacy",
    sensitive: true,
    groups: [
      { title: "Privacy notice", fields: [
        { key: "updated", label: "Last updated", kind: "text", help: "Change this date whenever the notice changes." },
        { key: "draftNote", label: "Draft note (optional)", kind: "textarea", help: "Shown at the top of the notice as a warning. Leave it empty once the notice is approved." },
        { key: "sections", label: "Sections", kind: "list", item: "section", of: [
          { key: "a", label: "Heading", kind: "text" }, { key: "b", label: "Text", kind: "textarea" },
        ] },
      ] },
    ],
  },
};

export const SECTOR_OPTIONS = SECTOR_OPTS;

/** Problems that stop a document being published. */
const NEEDS_LINK = ["invited", "confirmed", "reminder7", "reminder1"];

export function validateDoc(def: EditorDef, data: Record<string, unknown>): string[] {
  const problems: string[] = [];
  const walk = (fields: Field[], obj: Record<string, unknown>, where: string) => {
    for (const f of fields) {
      const v = obj?.[f.key];
      if (f.kind === "email") {
        const e = (v ?? {}) as { subject?: string; body?: string };
        if (!String(e.subject ?? "").trim() || !String(e.body ?? "").trim()) problems.push(`${where}${f.label}: the subject and the message both need text.`);
        else if (NEEDS_LINK.includes(f.key) && !String(e.body).includes("{link}")) problems.push(`${where}${f.label}: keep {link} in the message, or people can't confirm or see their pass.`);
        continue;
      }
      if (f.kind === "number" && String(v ?? "").trim() && !/^\d+$/.test(String(v).trim())) problems.push(`${where}${f.label} must be a whole number.`);
      if ("required" in f && f.required) {
        const empty = f.kind === "image" ? !(v as { src?: string })?.src : !String(v ?? "").trim();
        if (empty) problems.push(`${where}${f.label} is empty.`);
      }
      if ("max" in f && f.max && typeof v === "string" && v.length > f.max)
        problems.push(`${where}${f.label} is ${v.length} characters; keep it under ${f.max}.`);
      if (f.kind === "list" && Array.isArray(v)) {
        if (f.max && v.length > f.max) problems.push(`${where}${f.label}: ${v.length} ${f.item}s; the most is ${f.max}.`);
        v.forEach((item, i) => {
          const it = item as Record<string, unknown>;
          if (it.showFrom && it.showUntil && String(it.showFrom) > String(it.showUntil))
            problems.push(`${where}${f.label}, ${f.item} ${i + 1}: “Show until” is before “Show from”.`);
          const src = (item as { src?: unknown }).src;
          if (f.key === "photos" && src && !String((item as { alt?: string }).alt ?? "").trim())
            problems.push(`Photo ${i + 1} has no description.`);
          walk(f.of, item as Record<string, unknown>, `${f.label}, ${f.item} ${i + 1}: `);
        });
      }
    }
  };
  for (const g of def.groups) walk(g.fields, data, g.fields.some((f) => f.kind === "email") ? `${g.title}. ` : "");
  if (def.kind === "home") problems.push(...homeProblems(data));
  return problems;
}

/** Checks for the homepage's optional sections. */
function homeProblems(d: Record<string, unknown>): string[] {
  const out: string[] = [];
  const str = (k: string) => String(d[k] ?? "").trim();
  for (const [from, until, name] of [["highlightsFrom", "highlightsUntil", "Highlights strip"], ["videoFrom", "videoUntil", "Video"]]) {
    if (str(from) && str(until) && str(from) > str(until)) out.push(`${name}: “Show until” is before “Show from”.`);
  }
  if (d.highlightsShow === true && !(Array.isArray(d.highlights) && d.highlights.length)) out.push("Highlights strip: it is switched on but has no highlights. Add one, or switch it off.");
  if (d.videoShow === true) {
    if (!videoEmbed(str("videoUrl"))) out.push("Video: it is switched on, so it needs a YouTube, Vimeo or Google Drive address.");
    if (!str("videoHeading")) out.push("Video: it is switched on, so it needs a heading.");
  }
  const range = (k: string, label: string, min: number, max: number) => {
    const v = str(k);
    if (v && /^\d+$/.test(v) && (Number(v) < min || Number(v) > max)) out.push(`${label} must be between ${min} and ${max}.`);
  };
  range("galleryCount", "Photo strip: number of photos", HOME_LIMITS.gallery.min, HOME_LIMITS.gallery.max);
  range("resourcesCount", "Resources band: number of latest resources", HOME_LIMITS.resources.min, HOME_LIMITS.resources.max);
  return out;
}

/** Text still in [brackets]: a warning, not a block. */
export function placeholderWarnings(data: unknown): string[] {
  const found = new Set<string>();
  JSON.stringify(data ?? {}).replace(/\[([A-Z][^\]"]{2,240})\]/g, (_, t: string) => {
    found.add(t);
    return "";
  });
  return [...found].map((t) => `Placeholder text still in brackets: “[${t}]”`);
}
