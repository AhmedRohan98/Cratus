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
  body: readonly string[];
  gallery?: readonly UpdateImage[];
};

// Add new entries at the top. Dates use YYYY-MM-DD.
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
    slug: "inside-cratus-safe",
    category: "Product",
    title: "Inside the Cratus SAFE cabinet",
    summary: "A closer look at the layers that protect power equipment at remote sites.",
    cover: { src: "/cabinets/safe-antitheft.png", alt: "Cratus SAFE anti-theft cabinet" },
    body: [
      "Remote telecom and energy sites need power equipment that can withstand tampering and remain accessible to authorized technicians. Cratus SAFE brings reinforced construction, a triple-locking mechanism and keyless access into one enclosure.",
      "Vibration and torch sensors can alert operators to a suspected intrusion. With Cratus MONITOR, operations teams can track alerts, manage access and review maintenance activity remotely.",
    ],
  },
  {
    slug: "cabinet-range-gallery",
    category: "Gallery",
    title: "A look at the cabinet range",
    summary: "Explore three enclosure formats for backup power, distribution and fiber access.",
    cover: { src: "/cabinets/standard-battery.png", alt: "Cratus standard battery cabinet" },
    body: [
      "Site requirements shape everything from the cabinet footprint to the equipment layout. Browse three examples from the Cratus cabinet range, each serving a different part of the network.",
    ],
    gallery: [
      { src: "/cabinets/standard-power.png", alt: "Standard power cabinet" },
      { src: "/cabinets/stackable.png", alt: "Modular stackable cabinet" },
      { src: "/cabinets/ftth.png", alt: "Fiber-to-the-home cabinet" },
    ],
  },
  {
    slug: "planning-an-outdoor-cabinet",
    category: "Insight",
    title: "What to consider when planning an outdoor cabinet",
    summary: "Start with equipment layout, site exposure and how technicians will service it.",
    cover: { src: "/cabinets/prefabricated.png", alt: "Cratus prefabricated outdoor cabinet" },
    body: [
      "Start by identifying the equipment the cabinet needs to hold, how much space it takes and how technicians will reach it. The layout should leave room for cable routing and routine maintenance.",
      "Then consider the conditions at the site. Heat, dust, rain and exposure to tampering all inform choices around ventilation, ingress protection and physical security. At remote sites, monitoring can help operators identify issues before scheduling a visit.",
    ],
  },
];

export function formatUpdateDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(date));
}
