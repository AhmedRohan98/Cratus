export type NavChild = {
  href: string;
  label: string;
  description?: string;
};

export type NavLink = {
  href: string;
  label: string;
  children?: readonly NavChild[];
};

export const cabinetSolutionLinks = [
  { href: "/cabinet-solutions", label: "Comprehensive Cabinets Solution", description: "Explore the full range of Cratus cabinets" },
  { href: "/cabinet-solutions/monitor", label: "Cratus MONITOR", description: "Live alerts and remote site management" },
  { href: "/cabinet-solutions/radio-solutions", label: "Radio Solutions", description: "Enclosures and mounts for radio sites and remote radio units" },
  { href: "/cabinet-solutions/smart-city", label: "Smart City", description: "Secure cabinets for connected public infrastructure" },
  { href: "/cabinet-solutions/fibers", label: "Fibers", description: "Fiber distribution and last-mile broadband" },
] as const satisfies readonly NavChild[];

export const navLinks: readonly NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/cabinet-solutions", label: "Our Solutions", children: cabinetSolutionLinks },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/updates", label: "Latest from Cratus" },
  { href: "/cratus-facility", label: "Cratus Facility" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Our Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/request-a-meeting", label: "Schedule a Meeting" },
] as const;

export const keyFigures = [
  { value: 9, suffix: "+", label: "Years of Experience" },
  { value: 99, suffix: "%", label: "Security Assurance" },
  { value: 15, suffix: "K+", label: "Cratus Protected Sites" },
  { value: 45, prefix: "$", suffix: " M", label: "Worth of Assets Secured" },
] as const;

export const reachFigures = [
  { value: 25, suffix: "+", label: "Projects Delivered" },
  { value: 9, suffix: "+", label: "Trusted Partners" },
  { value: 1, suffix: "", label: "Manufacturing Facilities" },
  { value: 2, suffix: "", label: "Global Offices" },
] as const;

export const facilityImages = [
  {
    src: "/facility/floor.jpg",
    alt: "Wide view of the Cratus manufacturing floor with cabinet assembly lines",
    caption: "Fabrication floor",
  },
  {
    src: "/facility/fabrication.jpg",
    alt: "Technicians welding and assembling Cratus cabinets on the production line",
    caption: "Precision fabrication",
  },
  {
    src: "/facility/tour.jpg",
    alt: "Leadership touring the Cratus manufacturing facility",
    caption: "Facility tour",
  },
] as const;

export const protectionFeatures = [
  {
    title: "Multi-Layered Protection",
    description:
      "Drill-resistant, flame-resistant construction with a triple-locking mechanism delivers maximum physical security.",
  },
  {
    title: "Smart Detection and Alarms",
    description:
      "Vibration alarms and torch sensors, integrated with NOC systems, raise instant alerts on any security breach.",
  },
  {
    title: "Real-Time Monitoring and Control",
    description:
      "Live alerts, remote diagnostics and automated reporting give complete visibility of every site.",
  },
] as const;

export const advancedCards = [
  {
    title: "Fortified Anti-Theft Design",
    description:
      "Drill-resistant, flame-proof and impact-resistant materials engineered for uncompromising security.",
    href: "/cabinet-solutions/safe",
  },
  {
    title: "Smart Intrusion Detection",
    description:
      "Vibration sensors, GPS tracking and hooter alarms detect and deter theft attempts in real time.",
    href: "/cabinet-solutions/safe",
  },
  {
    title: "Real-Time Monitoring",
    description:
      "Live system updates, remote diagnostics, instant alerts, maintenance tracking and custom reporting.",
    href: "/cabinet-solutions/monitor",
  },
] as const;

export const platformCards = [
  {
    name: "Cratus SAFE",
    description: "Six layers of theft protection.",
    href: "/cabinet-solutions/safe",
  },
  {
    name: "Cratus SECURE",
    description: "Vibration sensor, hooter, GPS and torch sensor.",
    href: "/cabinet-solutions/safe",
  },
  {
    name: "Cratus LOCK",
    description: "Keyless operation via NOC and mobile application.",
    href: "/cabinet-solutions/safe",
  },
  {
    name: "Cratus CLIMATE",
    description: "Temperature, humidity, flood and smoke sensors.",
    href: "/cabinet-solutions/safe",
  },
] as const;

