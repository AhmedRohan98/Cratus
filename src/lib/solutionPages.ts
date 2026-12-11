export const solutionPages = {
  "radio-solutions": {
    title: "Radio Solutions",
    eyebrow: "Cabinet Solutions",
    description:
      "Enclosure and mounting solutions built for radio network sites, protecting RF equipment and power systems in demanding outdoor environments.",
    body: "Cratus supports radio deployments with hardened cabinets, power protection and site-ready configurations for towers, rooftops and remote radio locations.",
  },
  "smart-city": {
    title: "Smart City",
    eyebrow: "Cabinet Solutions",
    description:
      "Secure outdoor cabinets for smart city infrastructure, from connected street assets to distributed sensing and communications nodes.",
    body: "Urban deployments need compact footprints, theft resistance and reliable monitoring. Cratus cabinets are engineered for public-realm and municipal network sites.",
  },
  fibers: {
    title: "Fibers",
    eyebrow: "Cabinet Solutions",
    description:
      "Fiber distribution and termination cabinets for FTTH and last-mile broadband, designed for outdoor street-side and premises installs.",
    body: "From splitter and patch layouts to weatherproof, anti-theft reinforced enclosures, Cratus fiber cabinets keep optical networks protected and field-serviceable.",
  },
  rru: {
    title: "RRU",
    eyebrow: "Cabinet Solutions",
    description:
      "Protective enclosure solutions for remote radio units and associated power assets at distributed antenna and tower sites.",
    body: "Cratus RRU-focused cabinets help operators secure radios, batteries and supporting electronics while simplifying install and maintenance access.",
  },
} as const;

export type SolutionPageSlug = keyof typeof solutionPages;
