type SolutionProduct = {
  title: string;
  description: string;
  specs: readonly (readonly [label: string, value: string])[];
};

export type SolutionPageData = {
  title: string;
  description: string;
  products: readonly SolutionProduct[];
};

export const solutionPages = {
  "radio-solutions": {
    title: "Radio Solutions",
    description: "Pole-mounted protection for outdoor remote radio units (RRUs), with airflow and access to service connections.",
    products: [
      {
        title: "RRU Anti-Theft Cage",
        description: "A clamshell cage built to fit each radio model and secure it to the pole. The open frame allows airflow and gives technicians front access to the ports and optical module.",
        specs: [
          ["Fit", "Built for each RRU model"],
          ["Construction", "Powder-coated, corrosion-resistant steel"],
          ["Airflow", "Open round-bar frame"],
          ["Service access", "Front access to ports and optical module"],
          ["Installation", "Designed for installation without interrupting service"],
          ["Locking", "Two 4-digit locks in 304 stainless steel"],
        ],
      },
    ],
  },
  "smart-city": {
    title: "Smart City",
    description: "Outdoor enclosures that protect the power and equipment behind connected street infrastructure.",
    products: [
      {
        title: "Pole-Mounted Smart City Enclosure",
        description: "A compact, all-weather enclosure that mounts on a street pole and ventilates the equipment inside.",
        specs: [
          ["Mounting", "Street pole"],
          ["Installation", "Outdoor, all-weather design"],
          ["Cooling", "Ventilation fans"],
          ["Footprint", "Compact enclosure for street-level equipment"],
          ["Tamper detection", "Vibration sensors"],
          ["Ingress protection", "IP55"],
        ],
      },
      {
        title: "Anti-Theft Critical Equipment Cabinet",
        description: "A cabinet with six layers of reinforced construction for sites where critical equipment needs added physical protection.",
        specs: [
          ["Physical protection", "Drill, hammer and fire resistance"],
          ["Access control", "Smart lock"],
          ["Tamper detection", "Vibration sensors"],
          ["Ingress protection", "IP55"],
        ],
      },
    ],
  },
  fibers: {
    title: "Fibers",
    description: "Outdoor fiber distribution and termination cabinets for fiber-to-the-home (FTTH) networks.",
    products: [
      {
        title: "Cratus 144-Core FTTH Outdoor Cabinet",
        description: "A compact cabinet that organizes fiber termination and splicing in one enclosure. The steel housing and three-point lock protect the equipment in outdoor installations.",
        specs: [
          ["Termination capacity", "144 fiber cores"],
          ["Splice management", "6 dedicated splice trays"],
          ["Construction", "Powder-coated galvanized steel"],
          ["Locking", "Three-point lock"],
          ["Ingress protection", "IP65"],
          ["Installation", "Outdoor FTTH distribution"],
        ],
      },
    ],
  },
} satisfies Record<string, SolutionPageData>;