export const cabinets = [
  {
    slug: "safe",
    name: "Cratus SAFE Anti-Theft",
    label: "Anti-Theft",
    tagline: "Six-layer theft protection for critical power assets.",
    description:
      "Drill-resistant and flame-proof materials, triple-locking, reinforced structure, vibration sensors, real-time alerts, hooter, torch sensor, keyless entry, and emergency exhaust.",
    image: "/cabinets/safe-antitheft.png",
    href: "/cabinet-solutions/safe",
  },
  {
    slug: "standard-battery",
    name: "Standard Battery Cabinet",
    label: "Battery",
    tagline: "Reliable backup power for seamless telecom operations.",
    description:
      "Durable GI sheet construction with a modular design, fire-retardant insulation, built-in HVAC, a compact footprint, and front access for simplified maintenance.",
    image: "/cabinets/standard-battery.png",
    href: "/cabinet-solutions",
  },
  {
    slug: "standard-power",
    name: "Standard Power Cabinet",
    label: "Power",
    tagline: "Efficient power distribution with built-in protection.",
    description:
      "High-efficiency power distribution with integrated surge protection, a scalable design, IP65 rating, long operational life, and remote monitoring support.",
    image: "/cabinets/standard-power.png",
    href: "/cabinet-solutions",
  },
  {
    slug: "stackable",
    name: "Stackable Cabinet",
    label: "Stackable",
    tagline: "Flexible, space-saving design that grows with your needs.",
    description:
      "Modular stacking for space efficiency, battery and equipment storage, expandable capacity, cable management, and quick installation or relocation.",
    image: "/cabinets/stackable.png",
    href: "/cabinet-solutions",
  },
  {
    slug: "prefabricated",
    name: "PreFabricated Cabinet",
    label: "PreFabricated",
    tagline: "Quick-deploy, weatherproof solution for any environment.",
    description:
      "Arrives fully assembled to reduce install time and labour, with customisable internals, integrated thermal management, and a robust design for remote and harsh sites.",
    image: "/cabinets/prefabricated.png",
    href: "/cabinet-solutions",
  },
  {
    slug: "ftth",
    name: "Fiber to The Home Cabinet",
    label: "FTTH",
    tagline: "Purpose-built fiber distribution for last-mile broadband.",
    description:
      "Outdoor street-side and premises enclosures for optical splitters, patch panels, and fiber termination. Weatherproof, anti-theft reinforced, and field-ready.",
    image: "/cabinets/ftth.png",
    href: "/cabinet-solutions",
  },
] as const;

export const services = [
  {
    title: "Custom Enclosure Engineering",
    description:
      "We design cabinets to your battery type, rectifier specs, footprint, and site conditions, from standard builds to fully bespoke armored systems.",
  },
  {
    title: "Manufacturing & Quality Assurance",
    description:
      "In-house fabrication with layered security construction, environmental sealing, and inspection protocols suited to outdoor critical infrastructure.",
  },
  {
    title: "Supply & Large-Scale Rollouts",
    description:
      "Frame-agreement delivery for multi-thousand unit deployments with operators and towercos across Pakistan and regional markets.",
  },
  {
    title: "Installation & Commissioning",
    description:
      "Field teams experienced in rapid outdoor installs with plug-and-play integration and minimal site downtime.",
  },
  {
    title: "Monitoring Integration",
    description:
      "Cratus MONITOR connects cabinets to NOC workflows with live alerts, remote lock control, analytics, and maintenance reporting.",
  },
  {
    title: "Lifecycle Support",
    description:
      "Ongoing configuration support, spare parts guidance, and partnership models built for multi-year operator relationships.",
  },
] as const;

