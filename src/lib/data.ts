export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/cabinet-solutions", label: "Cabinet Solutions" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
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
    slug: "standard-battery",
    name: "Standard Battery Cabinet",
    tagline: "Reliable backup power for seamless telecom operations.",
    description:
      "Durable GI sheet construction with a modular design, fire-retardant insulation, built-in HVAC, a compact footprint, and front access for simplified maintenance.",
  },
  {
    slug: "standard-power",
    name: "Standard Power Cabinet",
    tagline: "Efficient power distribution with built-in protection.",
    description:
      "High-efficiency power distribution with integrated surge protection, a scalable design, IP65 rating, long operational life, and remote monitoring support.",
  },
  {
    slug: "stackable",
    name: "Stackable Cabinet",
    tagline: "Flexible, space-saving design that grows with your needs.",
    description:
      "Modular stacking for space efficiency, battery and equipment storage, expandable capacity, cable management, and quick installation or relocation.",
  },
  {
    slug: "prefabricated",
    name: "PreFabricated Cabinet",
    tagline: "Quick-deploy, weatherproof solution for any environment.",
    description:
      "Arrives fully assembled to reduce install time and labour, with customisable internals, integrated thermal management, and a robust design for remote and harsh sites.",
  },
  {
    slug: "ftth",
    name: "Fiber to The Home Cabinet",
    tagline: "Purpose-built fiber distribution for last-mile broadband.",
    description:
      "Outdoor street-side and premises enclosures for optical splitters, patch panels, and fiber termination — weatherproof, anti-theft reinforced, and field-ready.",
  },
  {
    slug: "safe",
    name: "Cratus SAFE Anti-Theft",
    tagline: "Six-layer theft protection for critical power assets.",
    description:
      "Drill-resistant and flame-proof materials, triple-locking, reinforced structure, vibration sensors, real-time alerts, hooter, torch sensor, keyless entry, and emergency exhaust.",
  },
] as const;

export const services = [
  {
    title: "Custom Enclosure Engineering",
    description:
      "We design cabinets to your battery type, rectifier specs, footprint, and site conditions — from standard builds to fully bespoke armored systems.",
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
    title: "Standard & Anti-Theft Battery Cabinets",
    status: "2019 – Active",
    brief:
      "Eight-year frame agreement for proprietary standard and anti-theft battery cabinet manufacturing, supply, and installation.",
    region: "Pakistan",
  },
  {
    client: "Jazz Pakistan",
    title: "Anti-Theft Battery Cabinets",
    status: "2019 – Active",
    brief:
      "Seven-year frame agreement for supply and installation of proprietary anti-theft battery cabinets.",
    region: "Pakistan",
  },
  {
    client: "PTCL–Ufone Pakistan",
    title: "Anti-Theft Cabinets",
    status: "2022 – Active",
    brief:
      "Three-year frame agreement for supply and installation of proprietary theft-resistance cabinets.",
    region: "Pakistan",
  },
  {
    client: "Engro Enfrashare",
    title: "Armored Battery & Power Cabinets",
    status: "2022 – Active",
    brief:
      "Four-year frame agreement for proprietary armored battery and power cabinet supply and installation.",
    region: "Pakistan",
  },
  {
    client: "edotco Pakistan",
    title: "Armored Anti-Theft Cabinets",
    status: "Active",
    brief:
      "Seven-year frame agreement for proprietary armored battery and power cabinets.",
    region: "Pakistan",
  },
  {
    client: "Huawei Pakistan",
    title: "Theft Resistance Cabinets",
    status: "Active",
    brief:
      "Two-year frame agreement for supply of proprietary theft-resistance cabinets.",
    region: "Pakistan",
  },
  {
    client: "Infralectric",
    title: "Anti-Theft Cabinets",
    status: "2022 – Active",
    brief:
      "Five-year frame agreement for proprietary theft-resistance cabinets.",
    region: "Pakistan",
  },
  {
    client: "REON Energy",
    title: "Standard & Anti-Theft Cabinets",
    status: "2022 – Active",
    brief:
      "Two-year frame agreement for standard and proprietary anti-theft battery cabinets.",
    region: "Pakistan",
  },
  {
    client: "ATL Pakistan",
    title: "Standard Battery & Power Cabinets",
    status: "2022 – Active",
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
      "Yes. Cratus systems support custom security configurations — access permissions, sensitivity levels, and integration with existing monitoring platforms.",
  },
  {
    question: "Is Cratus suitable for small businesses or only large enterprises?",
    answer:
      "Cratus solutions are scalable — from individual industrial sites to large-scale telecom and energy infrastructures.",
  },
  {
    question:
      "What is the difference between an anti-theft cabinet and a standard electrical cabinet?",
    answer:
      "A standard cabinet focuses on containment and environmental protection. An anti-theft cabinet adds physical hardening — reinforced steel, drill-resistant panels, multi-point locks — plus electronic detection such as vibration sensors and alarms. Cratus combines both in one enclosure.",
  },
  {
    question: "Are Cratus anti-theft cabinets suitable for outdoor use?",
    answer:
      "Yes. Armored cabinets are rated IP55 or above and field-tested for extreme heat, humidity, and direct weather exposure.",
  },
  {
    question: "Can I customise the size and configuration of an anti-theft cabinet?",
    answer:
      "Absolutely. Share your battery type, rectifier specifications, and site requirements — we manufacture to custom dimensions and internal layouts.",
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
      "Physical hardening and intelligent detection designed together — not bolted on as an afterthought.",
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
