import { SUMMIT_REGISTRATION_DEFAULTS } from "./model.ts";
import type { SiteContent } from "./model.ts";

/**
 * Default content: the approved copy from the design canvas (stage one).
 * Anything the DIN team has saved in the admin replaces the matching field;
 * anything they have not touched falls back to this.
 */
export const DEFAULT_CONTENT: SiteContent = {
  settings: {
    email: "exhibitions@dinsummit.org",
    phone: "+234 803 476 1383",
    socialHandle: "@dinsummitng",
    socialNote: "Facebook, Instagram and X",
    socialLinks: [
      { label: "Facebook", href: "https://www.facebook.com/dinsummitng" },
      { label: "Instagram", href: "https://www.instagram.com/dinsummitng" },
      { label: "X", href: "https://x.com/dinsummitng" },
    ],
    address: "Abuja, Nigeria",
    conveningLine:
      "Convened by the Office of the Vice President, Federal Republic of Nigeria, with the National Council on Climate Change. Lead technical partner: UNIDO.",
    footerBlurb:
      "Decarbonizing Infrastructure in Nigeria Summit. Closing the infrastructure gap, and building it low-carbon.",
    siteDescription:
      "A recurring national platform that convenes government, capital and project developers to turn Nigeria's climate and infrastructure ambition into a bankable investment pipeline.",
  },
  home: {
    heroHeadline: "Close the infrastructure gap. Build it low-carbon.",
    heroLead:
      "A recurring national platform that convenes government, capital and project developers to turn Nigeria's climate and infrastructure ambition into a bankable investment pipeline.",
    heroImage: { src: "/img/photos/p27.jpg", alt: "Speaker at the UN lectern, DIN Summit 2.0" },
    heroPrimary: { label: "Read the 2025 Summit Report", href: "/resources/din-summit-report-2025" },
    heroSecondary: { label: "View the gallery", href: "/gallery" },
    outcomesEyebrow: "What the platform has delivered",
    outcomesHeading: "From policy statement to commitments on the record.",
    convenerPerson: "kashim-shettima",
    convenerQuote:
      "[Approved quote from the Vice President's DIN keynote, on climate action as an economic necessity for Nigeria's infrastructure.]",
    convenerLink: { label: "Read the keynote address", href: "/resources" },
    secondPerson: "placeholder-name",
    secondQuote: "[Approved quote, one sentence.]",
    speedsEyebrow: "Why the summit exists",
    speedsHeading: "Two speeds. One infrastructure system.",
    speedsBody:
      "Treated as separate agendas, closing the deficit and decarbonising compete for the same capital and attention. Managed as one system, they don't have to.",
    speedOne: {
      a: "Close the deficit",
      b: "Keep expanding power, transport, water and industrial infrastructure at the pace development demands.",
    },
    speedTwo: {
      a: "Change its composition",
      b: "Progressively shift new investment to low-carbon, climate-resilient, transition-ready infrastructure.",
    },
    pillarsHeading: "Four pillars. One path from policy to bankable projects.",
    pillarsBody:
      "Every edition, and the work between editions, runs on four pillars. Each one removes a different barrier between climate ambition and infrastructure on the ground.",
    sectorsHeading: "Four sectors, where Nigeria's emissions and its biggest investment needs meet.",
    sectorsBody:
      "Each edition starts with expert workshops in four sectors. What they find shapes the summit agenda and the projects put in front of investors.",
    summitsHeading: "Each edition builds on the last.",
    galleryHeading: "From the room.",
    ctaHeading: "Participation is by invitation.",
    ctaClosed:
      "Each edition is a curated, closed-door dialogue. Leave your email and we will tell you when requests for the next edition open.",
    ctaOpen:
      "Requests for the next edition are open. Tell us who you are and what you would bring.",
    slides: [],
    highlightsShow: false,
    highlightsFrom: "",
    highlightsUntil: "",
    highlights: [],
    videoShow: true,
    videoFrom: "",
    videoUntil: "",
    videoEyebrow: "Watch",
    videoHeading: "Highlights from DIN Summit 2.0",
    videoBody: "The film from UN House, Abuja: the dialogue, the partners and the commitments made on de-risking green infrastructure investment.",
    videoUrl: "https://drive.google.com/file/d/1hyFhWOSsiqz2RF_UKd5Xps71Z8BEXUTN/view",
    videoPoster: { src: "/images/din-video-poster.jpg", alt: "A delegate in the plenary hall at DIN Summit 2.0, UN House" },
    galleryShow: true,
    galleryAlbum: "",
    galleryCount: "5",
    resourcesShow: true,
    resourcesCount: "3",
  },
  about: {
    eyebrow: "About DIN Summit",
    heading: "A standing platform for Nigeria's infrastructure transition.",
    lead: "Decarbonizing Infrastructure in Nigeria brings government, capital and project developers to one table, once a year and in the months between, to agree what gets built, how it gets financed and who is accountable for delivering it.",
    vision:
      "A Nigeria whose infrastructure closes its development gap at the pace the economy demands, while becoming steadily low-carbon, climate-resilient and investable.",
    mission:
      "To convene government, capital and project developers on a recurring, evidence-led platform that turns climate and infrastructure ambition into a bankable, sequenced investment pipeline.",
    conveneHeading: "Convened at the centre of government, delivered with technical partners.",
    conveneBody:
      "Infrastructure decisions cut across ministries, states and the private sector. Convening from the Office of the Vice President gives the platform reach across all of them, so that outcomes land with the institutions able to deliver them.",
    cycleHeading: "A year-round cycle, not a one-day event.",
    cycle: [
      { a: "Consult", b: "Expert workshops in energy, transport, urban development and agriculture surface what is blocking investment." },
      { a: "Convene", b: "A curated summit puts those findings in front of ministers, investors and developers who can act on them." },
      { a: "Commit", b: "Each edition closes with a communiqué: decisions, commitments and the institutions that own them." },
      { a: "Track", b: "Progress is reported back at the next edition, so every summit starts from what the last one promised." },
    ],
  },
  pillars: [
  {
    "slug": "policy-and-strategy",
    "n": "01",
    "icon": "policy",
    "title": "Policy and strategy",
    "promise": "Set the rules that make low-carbon infrastructure the default.",
    "proof": "Summit 1.0 agreed a VP-chaired National Decarbonisation Coordination Taskforce.",
    "intro": "Investors follow clear rules. This pillar turns Nigeria's climate commitments into infrastructure policy that ministries, states and regulators can apply, and that projects can plan around.",
    "who": "Policymakers, regulators and state governments",
    "image": {
      "src": "/img/photos/p30.jpg",
      "alt": "A working session at DIN Summit 2.0, with slides on the screen"
    },
    "figures": [
      {
        "a": "20%",
        "b": "Nigeria's unconditional emissions cut below business-as-usual by 2030. It rises to 47% with international support."
      },
      {
        "a": "90 days",
        "b": "The timeline Summit 1.0 set for a National Decarbonisation Coordination Taskforce, chaired by the Vice President."
      },
      {
        "a": "₦10bn+",
        "b": "Infrastructure projects above this size to face climate-risk screening under the taskforce mandate."
      }
    ],
    "does": [
      {
        "a": "One policy table",
        "b": "Ministries, state governments and regulators work through infrastructure policy together, not one agency at a time."
      },
      {
        "a": "Evidence first",
        "b": "Policy and investment choices rest on systems-level analysis from the sector workshops held before each edition."
      },
      {
        "a": "Commitments with owners",
        "b": "Every edition closes with a communiqué that names who owns each commitment and by when."
      }
    ],
    "objectives": [
      {
        "a": "05",
        "b": "Anchor decisions in evidence"
      },
      {
        "a": "06",
        "b": "Deliver accountable, time-bound outcomes"
      }
    ],
    "cta": {
      "label": "Read the 2025 Summit Report",
      "href": "/resources/din-summit-report-2025"
    }
  },
  {
    "slug": "partnerships-and-stakeholders",
    "n": "02",
    "icon": "partners",
    "title": "Partnerships and stakeholders",
    "promise": "Put government, capital and project developers in the same room.",
    "proof": "333 participants from 24 states, and a US$60M private-sector commitment.",
    "intro": "No single institution can finance and build Nigeria's infrastructure transition. This pillar convenes the people who can, and keeps them working together between editions.",
    "who": "Government, development partners, companies and civil society",
    "image": {
      "src": "/img/photos/p14.jpg",
      "alt": "Partners and officials together at DIN Summit 2.0"
    },
    "figures": [
      {
        "a": "333",
        "b": "Participants at Summit 1.0, including 44 senior government officials and 43 technical experts."
      },
      {
        "a": "24",
        "b": "States represented, because much of Nigeria's infrastructure is planned and delivered by states."
      },
      {
        "a": "12",
        "b": "Development partners in the room, alongside 246 private-sector, civil-society and academic participants."
      }
    ],
    "does": [
      {
        "a": "Curated rooms",
        "b": "Each edition is built around the counterparties a project needs, not general attendance."
      },
      {
        "a": "Federal and state together",
        "b": "Federal agencies sit with state governments, so commitments can be acted on where projects happen."
      },
      {
        "a": "A public record",
        "b": "Partner commitments are published and tracked from one edition to the next."
      }
    ],
    "objectives": [
      {
        "a": "06",
        "b": "Deliver accountable, time-bound outcomes"
      },
      {
        "a": "01",
        "b": "Close the deficit at development speed"
      }
    ],
    "cta": {
      "label": "Become a partner",
      "href": "/partners"
    }
  },
  {
    "slug": "project-origination",
    "n": "03",
    "icon": "projects",
    "title": "Project origination",
    "promise": "Turn investor appetite into projects that are ready for finance.",
    "proof": "Summit 1.0 produced a green investment pipeline across four sectors.",
    "intro": "Capital for green infrastructure exists. Projects ready to absorb it are scarcer. This pillar helps developers and public sponsors prepare projects to the standard financiers need.",
    "who": "Project developers, public sponsors and technical advisers",
    "image": {
      "src": "/img/photos/p36.jpg",
      "alt": "A participant presenting from the floor at DIN Summit 2.0"
    },
    "figures": [
      {
        "a": "US$3T",
        "b": "Infrastructure investment Nigeria needs through 2050."
      },
      {
        "a": "75%+",
        "b": "Share of Nigeria's greenhouse gas emissions that come from infrastructure: energy, transport, urban development and agriculture."
      },
      {
        "a": "100",
        "b": "Investment-ready climate infrastructure projects with completed feasibility studies: the summit roadmap's target for 2026."
      }
    ],
    "does": [
      {
        "a": "Find the projects",
        "b": "Identify candidate projects in energy, transport, urban development and agriculture through the sector workshops."
      },
      {
        "a": "Show what financiers check",
        "b": "Make feasibility, safeguards and risk allocation clear to sponsors early, before they approach investors."
      },
      {
        "a": "Make the introduction",
        "b": "Put prepared projects in front of the right counterparties at the summit and between editions."
      }
    ],
    "objectives": [
      {
        "a": "03",
        "b": "Convert appetite into bankable pipeline"
      },
      {
        "a": "02",
        "b": "Shift the composition of new investment"
      }
    ],
    "cta": {
      "label": "Check your project's readiness",
      "href": "/readiness-check"
    }
  },
  {
    "slug": "climate-finance",
    "n": "04",
    "icon": "finance",
    "title": "Climate finance",
    "promise": "Lower the cost of capital for green infrastructure.",
    "proof": "Summit 1.0 recommended a ₦500 billion National Climate Change Fund.",
    "intro": "Nigeria's climate finance gap runs to tens of billions of dollars a year. This pillar works on the instruments that close it: guarantees, blended capital and dedicated national funds.",
    "who": "Development finance institutions, banks and investors",
    "image": {
      "src": "/img/photos/p33.jpg",
      "alt": "International delegates following a session at DIN Summit 2.0"
    },
    "figures": [
      {
        "a": "US$27.2bn",
        "b": "Estimated annual climate-finance gap at current investment flows."
      },
      {
        "a": "US$2.5bn",
        "b": "Climate finance flowing each year today, against more than US$29 billion a year needed by 2030."
      },
      {
        "a": "₦500bn",
        "b": "Initial capitalisation recommended at Summit 1.0 for the National Climate Change Fund."
      }
    ],
    "does": [
      {
        "a": "Capital meets projects",
        "b": "Development finance institutions, banks and investors meet project sponsors directly."
      },
      {
        "a": "Shape risk-sharing",
        "b": "Work on the guarantees and blended instruments that lower the cost of capital."
      },
      {
        "a": "Track the money",
        "b": "Finance commitments made at each edition are recorded and followed up."
      }
    ],
    "objectives": [
      {
        "a": "04",
        "b": "Scale de-risking and blended capital"
      }
    ],
    "cta": {
      "label": "Talk to us about finance partnerships",
      "href": "/contact"
    }
  }
],
  sectors: [
  {
    "slug": "energy",
    "name": "Energy",
    "teaser": "Grid generation sits near 4,500 MW against demand above 20,000 MW. The gap is the opportunity: build the new capacity clean.",
    "headline": "Power the economy, cleanly.",
    "intro": "Nigeria's grid delivers around 4,500 MW for more than 200 million people, and 86 million have no reliable electricity. Every megawatt still to be built is a choice: lock in emissions for decades, or leapfrog them.",
    "stats": [
      {
        "n": "~4,500 MW",
        "t": "grid generation today"
      },
      {
        "n": "20,000+ MW",
        "t": "estimated demand"
      },
      {
        "n": "277 GW",
        "t": "installed capacity targeted by 2060 under the Energy Transition Plan, 70% renewable"
      },
      {
        "n": "8.9M",
        "t": "mini-grid connections targeted by 2030"
      }
    ],
    "barriers": [
      {
        "h": "Finance that is mostly debt",
        "t": "Climate finance into energy is about US$841M a year, under a fifth of what is needed, and most of it arrives as loans."
      },
      {
        "h": "Rules that change at the state line",
        "t": "Federal and state policies differ, and tariffs that do not recover costs keep long-term investors away."
      },
      {
        "h": "Data nobody can plan with",
        "t": "Fragmented, non-standard data across subsectors slows project preparation and investment decisions."
      }
    ],
    "opportunities": [
      {
        "h": "Sun, wind and water to spare",
        "t": "Solar irradiation of 4 to 7 kWh per square metre a day nationwide, strong wind in the north and largely untapped small hydro."
      },
      {
        "h": "Mini-grids and pay-as-you-go",
        "t": "The fastest route to access for unserved communities, and a base for later grid connection."
      },
      {
        "h": "Make it in Nigeria",
        "t": "Workshop experts see 60% of solar system components assembled locally by 2030, with the jobs that come with it."
      }
    ]
  },
  {
    "slug": "transport",
    "name": "Transport",
    "teaser": "About a quarter of national emissions. Mass transit, rail, cleaner freight and electric vehicles can move more people for less.",
    "headline": "Move people and goods with less carbon.",
    "intro": "Transport produces about a quarter of Nigeria's emissions and the vehicle fleet keeps growing. Roads are poorly maintained, rail runs well below capacity and cities lack mass transit. Fixing that is a development win and a climate win at once.",
    "stats": [
      {
        "n": "~24%",
        "t": "of national greenhouse gas emissions"
      },
      {
        "n": "5,000",
        "t": "public charging stations needed by 2030"
      },
      {
        "n": "25%",
        "t": "electric vehicle market share set as a 2030 ambition by summit panellists"
      },
      {
        "n": "2",
        "t": "bus rapid transit systems to build on, in Lagos and Abuja"
      }
    ],
    "barriers": [
      {
        "h": "Rail that sits idle",
        "t": "Recent railway investment is used at a fraction of its capacity, so freight stays on the roads."
      },
      {
        "h": "No charging network yet",
        "t": "Electric vehicles need power, sites and common standards before buyers and fleets commit."
      },
      {
        "h": "Price signals pointing the wrong way",
        "t": "Fuel pricing and import duties do not yet reward cleaner vehicles or local assembly."
      }
    ],
    "opportunities": [
      {
        "h": "Electric bus rapid transit",
        "t": "Lower fuel and maintenance costs, cleaner air and affordable mobility for low-income commuters."
      },
      {
        "h": "Move freight to rail",
        "t": "Electrified rail takes heavy loads off roads and cuts both emissions and road repair bills."
      },
      {
        "h": "Assemble vehicles here",
        "t": "Nigeria's market size and regional export reach make it a credible base for electric vehicle assembly."
      }
    ]
  },
  {
    "slug": "urban-development",
    "name": "Urban development",
    "teaser": "Seven in ten Nigerians will live in cities by 2050. What gets built now decides how they cope with flooding and heat.",
    "headline": "Build cities that can take the heat.",
    "intro": "By 2050, seven in ten Nigerians will live in cities. Rapid, often unplanned growth already brings flooding, heat stress and poor air. The buildings, drainage and transport laid down now decide whether cities absorb that growth or are overwhelmed by it.",
    "stats": [
      {
        "n": "70%",
        "t": "of Nigerians expected to live in cities by 2050"
      },
      {
        "n": "400M",
        "t": "projected national population by 2050"
      },
      {
        "n": "52",
        "t": "planners, architects and developers at the pre-summit workshop"
      },
      {
        "n": "2025",
        "t": "revised National Urban Development Policy approved by the Federal Executive Council"
      }
    ],
    "barriers": [
      {
        "h": "Built for the lowest first cost",
        "t": "Construction rarely accounts for energy use, flood risk or lifetime running costs."
      },
      {
        "h": "Planning in silos",
        "t": "Housing, transport, water and waste are planned separately, across separate jurisdictions."
      },
      {
        "h": "Local governments stretched thin",
        "t": "Most lack the technical skills, finance and systems to plan and manage climate-smart growth."
      }
    ],
    "opportunities": [
      {
        "h": "Building codes that look ahead",
        "t": "Efficiency standards, renewable energy and flood-resistant design written into the National Building Code."
      },
      {
        "h": "Green building certification",
        "t": "Lower running costs and higher property values that pay back the extra cost of building well."
      },
      {
        "h": "Nature-based infrastructure",
        "t": "Urban forests, restored wetlands and permeable surfaces that cool cities and soak up floodwater."
      }
    ]
  },
  {
    "slug": "agriculture",
    "name": "Agriculture",
    "teaser": "Over a third of jobs, 95% of crops rain-fed, and losses up to 80% after harvest in some states. Storage, irrigation and solar change that.",
    "headline": "Grow more, lose less, emit less.",
    "intro": "Agriculture employs over a third of Nigerians and relies on rain for 95% of crops. Smallholders farm most of the land with little access to credit, storage or power. Climate-smart infrastructure protects livelihoods and cuts emissions at the same time.",
    "stats": [
      {
        "n": "35%",
        "t": "of national employment"
      },
      {
        "n": "95%",
        "t": "of crop production depends on rainfall"
      },
      {
        "n": "88%",
        "t": "of farmers are smallholders on under 3 hectares"
      },
      {
        "n": "<1%",
        "t": "of arable land is irrigated"
      }
    ],
    "barriers": [
      {
        "h": "Harvests lost before market",
        "t": "Post-harvest losses approach 80% in some states for lack of storage, processing and transport."
      },
      {
        "h": "Exposed to every shift in the weather",
        "t": "Drought, flooding and erratic rainfall hit rain-fed farms first and hardest."
      },
      {
        "h": "Innovation that never reaches the farm",
        "t": "Research institutes have better seeds and methods, but extension services cannot deliver them at scale."
      }
    ],
    "opportunities": [
      {
        "h": "Solar-powered irrigation",
        "t": "Replaces costly diesel pumps and makes a second growing season possible."
      },
      {
        "h": "Cold storage and agro-processing zones",
        "t": "Renewable-powered hubs that cut losses, add value and create rural jobs."
      },
      {
        "h": "Livestock transformation",
        "t": "The National Livestock Gas Acceleration Strategy aims to grow the sector from US$32B to US$74B by 2035."
      }
    ]
  }
],
  summits: [
    {
      slug: "din-summit-2",
      edition: "2.0",
      ordinal: "Second edition",
      title: "DIN Summit 2.0",
      theme: "De-risking Green Infrastructure Investment in Nigeria",
      subtitle: "Enabling Policy, Project Readiness and Risk-Sharing Solutions",
      date: "2026-09-29",
      venue: "UN House, Abuja",
      venueLong: "UN House, Abuja",
      format: "Closed-door, one day",
      participants: "120 curated",
      headline: "Smaller, sharper, built to convert policy into bankable projects.",
      summary:
        "Where the inaugural edition built awareness at national scale, Summit 2.0 was deliberately curated: private, closed-door and counterparty-driven, structured to move projects from policy statement to bankable status.",
      summaryNote: "",
      focus: "A counterparty-driven dialogue to move projects from policy statement to bankable status.",
      image: { src: "/img/photos/p5.jpg", alt: "Delegates at the DIN Summit 2.0 backdrop, UN House" },
      requestsOpen: false,
      requestsClose: "",
      ...SUMMIT_REGISTRATION_DEFAULTS,
      figures: [],
      outcomes: [
  {
    "figure": "",
    "text": "\"Enabling policy\" is the first strand of the edition theme on de-risking green infrastructure investment.",
    "pillar": "policy-and-strategy",
    "label": "",
    "homepage": false
  },
  {
    "figure": "",
    "text": "A closed-door, counterparty-driven format: 120 curated participants in one day.",
    "pillar": "partnerships-and-stakeholders",
    "label": "",
    "homepage": false
  },
  {
    "figure": "",
    "text": "\"Project readiness\" is the second strand of the edition theme: moving projects from policy statement to bankable status.",
    "pillar": "project-origination",
    "label": "",
    "homepage": false
  },
  {
    "figure": "",
    "text": "\"Risk-sharing solutions\" is the third strand of the edition theme.",
    "pillar": "climate-finance",
    "label": "",
    "homepage": false
  }
],
      speakers: [],
    },
    {
      slug: "din-summit-1",
      edition: "1.0",
      ordinal: "Inaugural edition",
      title: "DIN Summit 1.0",
      theme: "Unlocking Climate Finance for Sustainable Development",
      subtitle: "",
      date: "2025-07-02",
      venue: "State House, Abuja",
      venueLong: "State House Conference Hall, Abuja",
      format: "Plenary and sector sessions, one day",
      participants: "333 documented",
      headline: "National momentum, a pipeline and a policy communiqué.",
      summary:
        "Built national momentum across 24 states and produced a green investment pipeline, a policy communiqué and a US$60M private-sector commitment.",
      summaryNote: "",
      focus: "",
      image: { src: "/img/photos/summit-1-report.jpg", alt: "Cover of the DIN Summit 2025 Report: two engineers looking over a city under construction" },
      requestsOpen: false,
      requestsClose: "",
      ...SUMMIT_REGISTRATION_DEFAULTS,
      figures: [
        { value: "333", label: "documented participants at Summit 1.0, across government, private sector and civil society", homepage: true },
        { value: "44", label: "senior government officials, including ministers, giving cross-government ownership", homepage: true },
        { value: "US$60M", label: "committed by APM Terminals towards net-zero emissions by 2040", homepage: true },
        { value: "24", label: "states represented by commissioners and technical officials", homepage: true },
      ],
      outcomes: [
  {
    "figure": "",
    "text": "A policy communiqué on accelerating the move to low-carbon, climate-resilient infrastructure.",
    "pillar": "policy-and-strategy",
    "label": "",
    "homepage": false
  },
  {
    "figure": "",
    "text": "Agreement to set up a VP-chaired taskforce spanning ministries, states, the private sector and civil society.",
    "pillar": "policy-and-strategy",
    "label": "",
    "homepage": false
  },
  {
    "figure": "",
    "text": "APM Terminals committed US$60 million towards net-zero emissions by 2040.",
    "pillar": "partnerships-and-stakeholders",
    "label": "",
    "homepage": false
  },
  {
    "figure": "",
    "text": "Office of the Vice President (convening authority), National Council on Climate Change (co-convener), UNIDO (lead technical partner), QEC (engagement partner).",
    "pillar": "partnerships-and-stakeholders",
    "label": "Convening chain",
    "homepage": false
  },
  {
    "figure": "",
    "text": "A green investment pipeline across the four sectors.",
    "pillar": "project-origination",
    "label": "",
    "homepage": false
  },
  {
    "figure": "",
    "text": "A call for project preparation facilities giving technical help and early-stage finance.",
    "pillar": "project-origination",
    "label": "2025 roadmap",
    "homepage": false
  },
  {
    "figure": "",
    "text": "A National Climate Change Fund with concessional, grant and guarantee windows.",
    "pillar": "climate-finance",
    "label": "",
    "homepage": false
  },
  {
    "figure": "",
    "text": "A proposed Green Development Bank (₦200 billion) and a ₦100 billion Just Transition Fund over ten years.",
    "pillar": "climate-finance",
    "label": "",
    "homepage": false
  }
],
      speakers: ["kashim-shettima"],
    },
  ],
  resources: [
    {
      slug: "din-summit-report-2025",
      kind: "report",
      title: "DIN Summit Report 2025: Unlocking Climate Finance for Sustainable Development",
      date: "2025-07",
      publisher: "Office of the Vice President and NCCC Secretariat",
      meta: "July 2025 · Office of the Vice President and NCCC Secretariat · PDF, 78 pages",
      summary:
        "The full record of Summit 1.0: sector findings, the decisions taken, and a phased roadmap from 2025 to net zero in 2060.",
      url: "",
      fileUrl: "",
      pages: "78",
      summit: "din-summit-1",
      sectors: ["energy", "transport", "urban-development", "agriculture"],
      featured: true,
      cover: "/img/photos/cover.jpg",
      body: [
        "On 2 July 2025, 333 participants met at the State House Conference Hall in Abuja to answer one question: how can Nigeria close a US$3 trillion infrastructure gap by 2050 and still reach net zero by 2060?",
        "This report records what they found. It draws on workshops with experts in energy, transport, urban development and agriculture, sets out the decisions taken on the day, and lays out a four-phase roadmap to 2060. It is the reference point every later edition reports against.",
      ],
      highlights: [
        "A National Decarbonisation Coordination Taskforce, chaired by the Vice President, to be set up within 90 days.",
        "Climate-risk screening for every infrastructure project above ₦10 billion.",
        "Operationalising the National Climate Change Fund with ₦500 billion initial capitalisation.",
        "A proposed ₦100 billion Just Transition Fund over ten years, to protect workers and communities.",
      ],
      targets: [
        { n: "30%", t: "renewable energy share by 2030, 70% by 2040" },
        { n: "5%", t: "annual cut in greenhouse gas emissions from 2025" },
        { n: "500,000", t: "green jobs by 2035, 2 million by 2050" },
      ],
      contents: [
        "Introduction and strategic context",
        "Methodology and stakeholder engagement",
        "Pre-summit sector findings: energy, transport, urban development, agriculture",
        "Summit proceedings and outcomes",
        "Critical analysis and evidence",
        "Recommendations and implementation framework",
        "Monitoring, evaluation and accountability",
        "Implementation roadmap, 2025 to 2060",
        "Stakeholder commitments",
        "Conclusion",
      ],
      citation:
        "Office of the Vice President and NCCC Secretariat (2025). Decarbonizing Infrastructure in Nigeria Summit Report: Unlocking Climate Finance for Sustainable Development. Abuja.",
    },
    { slug: "din-summit-2-communique", kind: "communique", title: "DIN Summit 2.0 communiqué", date: "2026-09", publisher: "DIN Summit secretariat", meta: "September 2026", summary: "", url: "", fileUrl: "", pages: "", summit: "din-summit-2", sectors: [], featured: false, cover: "", body: [], highlights: [], targets: [], contents: [], citation: "" },
    { slug: "vp-keynote-summit-2", kind: "speech", title: "Keynote address by H.E. the Vice President, DIN Summit 2.0", date: "2026-09", publisher: "Office of the Vice President", meta: "September 2026", summary: "", url: "", fileUrl: "", pages: "", summit: "din-summit-2", sectors: [], featured: false, cover: "", body: [], highlights: [], targets: [], contents: [], citation: "" },
    { slug: "summit-2-films", kind: "video", title: "Films from DIN Summit 2.0 at UN House", date: "2026-09", publisher: "DIN Summit", meta: "September 2026 · 8 short films", summary: "", url: "/gallery", fileUrl: "", pages: "", summit: "din-summit-2", sectors: [], featured: false, cover: "", body: [], highlights: [], targets: [], contents: [], citation: "" },
    { slug: "shettima-woos-investors", kind: "news", title: "Shettima woos investors for Nigeria’s green energy transition", date: "2026-10", publisher: "ThisDay", meta: "ThisDay · October 2026", summary: "", url: "https://www.thisdaylive.com/2026/10/01/shettima-woos-investors-for-nigerias-green-energy-transition-2/", fileUrl: "", pages: "", summit: "din-summit-2", sectors: ["energy"], featured: false, cover: "", body: [], highlights: [], targets: [], contents: [], citation: "" },
    { slug: "apm-terminals-green-maritime", kind: "news", title: "APM Terminals calls for accelerated action on green maritime infrastructure", date: "2026-10", publisher: "ThisDay", meta: "ThisDay · October 2026", summary: "", url: "https://www.thisdaylive.com/2026/10/05/apm-terminals-calls-for-accelerated-action-on-green-maritime-infrastructure/", fileUrl: "", pages: "", summit: "din-summit-2", sectors: ["transport"], featured: false, cover: "", body: [], highlights: [], targets: [], contents: [], citation: "" },
    { slug: "end-diesel-dependency", kind: "news", title: "Nigeria will end diesel dependency, cut carbon emissions with integrated hybrid energy, says VP Shettima", date: "2025-07", publisher: "State House", meta: "State House · July 2025", summary: "", url: "https://statehouse.gov.ng/?p=55830", fileUrl: "", pages: "", summit: "din-summit-1", sectors: ["energy"], featured: false, cover: "", body: [], highlights: [], targets: [], contents: [], citation: "" },
    { slug: "onne-green-port", kind: "news", title: "Private investors ready to commit $60m to upgrade Onne to the nation’s first green port", date: "2025-07", publisher: "ThisDay", meta: "ThisDay · July 2025", summary: "", url: "https://www.thisdaylive.com/2025/07/03/shettima-private-investors-ready-to-commit-60m-to-upgrade-onne-to-nations-first-green-port/", fileUrl: "", pages: "", summit: "din-summit-1", sectors: ["transport"], featured: false, cover: "", body: [], highlights: [], targets: [], contents: [], citation: "" },
  ],
  albums: [
    {
      slug: "summit-2-highlights",
      summit: "din-summit-2",
      title: "DIN Summit 2.0 at UN House",
      credit: "",
      photos: [
        { src: "/img/photos/p27.jpg", alt: "Speaker at the UN lectern", caption: "", tag: "Opening" },
        { src: "/img/photos/p3.jpg", alt: "Delegate in the plenary hall", caption: "", tag: "Plenary" },
        { src: "/img/photos/p14.jpg", alt: "Partners and officials at the backdrop", caption: "", tag: "Group photos" },
        { src: "/img/photos/p24.jpg", alt: "Delegates following the plenary", caption: "", tag: "Plenary" },
        { src: "/img/photos/p30.jpg", alt: "Panel session", caption: "", tag: "Panels" },
        { src: "/img/photos/p33.jpg", alt: "Delegates in the plenary", caption: "", tag: "Plenary" },
        { src: "/img/photos/p36.jpg", alt: "Delegate speaking from the floor", caption: "", tag: "Panels" },
        { src: "/img/photos/p5.jpg", alt: "Officials at the summit backdrop", caption: "", tag: "Arrivals" },
      ],
    },
  ],
  partners: [
    { slug: "ovp", name: "Office of the Vice President", role: "convening", logo: "/img/logos/ovp.png", logoOnDark: "/img/logos/ovp.png", about: "Sets the mandate and brings ministries, agencies and states to the table.", url: "https://statehouse.gov.ng", summits: ["din-summit-1", "din-summit-2"] },
    { slug: "nccc", name: "National Council on Climate Change", role: "co-convener", logo: "/img/logos/nccc.png", logoOnDark: "/img/logos/nccc-white.png", about: "Anchors the summit in Nigeria's climate law, targets and reporting.", url: "https://natccc.gov.ng", summits: ["din-summit-1", "din-summit-2"] },
    { slug: "unido", name: "UNIDO", role: "lead-technical", logo: "/img/logos/unido-blue.png", logoOnDark: "/img/logos/unido-white.png", about: "Brings international technical depth and industrial-development expertise to the programme.", url: "https://www.unido.org", summits: ["din-summit-2"] },
    { slug: "qec", name: "Quintessence Environmental Consult", role: "engagement-technical", logo: "/img/logos/qec.png", logoOnDark: "", about: "Coordinates the programme, stakeholders and workshops year-round.", url: "", summits: ["din-summit-1", "din-summit-2"] },
    { slug: "mofi", name: "Ministry of Finance Incorporated (MOFI)", role: "strategic", logo: "/img/logos/mofi.png", logoOnDark: "", about: "", url: "", summits: ["din-summit-2"] },
    { slug: "apm-terminals", name: "APM Terminals", role: "strategic", logo: "/img/logos/apmt.png", logoOnDark: "", about: "", url: "", summits: ["din-summit-1", "din-summit-2"] },
    { slug: "riple", name: "RIPLE", role: "strategic", logo: "/img/logos/riple.png", logoOnDark: "", about: "", url: "", summits: ["din-summit-1", "din-summit-2"] },
    { slug: "family-homes-funds", name: "Family Homes Funds", role: "strategic", logo: "/img/logos/fhf.png", logoOnDark: "", about: "", url: "", summits: ["din-summit-1", "din-summit-2"] },
    ...[
      "Africa Finance Corporation",
      "PwC",
      "Agogo Consulting",
      "Soilless Farm Lab",
      "Eauxwell",
      "Tectonics Engineering Group",
      "Presidential Initiative on CNG (Pi-CNG)",
      "National Hydrographic Agency",
    ].map((name) => ({
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      name,
      role: "sponsor" as const,
      logo: "",
      logoOnDark: "",
      about: "",
      url: "",
      summits: ["din-summit-1"],
    })),
  ],
  people: [
    { slug: "kashim-shettima", name: "H.E. Sen. Kashim Shettima, GCON", title: "Vice President, Federal Republic of Nigeria · Convener, DIN Summit", organisation: "Office of the Vice President", photo: "" },
    { slug: "placeholder-name", name: "Placeholder Name", title: "[Title to be confirmed]", organisation: "", photo: "" },
  ],
  readiness: {
    version: 1,
    heading: "How ready is your project for finance?",
    lead: "Eight questions, about five minutes. You'll get a readiness score, where the gaps are, and what to do next. Nothing is stored unless you choose to share your result with the DIN secretariat.",
    questions: [
      { sec: "definition", secTitle: "Project definition", text: "Is the infrastructure problem, location and intended beneficiary group clearly documented?", guide: "Define the problem, location and beneficiaries in a short project brief." },
      { sec: "definition", secTitle: "Project definition", text: "Is there a defined technical solution and an initial feasibility assessment?", guide: "Document the solution options and identify the feasibility work still needed." },
      { sec: "delivery", secTitle: "Delivery readiness", text: "Is a responsible delivery organisation and accountable project lead identified?", guide: "Name the delivery organisation, the project lead and their responsibilities." },
      { sec: "delivery", secTitle: "Delivery readiness", text: "Have land, access, permits and relevant stakeholder requirements been identified?", guide: "Prepare a requirements register with owners and outstanding actions." },
      { sec: "climate", secTitle: "Climate and safeguards", text: "Is there an initial estimate of climate benefits, with a stated baseline and assumptions?", guide: "Establish baseline data and document how the benefits are estimated." },
      { sec: "climate", secTitle: "Climate and safeguards", text: "Have environmental, social and climate-resilience risks been screened?", guide: "Complete an initial risk screening and identify mitigation actions." },
      { sec: "finance", secTitle: "Finance preparation", text: "Is there an initial capital and operating cost estimate, with stated assumptions?", guide: "Prepare a cost estimate and document its basis." },
      { sec: "finance", secTitle: "Finance preparation", text: "Is the proposed revenue or funding model documented, including the financing gap?", guide: "Explain funding sources, revenue assumptions and the remaining gap." },
    ],
    disclaimer:
      "This is a self-assessment to help you prepare. It is not an investment appraisal or a decision on funding.",
    teaserHeading: "Is your project ready for finance?",
    teaser:
      "The project readiness check is where origination starts. Eight questions, about five minutes: you get a readiness score, the gaps investors will ask about, and what to do next. Nothing is stored unless you choose to share it.",
    pathHeading: "How a project moves through DIN",
    path: [
      { a: "Check readiness", b: "Take the readiness check and see where the project stands against what financiers ask for." },
      { a: "Share it with DIN", b: "Share your result with the secretariat. It's optional, and the only way the team sees it." },
      { a: "Sector review", b: "The secretariat reviews shared projects before each edition and brings promising ones into the sector workshops." },
      { a: "In front of investors", b: "Projects that are ready are introduced to financiers and partners at the summit and between editions." },
    ],
  },
  request: {
    heading: "Bring your institution to the table.",
    lead: "DIN Summit is a curated, closed-door dialogue. Seats go to people who can move projects forward: policymakers, investors, financiers and developers. Tell us who you are and what you would bring.",
    orgTypes: [
      "Government ministry, department or agency",
      "State government",
      "Investor or development finance institution",
      "Bank, insurer or pension fund",
      "Project developer or private company",
      "Development partner",
      "Civil society or academia",
      "Media",
    ],
    nextSteps: [
      "We review your request against the theme and seats available for the edition.",
      "You get an invitation by email, with the date, venue and programme.",
      "You confirm your seat and receive your accreditation details.",
    ],
    partnerNote: "Partnering or exhibiting? Write to the secretariat directly.",
  },
  privacy: {
    updated: "24 December 2026",
    draftNote: "",
    sections: [
      { a: "Who we are", b: "The DIN Summit secretariat runs this website and the summit programme on behalf of the Office of the Vice President and the National Council on Climate Change." },
      { a: "What we collect", b: "When you request to participate or send a message: your name, job title, organisation, organisation type, email, phone, the sectors you work in and what you tell us in free text. If you register for an edition that needs it, the name on your ID, the type of ID and its number, for venue security. When you attend, the time you were checked in. If you share a project readiness result, the project details and your answers. We also collect basic, anonymous website statistics if you accept analytics cookies." },
      { a: "Why we collect it", b: "To assess participation requests, send invitations and event information, reply to your messages and plan future editions. We do not sell your data or use it for advertising." },
      { a: "Our legal basis", b: "Your consent, which you give on the form and can withdraw at any time, and our legitimate interest in running a curated policy dialogue." },
      { a: "Who sees it", b: "The DIN secretariat team and, where needed to run an edition, the convening partners. ID details are shared only with venue security. Our email and hosting providers process data on our behalf under written agreements." },
      { a: "How long we keep it", b: "Participation requests, registration and security details, and check-in records are deleted automatically 12 months after the edition you applied for. Messages and shared readiness results are deleted 12 months after we receive them. You can ask us to delete them sooner." },
      { a: "Your rights", b: "Under the Nigeria Data Protection Act 2023 you can ask to see, correct or delete your data, object to how we use it, or withdraw consent. You can also complain to the Nigeria Data Protection Commission." },
      { a: "Contact", b: "Write to exhibitions@dinsummit.org about anything in this notice." },
    ],
  },
  contact: {
    heading: "Talk to the DIN secretariat.",
    lead: "Questions about participation, partnership or the press? Write to us and the right person will reply.",
    topics: ["Partnership or sponsorship", "Media and press", "Exhibiting", "Something else"],
  },
  emails: {
    copyTo: "exhibitions@dinsummit.org",
    received: {
      subject: "We have your request: {summit} ({reference})",
      body: "Dear {name},\n\nThank you for your request to participate in {summit}, {date}, {venue}.\n\nYour reference is {reference}. The DIN team reviews every request personally, and you will hear from us by email either way.\n\nDIN Summit secretariat\n{contact}",
    },
    invited: {
      subject: "Your invitation to {summit}",
      body: "Dear {name},\n\nWe are pleased to invite you to {summit}, {date}, {venue}.\n\nPlease confirm your place by {deadline}:\n{link}\n\nIf you cannot attend, use the same link to let us know, so the place can go to someone on the waiting list. Places not confirmed by {deadline} are released.\n\nYour reference: {reference}\n\nDIN Summit secretariat\n{contact}",
    },
    waitlist: {
      subject: "You are on the waiting list for {summit}",
      body: "Dear {name},\n\nThank you for your request to participate in {summit}. Places are limited and we have added you to the waiting list.\n\nIf a place opens, we will email you straight away with a link to confirm it.\n\nYour reference: {reference}\n\nDIN Summit secretariat\n{contact}",
    },
    declined: {
      subject: "Your request for {summit}",
      body: "Dear {name},\n\nThank you for your interest in {summit}. We are not able to offer you a place at this edition.\n\nWe will keep you informed about future editions and other ways to take part.\n\nDIN Summit secretariat\n{contact}",
    },
    confirmed: {
      subject: "Your entry pass for {summit}",
      body: "Dear {name},\n\nYour place at {summit} is confirmed.\n\nDate: {date}\nTime: {time}\nVenue: {venue}\nReference: {reference}\n\nYour entry pass is attached. Show it at the entrance, on your phone or printed.\n\n{arrival}\n\nYou can view your pass, or tell us if your plans change, here:\n{link}\n\nDIN Summit secretariat\n{contact}",
    },
    reminder7: {
      subject: "{summit} is one week away",
      body: "Dear {name},\n\nA reminder that {summit} is on {date} at {venue}.\n\nTime: {time}\n{arrival}\n\nYour entry pass and details are here:\n{link}\n\nIf you can no longer attend, please let us know using that link so your place can go to someone else.\n\nDIN Summit secretariat\n{contact}",
    },
    reminder1: {
      subject: "See you tomorrow at {summit}",
      body: "Dear {name},\n\n{summit} is tomorrow, {date}, at {venue}.\n\nTime: {time}\n{arrival}\n\nBring your entry pass (reference {reference}):\n{link}\n\nDIN Summit secretariat\n{contact}",
    },
    released: {
      subject: "Your invitation to {summit} has lapsed",
      body: "Dear {name},\n\nWe did not receive your confirmation by {deadline}, so your place at {summit} has been released to someone on the waiting list.\n\nIf you still wish to attend, reply to this email and we will do what we can.\n\nDIN Summit secretariat\n{contact}",
    },
    cancelled: {
      subject: "Your place at {summit} is cancelled",
      body: "Dear {name},\n\nWe have cancelled your place at {summit} (reference {reference}). Thank you for letting us know.\n\nWe hope to see you at a future edition.\n\nDIN Summit secretariat\n{contact}",
    },
  },
};