export const projects = [
  {
    client: "Telenor Pakistan",
    logos: ["/partners/telenor.webp"],
    title: "Standard & Anti-Theft Battery Cabinets",
    status: "Active since 2019",
    brief:
      "Eight-year frame agreement for proprietary standard and anti-theft battery cabinet manufacturing, supply, and installation.",
    region: "Pakistan",
  },
  {
    client: "Jazz Pakistan",
    logos: ["/partners/jazz.webp"],
    title: "Anti-Theft Battery Cabinets",
    status: "Active since 2019",
    brief:
      "Seven-year frame agreement for supply and installation of proprietary anti-theft battery cabinets.",
    region: "Pakistan",
  },
  {
    client: "PTCL-Ufone Pakistan",
    logos: ["/partners/ptcl.webp", "/partners/ufone.webp"],
    title: "Anti-Theft Cabinets",
    status: "Active since 2022",
    brief:
      "Three-year frame agreement for supply and installation of proprietary theft-resistance cabinets.",
    region: "Pakistan",
  },
  {
    client: "Engro Enfrashare",
    logos: ["/partners/enfrashare.webp"],
    title: "Armored Battery & Power Cabinets",
    status: "Active since 2022",
    brief:
      "Four-year frame agreement for proprietary armored battery and power cabinet supply and installation.",
    region: "Pakistan",
  },
  {
    client: "edotco Pakistan",
    logos: ["/partners/edotco.webp"],
    title: "Armored Anti-Theft Cabinets",
    status: "Active",
    brief:
      "Seven-year frame agreement for proprietary armored battery and power cabinets.",
    region: "Pakistan",
  },
  {
    client: "Huawei Pakistan",
    logos: ["/partners/huawei.webp"],
    title: "Theft Resistance Cabinets",
    status: "Active",
    brief:
      "Two-year frame agreement for supply of proprietary theft-resistance cabinets.",
    region: "Pakistan",
  },
  {
    client: "Infralectric",
    logos: ["/partners/infralectric.webp"],
    title: "Anti-Theft Cabinets",
    status: "Active since 2022",
    brief:
      "Five-year frame agreement for proprietary theft-resistance cabinets.",
    region: "Pakistan",
  },
  {
    client: "REON Energy",
    logos: ["/partners/reon.webp"],
    title: "Standard & Anti-Theft Cabinets",
    status: "Active since 2022",
    brief:
      "Two-year frame agreement for standard and proprietary anti-theft battery cabinets.",
    region: "Pakistan",
  },
  {
    client: "ATL Pakistan",
    logos: ["/partners/atl.webp"],
    title: "Standard Battery & Power Cabinets",
    status: "Active since 2022",
    brief: "Supply of standard battery and power cabinets for critical sites.",
    region: "Pakistan",
  },
] as const;

export const partners = [
  "Telenor",
  "Jazz",
  "PTCL",
  "Engro Enfrashare",
  "edotco",
  "Huawei",
  "Infralectric",
  "REON Energy",
  "ATL",
] as const;

export const faqs = [
  {
    question: "Can Cratus products withstand extreme weather conditions?",
    answer:
      "Yes. Cratus cabinets are rated IP55 or above, resisting dust, water jets, and extreme temperatures for reliable performance in harsh outdoor environments.",
  },
  {
    question: "How does the vibration sensor work in case of theft attempts?",
    answer:
      "If unauthorized movement is detected, the vibration sensor triggers an alarm, sends alerts to the monitoring system, and can activate features such as geo-fencing and hooter alarms.",
  },
  {
    question: "Does Cratus require complex installation?",
    answer:
      "No. Our solutions are designed for plug-and-play integration, keeping installation efficient with minimal downtime.",
  },
  {
    question: "Can I customize security settings based on my needs?",
    answer:
      "Yes. Cratus systems support custom security configurations including access permissions, sensitivity levels, and integration with existing monitoring platforms.",
  },
  {
    question: "Is Cratus suitable for small businesses or only large enterprises?",
    answer:
      "Cratus solutions are scalable, from individual industrial sites to large-scale telecom and energy infrastructures.",
  },
  {
    question:
      "What is the difference between an anti-theft cabinet and a standard electrical cabinet?",
    answer:
      "A standard cabinet focuses on containment and environmental protection. An anti-theft cabinet adds physical hardening such as reinforced steel, drill-resistant panels, and multi-point locks, plus electronic detection such as vibration sensors and alarms. Cratus combines both in one enclosure.",
  },
  {
    question: "Are Cratus anti-theft cabinets suitable for outdoor use?",
    answer:
      "Yes. Armored cabinets are rated IP55 or above and field-tested for extreme heat, humidity, and direct weather exposure.",
  },
  {
    question: "Can I customise the size and configuration of an anti-theft cabinet?",
    answer:
      "Absolutely. Share your battery type, rectifier specifications, and site requirements. We manufacture to custom dimensions and internal layouts.",
  },
  {
    question: "How quickly can anti-theft cabinets be installed?",
    answer:
      "Our field teams support large-scale rollouts and have completed multi-thousand unit deployments with leading telecom operators across Pakistan.",
  },
  {
    question: "Who is Cratus and where do you operate?",
    answer:
      "Cratus is a cabinet manufacturer and critical infrastructure protection company with a UK commercial presence and manufacturing operations in Islamabad, serving telecom, energy, and industrial deployments regionally and worldwide.",
  },
] as const;

