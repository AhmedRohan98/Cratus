export type UpdateImage = {
  src: string;
  alt: string;
};

export type Update = {
  slug: string;
  category: "Insight" | "Product" | "Gallery" | "News" | "Event";
  title: string;
  summary: string;
  cover: UpdateImage;
  /** How the cover image fills its frame. Photos use cover; product shots use contain. */
  coverFit?: "cover" | "contain";
  date?: string;
  sourceUrl?: string;
  body: readonly string[];
  gallery?: readonly UpdateImage[];
};

const inauguration: Update = {
  slug: "cratus-inauguration",
  category: "Event",
  title: "Cratus inauguration",
  summary:
    "Marking the formal opening of the Cratus manufacturing facility with partners and leadership on site.",
  cover: {
    src: "/updates/inauguration.jpg",
    alt: "Ribbon cutting at the Cratus facility inauguration",
  },
  coverFit: "cover",
  body: [
    "Cratus marked the inauguration of its manufacturing facility with partners, leadership and guests on site. The ceremony celebrated the company's commitment to building secure outdoor cabinets for telecom and energy infrastructure from a purpose-built production base.",
    "The facility supports in-house fabrication, quality assurance and large-scale rollouts, bringing design, welding, assembly and testing under one roof so cabinets leave ready for field deployment.",
  ],
};

// Dates are the publication dates of the original posts, in YYYY-MM-DD.
const datedUpdates: (Update & { date: string })[] = [
  {
    slug: "ptcl-facility-visit",
    category: "Event",
    title: "PTCL visits the Cratus manufacturing facility",
    summary: "The PTCL team toured the facility to see how Cratus engineers, fabricates and tests infrastructure products in-house.",
    cover: {
      src: "/updates/ptcl-facility-visit.jpg",
      alt: "Members of the PTCL and Cratus teams on the manufacturing floor",
    },
    coverFit: "cover",
    date: "2026-12-11",
    sourceUrl: "https://lnkd.in/p/dfSk6FGq",
    body: [
      "Cratus welcomed Muhammad Hadayat and Imran Shah from PTCL for a look at its manufacturing process. The visit covered precision metal fabrication, product engineering, assembly, technology integration and quality testing.",
      "The tour showed how keeping these steps in-house helps Cratus control quality and adapt products to customer requirements.",
    ],
  },
  {
    slug: "nayatel-collaboration",
    category: "Event",
    title: "Cratus and Nayatel sign a memorandum of understanding",
    summary: "The signing marked the start of a collaboration focused on outdoor cabinets for fiber networks.",
    cover: {
      src: "/updates/nayatel-collaboration.jpg",
      alt: "Nayatel and Cratus representatives at the memorandum signing",
    },
    coverFit: "cover",
    date: "2026-04-23",
    sourceUrl: "https://lnkd.in/p/d_u8N76N",
    body: [
      "Cratus and Nayatel marked the beginning of their collaboration with a memorandum of understanding. The initiative brings together Nayatel’s experience in fiber-optic networks and Cratus’s capability to manufacture outdoor cabinets for fiber-to-the-home deployments.",
    ],
  },
  {
    slug: "africa-tech-festival-2026",
    category: "Event",
    title: "Cratus at Africa Tech Festival 2026",
    summary: "The team showcased anti-theft cabinets and real-time monitoring at the festival in Cape Town.",
    cover: {
      src: "/updates/africa-tech-festival-2026.jpg",
      alt: "The Cratus booth displaying an anti-theft cabinet at Africa Tech Festival",
    },
    coverFit: "cover",
    date: "2026-11-17",
    sourceUrl: "https://lnkd.in/p/dxBsW5Eh",
    body: [
      "Cratus opened its Africa Tech Festival exhibition at booth C-100 in Cape Town. Farhan Mehdi and Salman Khalili met attendees and demonstrated how the company’s cabinets and monitoring tools help protect telecom and energy sites.",
    ],
  },
  {
    slug: "ist-facility-visit",
    category: "Event",
    title: "Institute of Space Technology visits Cratus",
    summary: "Researchers and engineers discussed collaboration on automation, materials and manufacturing.",
    cover: { src: "/updates/ist-facility-visit.jpg", alt: "Visitors from the Institute of Space Technology with the Cratus team on the factory floor" },
    coverFit: "cover",
    date: "2026-07-21",
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7485297515437752321",
    body: [
      "Cratus showed the visiting team its anti-theft smart cabinets and precision sheet-metal operations. The discussion explored where academic research could help solve manufacturing problems, including materials development and automation.",
    ],
  },
  {
    slug: "talkpool-facility-visit",
    category: "Event",
    title: "Talkpool visits the Cratus manufacturing facility",
    summary: "Teams from Talkpool AG and Talkpool Pakistan toured Cratus’s fabrication and enclosure operations.",
    cover: { src: "/updates/talkpool-facility-visit.jpg", alt: "Talkpool and Cratus representatives standing beside cabinets on the factory floor" },
    coverFit: "cover",
    date: "2026-06-30",
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7477681245196468224",
    body: [
      "Cratus hosted Magnus Sparrholm, Faraz Zafar and Sheldon Godinho. The visit covered precision sheet-metal fabrication, anti-theft smart cabinets and custom enclosures for large telecom deployments.",
    ],
  },
  {
    slug: "circular-energy-facility-visit",
    category: "Event",
    title: "Circular Energy tours the Cratus factory",
    summary: "Circular Energy’s Ahmed Khan visited to learn about precision fabrication and custom enclosures for energy infrastructure.",
    cover: { src: "/updates/circular-energy-facility-visit.jpg", alt: "Circular Energy and Cratus representatives inside the factory" },
    coverFit: "cover",
    date: "2026-06-23",
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7475075118709379073",
    body: [
      "Cratus welcomed Ahmed Khan, Circular Energy’s director of technology and operations. The tour covered local sheet-metal fabrication and how Cratus designs and manufactures enclosures for demanding operating conditions.",
    ],
  },
  {
    slug: "engro-deodar-equipment-inauguration",
    category: "Event",
    title: "Engro and Deodar visit for the Cratus equipment inauguration",
    summary: "Engro Group and Deodar Digital Infrastructure joined Cratus at its Humak facility to mark the commissioning of new manufacturing equipment.",
    cover: { src: "/facility/fabrication.jpg", alt: "Cabinet fabrication at the Cratus manufacturing facility" },
    coverFit: "cover",
    date: "2026-05-04",
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7457060962563497986",
    body: [
      "Cratus hosted leaders from Engro Group and Deodar Digital Infrastructure at its Humak facility in Islamabad. The visit included the inauguration of newly commissioned manufacturing equipment.",
    ],
  },
  {
    slug: "mwc-barcelona-2026",
    category: "Event",
    title: "Cratus at MWC Barcelona 2026",
    summary: "Cratus wrapped up the week in Barcelona with new industry connections and conversations about telecom security.",
    cover: { src: "/updates/mwc-barcelona-2026.png", alt: "Cratus at MWC, innovating the future of telecom infrastructure" },
    coverFit: "cover",
    date: "2026-03-06",
    sourceUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7435609013217714176",
    body: [
      "At MWC Barcelona 2026, the Cratus team met with industry peers and prospective partners to discuss telecom security and infrastructure. The company’s event recap highlighted those conversations and the relationships established during the week.",
    ],
  },
];

export const updates: readonly Update[] = [
  inauguration,
  ...datedUpdates.toSorted((a, b) => b.date.localeCompare(a.date)),
];

export function formatUpdateDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date));
}
