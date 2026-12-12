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

// Keep the inauguration first. Dates use YYYY-MM-DD.
export const updates: readonly Update[] = [
  {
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
  },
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
];

export function formatUpdateDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date));
}