export const values = [
  {
    title: "Engineered Security",
    description:
      "Physical hardening and intelligent detection designed together, not bolted on as an afterthought.",
  },
  {
    title: "Field-Proven Delivery",
    description:
      "Multi-year frame agreements and large outdoor rollouts with the region’s leading operators.",
  },
  {
    title: "Partnership at Scale",
    description:
      "From bespoke engineering to monitoring integration, we build lasting operator relationships.",
  },
] as const;

export const offices = [
  {
    region: "United Kingdom",
    address: "The Porter Building, Brunel Way, SL1 1FQ, United Kingdom",
  },
  {
    region: "Pakistan",
    address: "Plot 205, Korang Road, Industrial Area, I-10/3, Islamabad",
  },
] as const;

export const contactEmail = "Info@cratus.uk";

export type TeamMember = {
  id: string;
  name: string;
  portrait?: string;
  role: string;
  bio: string;
  featured: boolean;
  socials?: {
    linkedin?: string;
    x?: string;
    facebook?: string;
    instagram?: string;
  };
};

/** Leadership team shown on Meet the Team. */
export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Adnan S.",
    portrait: "/team/adnan-s.jpg",
    role: "Co-Founder and CEO",
    bio: "Leads Cratus strategy, partnerships, and growth across manufacturing and critical infrastructure protection.",
    featured: true,
    socials: { linkedin: "https://www.linkedin.com/in/adnan-s-74652365/" },
  },
  {
    id: "2",
    name: "Majid Hussain Sheikh",
    portrait: "/team/majid-hussain-sheikh.jpg",
    role: "COO",
    bio: "Owns day-to-day operations, manufacturing throughput, and delivery of large-scale cabinet programmes.",
    featured: true,
    socials: { linkedin: "https://www.linkedin.com/in/majid-hussain-sheikh/" },
  },
  {
    id: "3",
    name: "Junaid Aslam Khan",
    portrait: "/team/junaid-aslam-khan.jpg",
    role: "CCO",
    bio: "Drives commercial strategy, operator relationships, and multi-year frame agreements with infrastructure partners.",
    featured: true,
    socials: { linkedin: "https://www.linkedin.com/in/junaidaslamkhan/" },
  },
  {
    id: "4",
    name: "Farhan Mehdi",
    portrait: "/team/farhan-mehdi.jpg",
    role: "VP - Products & Innovation",
    bio: "Shapes the Cratus product platform, from enclosure systems to monitoring and security innovation.",
    featured: true,
    socials: { linkedin: "https://www.linkedin.com/in/farhan-mehdi-7b8405295/" },
  },
  {
    id: "5",
    name: "Muhammad Salman Afzal Khan",
    portrait: "/team/muhammad-salman-afzal-khan.jpg",
    role: "VP Growth - MENA",
    bio: "Leads market expansion and partner growth across the Middle East and North Africa.",
    featured: true,
    socials: { linkedin: "https://www.linkedin.com/in/muhammadsalmanafzalkhan/" },
  },
  {
    id: "6",
    name: "Salman Khalili",
    portrait: "/team/salman-khalili.jpg",
    role: "SVP - Commercial & Business Growth",
    bio: "Builds commercial pipelines and business growth across telecom, energy, and industrial accounts.",
    featured: true,
    socials: { linkedin: "https://www.linkedin.com/in/salman-khalili-a79191161/" },
  },
  {
    id: "7",
    name: "Hammad Rabbani",
    portrait: "/team/hammad-rabbani.jpg",
    role: "Director Finance",
    bio: "Oversees financial planning, controls, and commercial discipline across Cratus operations.",
    featured: true,
    socials: { linkedin: "https://www.linkedin.com/in/hammad-rabbani-fca-1a93a815/" },
  },
];
