export type Lens = 'research' | 'practice';

export type ProjectTag =
  | 'All'
  | 'Dam safety'
  | 'Flood and river'
  | 'Urban drainage'
  | 'Water allocation'
  | 'Groundwater'
  | 'Digital';

export interface RoleSummary {
  title: string;
  organization: string;
  badge?: string;
}

export interface MetricItem {
  value: string;
  label: string;
  note?: string;
}

export interface LeadershipVenture {
  name: string;
  role: string;
  url?: string;
  badge?: string;
  description?: string;
  highlights?: { label: string; text: string }[];
  note?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  details: string[];
  emphasis: 'research' | 'practice' | 'both';
}

export interface FlagshipProject {
  id: string;
  title: string;
  context: string;
  tags: Exclude<ProjectTag, 'All'>[];
  tools?: string;
  challenge: string;
  approach: string;
  outcome: string;
  researchPriority: number;
  practicePriority: number;
}

export interface DigitalTool {
  id: string;
  name: string;
  category: string;
  description: string;
  url?: string;
  urlLabel?: string;
  visualType: 'calculator' | 'flood' | 'reservoir' | 'geoenergy' | 'corporate';
}

export interface GrantItem {
  period: string;
  role: string;
  title: string;
  funder: string;
  reference?: string;
}

export interface PublicationItem {
  number: number;
  citation: string;
  journalOrVenue?: string;
  year: string;
}

export interface SkillGroup {
  category: string;
  items: string;
  note?: string;
}

export interface ReferenceItem {
  name: string;
  affiliation: string;
}

export const SITE = {
  name: 'Dr. Akbar Karimi',
  brandMark: 'Akbar Karimi',
  eyebrow: 'Water Resources & Hydraulic Engineer · Muscat, Oman',
  canonicalUrl: 'https://akbar-karimi.netlify.app/',
  portraitSrc: '/assets/aistudio/Dr_Akbar_Image_1_8b528c7c.jpg',
  portraitAlt: 'Dr. Akbar Karimi',
  portraitTitle: 'Dr. Akbar Karimi - Water Resources & Civil Engineer',
  cvUrl: '/Dr-Akbar-Karimi-CV.pdf',
  email: 'Dr.akbar.karimi1978@gmail.com',
  formRecipientEmail: 'erajkarimi@gmail.com',
  web3FormsAccessKey: 'c565d208-74fd-44d4-9e84-4977c4643ccd',
  phoneDisplay: '+968 9117 5743',
  phoneHref: 'tel:+96891175743',
  linkedInUrl: 'https://www.linkedin.com/in/akbar-karimi-5997981b6',
  // Set once final ResearchGate profile URL is supplied. Leaving empty avoids dead links.
  researchGateUrl: '',
  googleScholarUrl: 'https://scholar.google.com/citations?user=fbmaOb8AAAAJ',
  lastUpdated: 'December 2026',
  currentYear: 2026,
};

export const HERO_ROLES: RoleSummary[] = [
  {
    title: 'General Manager',
    organization: 'AlDhafer International',
  },
  {
    title: 'Board Member',
    organization: 'Modern Blue Horizon International',
  },
  {
    title: 'Head, School of Water Resources',
    organization: 'Details to be announced',
    badge: 'Coming soon',
  },
];

export const LENS_LABELS: Record<Lens, string> = {
  research: 'Research & Education',
  practice: 'Engineering & Management',
};

export const HERO_SUBLINES: Record<Lens, string> = {
  research:
    'PhD water resources engineer and academic: 27 peer-reviewed papers, two national research grants as Principal Investigator, 20+ years across Oman, Iran and Iraq.',
  practice:
    '20+ years delivering dam safety, flood, river and reservoir engineering, now leading a technical services company in Oman.',
};

export const CREDENTIALS_LIST: string[] = [
  'PhD, Sharif University of Technology',
  'Engineers Australia Professional Engineer (Washington Accord)',
  'EngNZ CPEng eligible via mutual recognition',
  'TRC / Sultan Qaboos Research Award 2019',
];

export const KEY_METRICS: MetricItem[] = [
  { value: '27', label: 'Journal papers', note: 'Peer-reviewed' },
  { value: '524', label: 'Citations', note: 'Google Scholar, May 2026' },
  { value: '12 / 13', label: 'h-index / i10-index', note: 'Google Scholar, May 2026' },
  { value: '11', label: 'Funded projects', note: '2 as Principal Investigator' },
  { value: '20+', label: 'Years experience', note: 'Iran, Oman & Iraq' },
  { value: '35+', label: 'Regional projects', note: 'Golestan, Iran' },
  { value: '40+', label: 'Capstone projects', note: 'Supervised' },
  { value: '4', label: 'MSc theses', note: 'Supervised' },
];

export const ABOUT = {
  opening:
    'Senior water resources engineer and academic with a PhD from Sharif University of Technology and over 20 years of international experience across hydrology, hydraulics, water quality, wastewater treatment, reservoir engineering and the water-energy-food nexus in Iran, Oman and Iraq.',
  research:
    '27 peer-reviewed journal papers and 15 conference papers; Principal Investigator on two national TRC grants in Oman, including a multi-dam pumped-storage study published in Energy Conversion and Management (Elsevier, 2026); Co-Investigator on nine further funded projects; twelve years of curriculum leadership at NUST Oman; 4 MSc theses supervised; TRC / Sultan Qaboos Research and Innovation Award in Water Sciences (2019).',
  practice:
    'Delivery across hydrological investigation, flood and dam-safety analysis, river engineering, urban drainage and sewer design, wastewater treatment process design, groundwater and seawater-intrusion management and multi-reservoir allocation; technical leadership of a USD 600,000–700,000 tank-calibration programme for Shell Oman, OmanOil and Al Maha, including leading the client presentations that secured two of those contracts (2018 and 2020; the Al Maha contract runs through 2027).',
  background:
    'Born in Shiraz, Iran, Dr. Akbar Karimi has lived across several neighborhoods in Shiraz (Qavami Area, Zerehi Street, Havaboard Area, Istgah 1, and Motahari Boulevard) and studied at Shiraz University and Sharif University of Technology. He also lived in Tehran (Roodaki Area, Navvab, and Pounak) before residing and working in Muscat, Oman (Al Hail and Al Khoudh).',
};

export const LEADERSHIP_VENTURES: LeadershipVenture[] = [
  {
    name: 'AlDhafer International',
    role: 'General Manager',
    url: 'https://aldhaferinternational.com',
    description:
      'Tank calibration (Dover-authorised), automatic tank gauge (ATG) and fuel-station services across 200+ stations. Recent work includes AI for smart fuel inventory, fuel-station network planning and risk assessment.',
  },
  {
    name: 'Modern Blue Horizon International',
    role: 'Board Member',
    description:
      'Managing company relations, business administration and business development.',
  },
  {
    name: 'School of Water Resources',
    role: 'Head',
    badge: 'Coming soon',
    highlights: [
      {
        label: 'Strategy',
        text: 'Implementing a 3-year plan focused on AI-driven climate resilience and circular water systems.',
      },
      {
        label: 'Leadership',
        text: 'Overseeing curriculum modernization, faculty development, and Washington Accord accreditation.',
      },
      {
        label: 'Innovation',
        text: 'Bridging academia and industry through commercialized AI tools and entrepreneurial partnerships.',
      },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'aldhafer-gm',
    period: 'Present (earlier role 2016–prior)',
    title: 'General Manager',
    organization: 'AlDhafer International',
    location: 'Muscat',
    details: [
      'Leading tank calibration (Dover-authorised), automatic tank gauge (ATG) and fuel-station services across 200+ stations, plus AI for smart fuel inventory, network planning and risk assessment.',
      'Earlier role: Technical Advisor (Industry-Academia Liaison), from 2016 — introduced 3D laser scanning (DOVER FS) to the calibration workflow and applied GEO5/GeoStudio to diagnose groundwater-soil-tank interaction at a coastal site.',
    ],
    emphasis: 'practice',
  },
  {
    id: 'nust-ap',
    period: 'Feb 2021 – Aug 2026',
    title: 'Assistant Professor & Principal Investigator',
    organization: 'NUST Caledonian Campus',
    location: 'Muscat',
    details: [
      'PI on two TRC grants; led a physical hydraulic modelling laboratory for multi-dam pumped-storage research; supervised 40+ capstone projects.',
      'Chair, Biosafety & Ethics Committee (2020–2026); Coordinator, Internal Scrutiny (QA) Committee (2019–2026).',
    ],
    emphasis: 'research',
  },
  {
    id: 'nust-lecturer',
    period: '2014 – Feb 2021',
    title: 'Lecturer',
    organization: 'NUST',
    location: 'Muscat',
    details: [
      'Taught hydraulics, water resources, fluid mechanics, wastewater treatment and surveying; created the Wadi Dayqah Dam capstone framework.',
      'Recipient of the TRC / Sultan Qaboos Research and Innovation Award in Water Sciences (March 2019).',
    ],
    emphasis: 'research',
  },
  {
    id: 'unesco-sudan',
    period: '2019 – 2021',
    title: 'Co-Supervisor (part-time)',
    organization: 'UNESCO Chair in Water Resources, Omdurman Islamic University',
    location: 'Sudan',
    details: [
      'Co-supervised research on Roseires and Sennar reservoir operation on the Blue Nile, resulting in 3 peer-reviewed journal and conference outputs.',
    ],
    emphasis: 'research',
  },
  {
    id: 'artelia-oman',
    period: 'Feb – May 2017',
    title: 'Specialist Hydraulic Consultant',
    organization: 'ARTELIA Oman (formerly SOGREAH)',
    location: 'Muscat',
    details: [
      'Independent hydraulic design review of Wadi Dayqah Dam (100 MCM), flood routing and dam-break modelling, and spillway validation under PMF conditions.',
    ],
    emphasis: 'practice',
  },
  {
    id: 'squ-postdoc',
    period: '2013 – 2014',
    title: 'Post-doctoral Research Fellow',
    organization: 'Sultan Qaboos University',
    location: 'Muscat',
    details: [
      'Developed a coupled SEAWAT–GAMS optimisation model (with Prof. Kaveh Madani) for seawater intrusion management in the Al-Batinah coastal aquifer.',
    ],
    emphasis: 'research',
  },
  {
    id: 'sharif-visiting',
    period: '2011 – 2013',
    title: 'Visiting Professor',
    organization: 'Sharif University of Technology (Kish Island campus)',
    location: 'Iran',
    details: [
      'Delivered graduate-level instruction in water resources engineering and systems modelling.',
    ],
    emphasis: 'research',
  },
  {
    id: 'abran-kirkuk',
    period: '2011 – 2013',
    title: 'Water Resources Engineer / Hydraulic Modeler',
    organization: 'ABRAN Consulting Engineers',
    location: 'Tehran / Kirkuk',
    details: [
      'Stormwater and combined-sewer design for Kirkuk (2,000 km² catchment) and Al-Khasa River engineering.',
    ],
    emphasis: 'practice',
  },
  {
    id: 'iau-ap',
    period: '2006 – 2013',
    title: 'Assistant Professor',
    organization: 'Islamic Azad University (East-Tehran)',
    location: 'Tehran',
    details: [
      'Taught 12 undergraduate modules, supervised 4 MSc theses and served as Co-Investigator on 6 funded grants.',
    ],
    emphasis: 'research',
  },
  {
    id: 'abfa-shiraz',
    period: '2012 – 2013',
    title: 'Project Leader / Strategic Water Resources Consultant',
    organization: 'ABFA Water and Wastewater Company',
    location: 'Shiraz',
    details: [
      'Emergency planning for a 300 km water transmission corridor.',
    ],
    emphasis: 'practice',
  },
  {
    id: 'saze-pardazi',
    period: '2011 – 2012',
    title: 'Water Resources Engineer',
    organization: 'SAZE-PARDAZI Consulting Engineers',
    location: 'Qazvin',
    details: [
      'Water-supply design and geotechnical redesign for Barajin Forest Park.',
    ],
    emphasis: 'practice',
  },
  {
    id: 'karkheh-copi',
    period: '2011 – 2012',
    title: 'Research Co-PI & Optimisation Specialist (part-time)',
    organization: 'Ministry of Energy / Tehran University / IAU',
    location: 'Iran',
    details: [
      'Multi-reservoir dam scheduling across the Karkheh Basin (42 dams, 6 provinces).',
    ],
    emphasis: 'both',
  },
  {
    id: 'shaloodehkhak',
    period: '2008 – 2014',
    title: 'Water Resources Engineer',
    organization: 'Shaloodehkhak Consulting Engineers',
    location: 'Golestan',
    details: [
      'Delivered 35 irrigation, flood-control and hydraulic infrastructure projects, and geo-risk assessment of a 500 km gas pipeline.',
    ],
    emphasis: 'practice',
  },
  {
    id: 'ministry-energy',
    period: '2004 – 2006',
    title: 'Water Allocation Modeller',
    organization: 'Water Planning Bureau, Iran Ministry of Energy',
    location: 'Tehran',
    details: [
      'Developed the Karkheh Basin water allocation model that fed Iran’s Fourth Five-Year Development Plan.',
    ],
    emphasis: 'both',
  },
];

export const PROJECT_TAGS: ProjectTag[] = [
  'All',
  'Dam safety',
  'Flood and river',
  'Urban drainage',
  'Water allocation',
  'Groundwater',
  'Digital',
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'wadi-dayqah-review',
    title: 'Wadi Dayqah Dam — design review and dam-safety validation',
    context: 'ARTELIA Oman · 2017',
    tags: ['Dam safety', 'Flood and river'],
    tools: 'HEC-HMS, HEC-RAS, ArcGIS',
    challenge:
      'Independent verification of hydraulic design and spillway safety for a 100 MCM arid-region dam under extreme flood conditions.',
    approach:
      'Conducted flood routing, dam-break modelling and spillway validation under Probable Maximum Flood (PMF) conditions.',
    outcome:
      'Spillway safety confirmed under PMF conditions; findings fed a TRC research grant and a 2026 Elsevier journal paper.',
    researchPriority: 2,
    practicePriority: 1,
  },
  {
    id: 'wadi-dayqah-psh',
    title: 'Wadi Dayqah multi-dam pumped-storage system',
    context: 'NUST Oman (PI) · 2021–2022',
    tags: ['Dam safety', 'Water allocation'],
    tools: 'EPANET, GAMS, WEAP, physical hydraulic model',
    challenge:
      'Evaluate energy arbitrage and water-supply reliability through a multi-dam pumped-storage configuration in an arid catchment.',
    approach:
      'Constructed a geometrically scaled physical 4-dam hydraulic model and derived optimal rule curves using EPANET, GAMS and WEAP.',
    outcome:
      'Lead-author publication in Energy Conversion and Management, 356, 121283 (2026).',
    researchPriority: 1,
    practicePriority: 4,
  },
  {
    id: 'kirkuk-drainage',
    title: 'Kirkuk urban stormwater, sewer and river engineering',
    context: 'ABRAN Consulting Engineers · 2011–2013',
    tags: ['Urban drainage', 'Flood and river'],
    tools: 'SWMM, HEC-RAS, Civil 3D, SewerCAD',
    challenge:
      'Master stormwater drainage, combined-sewer design and river engineering across a 2,000 km² catchment in Kirkuk, Iraq.',
    approach:
      'Integrated hydrological and hydraulic modelling for 2–50 year design floods, Al-Khasa River scour analysis and bank-protection design.',
    outcome:
      'Completed flood, scour and bank-protection designs; the wastewater-plant component was deferred when security conditions ended the project in 2012.',
    researchPriority: 8,
    practicePriority: 2,
  },
  {
    id: 'golestan-35',
    title: 'Golestan Province: 35 irrigation and hydraulic projects',
    context: 'Shaloodehkhak Consulting Engineers · 2008–2014',
    tags: ['Flood and river', 'Water allocation'],
    tools: 'HEC-RAS, HEC-HMS, ArcGIS',
    challenge:
      'Diverse flood-control, irrigation and hydraulic infrastructure requirements across river basins in Golestan Province, Iran.',
    approach:
      'Delivered hydrological and hydraulic design studies across 35 regional infrastructure commissions.',
    outcome:
      'Completed all 35 projects, including HEC-RAS analysis that led the Ministry of Education to reallocate an at-risk school site.',
    researchPriority: 9,
    practicePriority: 3,
  },
  {
    id: 'gas-pipeline-georisk',
    title: 'Northern Iran 500 km gas pipeline geo-risk assessment',
    context: 'Shaloodehkhak Consulting Engineers · 2009–2011',
    tags: ['Flood and river'],
    tools: 'ArcGIS',
    challenge:
      'Assess hydrologic and geotechnical hazards affecting a 500 km energy transmission corridor.',
    approach:
      'Built spatial hazard mapping and prioritisation criteria in ArcGIS across stream crossings and terrain zones.',
    outcome:
      'Delivered an ArcGIS risk map and remediation programme adopted for retrofitting.',
    researchPriority: 7,
    practicePriority: 5,
  },
  {
    id: 'karkheh-basin',
    title: 'Karkheh Basin multi-reservoir allocation',
    context: 'Iran Ministry of Energy / Co-PI · 2004–2006, 2011–2012',
    tags: ['Water allocation'],
    tools: 'GAMS, FEWREM',
    challenge:
      'Coordinate long-term allocation and dam scheduling across 42 dams, 6 provinces and 15,000 MCM of water resources.',
    approach:
      'Formulated basin-scale optimisation models in GAMS and the finite-element hydro-planning framework FEWREM.',
    outcome:
      'Allocation outputs directly fed Iran’s Fourth Five-Year Development Plan.',
    researchPriority: 3,
    practicePriority: 6,
  },
  {
    id: 'blue-nile',
    title: 'Blue Nile (Roseires and Sennar) reservoir operation',
    context: 'UNESCO Chair Co-Supervision, Sudan · 2019–2021',
    tags: ['Water allocation', 'Dam safety'],
    challenge:
      'Coordinate two reservoirs in series to balance hydropower generation and multipurpose water-supply demands.',
    approach:
      'Developed optimisation-based operating rule curves and release limits through part-time graduate co-supervision.',
    outcome:
      'Produced 3 peer-reviewed journal and conference publications.',
    researchPriority: 5,
    practicePriority: 8,
  },
  {
    id: 'al-batinah',
    title: 'Al-Batinah coastal aquifer seawater-intrusion management',
    context: 'Sultan Qaboos University (Post-doc) · 2013–2014',
    tags: ['Groundwater', 'Water allocation'],
    tools: 'SEAWAT, GAMS, Visual Basic',
    challenge:
      'Manage coastal seawater intrusion and agricultural pumping sustainability in an arid Omani aquifer.',
    approach:
      'Coupled variable-density groundwater simulation (SEAWAT) with optimisation (GAMS) to evaluate intervention scenarios.',
    outcome:
      'Published in Arabian Journal of Geosciences (2016) and presented at IEEE SMC 2014.',
    researchPriority: 4,
    practicePriority: 9,
  },
  {
    id: 'aldhafer-tank-advisory',
    title: 'AlDhafer tank-calibration technical advisory',
    context: 'AlDhafer International · 2016–present',
    tags: ['Groundwater', 'Digital'],
    tools: 'DOVER FS 3D laser scanning, GEO5, GeoStudio',
    challenge:
      'Modernise storage-tank calibration workflows and diagnose coastal subsurface tank-soil-groundwater interaction.',
    approach:
      'Introduced 3D laser scanning (DOVER FS) into calibration practice and applied GEO5/GeoStudio numerical diagnostics.',
    outcome:
      'Technical leadership supporting a USD 600,000–700,000 calibration programme for Shell Oman, OmanOil and Al Maha (Al Maha contract through 2027).',
    researchPriority: 6,
    practicePriority: 7,
  },
];

export const DIGITAL_TOOLS: DigitalTool[] = [
  {
    id: 'aquacalcs',
    name: 'AquaCalcs',
    category: 'Personal project',
    description:
      'Free public calculator suite for water-resources, civil and environmental engineering.',
    url: 'https://aquacalcs.onhercules.app',
    urlLabel: 'Open AquaCalcs',
    visualType: 'calculator',
  },
  {
    id: 'brisbane-flood',
    name: 'Flood-Resilient Homes Brisbane',
    category: 'Personal project',
    description:
      'Cloud app (Google Cloud Run / Python) combining Bureau of Meteorology forecast feeds, Gemini AI image processing and cost-benefit flood-mitigation analysis.',
    url: 'https://brisbanehomeplanner.onhercules.app',
    urlLabel: 'Open application',
    visualType: 'flood',
  },
  {
    id: 'aqua-ai',
    name: 'Aqua-AI: Reservoir Quality Forecaster',
    category: 'Client work, AlDhafer International',
    description:
      'Machine-learning web app that predicts reservoir water-quality parameters (eutrophication, thermal stratification, nutrient cycling).',
    visualType: 'reservoir',
  },
  {
    id: 'geoenergy-planner',
    name: 'GeoEnergy Planner',
    category: 'Client work, AlDhafer International',
    description: 'Planning tool built for AlDhafer International.',
    visualType: 'geoenergy',
  },
  {
    id: 'aldhafer-site',
    name: 'aldhaferinternational.com',
    category: 'Company website',
    description:
      'Corporate website for AlDhafer International, covering tank calibration, ATG and fuel-station services in Oman.',
    url: 'https://aldhaferinternational.com',
    urlLabel: 'Visit website',
    visualType: 'corporate',
  },
];

export const EARLIER_SOFTWARE = [
  {
    name: 'FEWREM',
    description:
      'Hydro-planning software funded by Iran’s Ministry of Energy; applied in the Karkheh Basin and Iran’s Fourth Five-Year Development Plan.',
  },
  {
    name: 'SEAWAT–GAMS–Visual Basic tool',
    description:
      'Coupled simulation–optimisation tool developed for coastal aquifer seawater-intrusion assessment.',
  },
];

export const FUNDED_GRANTS: GrantItem[] = [
  {
    period: '2021–2022',
    role: 'Principal Investigator',
    title: 'Wadi Dayqah Dam as a Mega Battery and Renewable Energy Resource for Oman',
    funder: 'TRC-RG (MOHERI Oman)',
    reference: 'MOHERI/BFP/RGP/EI/21/337',
  },
  {
    period: '2020–2021',
    role: 'Principal Investigator',
    title: 'Novel Fouling-Resistant Membrane for Wastewater Treatment',
    funder: 'TRC-URG (MOHERI Oman)',
    reference: 'MOHERI/BFP/URG/EBR/20/148',
  },
  {
    period: '2006–2014',
    role: 'Co-Investigator (9 projects)',
    title:
      'Nine funded research projects covering conjunctive surface–groundwater use, reservoir operation, groundwater monitoring and basin water allocation',
    funder: 'Iran Ministry of Energy / WRMC & Islamic Azad University',
  },
];

export const CONCEPT_PAPER = {
  title: 'Re-Engineering Water Bankruptcy',
  subtitle: 'A Multi-Layer, Multi-Period (MLMP) framework using a Deficit Business Model (DBM)',
  author: 'Dr. Akbar Karimi',
  doi: '10.13140/RG.2.2.10222.78400',
  doiUrl: 'https://doi.org/10.13140/RG.2.2.10222.78400',
  note: 'Concept paper proposing a conceptual framework. It outlines how layered, multi-period deficit governance and accounting could be structured in water-stressed systems. This work is presented as a proposal rather than a field-tested or adopted methodology.',
};

export const TEACHING_MODULES = [
  {
    module: 'Advanced Wastewater Treatment',
    notes: 'Module leadership & process design fundamentals',
  },
  {
    module: 'Water Resources Engineering',
    notes: 'Hydrology, reservoir planning & allocation systems',
  },
  {
    module: 'Hydraulics and Lab',
    notes: 'Open-channel, pipe flow & physical hydraulic modelling',
  },
  {
    module: 'Fluid Mechanics',
    notes: 'Core undergraduate engineering instruction',
  },
  {
    module: 'Land Surveying',
    notes: 'Field instrumentation & civil spatial data',
  },
  {
    module: 'Research Methodology',
    notes: 'Proposal framing, scientific writing & ethics',
  },
  {
    module: 'Capstone Supervision',
    notes: '40+ projects supervised; created the Wadi Dayqah Dam capstone framework',
  },
];

export const PROFESSIONAL_TRAINING = [
  {
    year: '2021, 2023',
    course: 'QGIS Training',
    client: 'Royal Navy of Oman',
  },
  {
    year: '2022',
    course: 'Water Quality & Disinfection By-Products',
    client: 'Nama Water',
  },
  {
    year: '2011',
    course: 'ArcGIS Course',
    client: 'Gorgan, Iran',
  },
];

export const JOURNAL_ARTICLES: PublicationItem[] = [
  {
    number: 1,
    year: '2026',
    citation:
      'Karimi A., Nikoo M.R., Hoseini Karani M.M., Al-Saadi S., Habibi K. (2026). Hydro-economic optimisation of a novel multi-dam pumped-storage system for energy arbitrage and water-supply reliability in arid regions. Energy Conversion and Management, 356, 121283.',
  },
  {
    number: 2,
    year: '2021',
    citation:
      'Saad Omer T., Ahmed S., Karimi A. (2021). Optimal operation of multipurpose reservoirs in series: Roseires and Sennar case study. Land Reclamation and Water Management, (2), 5-23.',
  },
  {
    number: 3,
    year: '2021',
    citation:
      'Saad Omer T., Ahmed S.E., Karimi A. (2021). Value of reservoir operation coordinating in hydropower enhancement for Roseires and Sennar dam system in Sudan. Current Trends in Civil & Structural Engineering, 8(1).',
  },
  {
    number: 4,
    year: '2020',
    citation:
      'Torabi Haghighi A., Sadegh M., Behrooz-Koohenjani S., Hekmatzadeh A.A., Karimi A., Kløve B. (2020). The mirage water concept and index-based approach to quantify causes of hydrological changes in semi-arid regions. Hydrological Sciences Journal.',
  },
  {
    number: 5,
    year: '2019',
    citation:
      'Nikoo M.R., Karimi A., Kerachian R., Govahi K. (2019). Optimum operation of reservoirs in Karkheh Basin considering non-integrated development and climate change. Iranian Journal of Science and Technology, Transactions of Civil Engineering.',
  },
  {
    number: 6,
    year: '2017',
    citation:
      'Izady A., Abdalla O.A.E., Joodavi A., Karimi A., Chen M., Tompson A. (2017). Groundwater recharge estimation in arid hardrock-alluvium aquifers using water table fluctuation and groundwater balance approaches. Hydrological Processes, 31.',
  },
  {
    number: 7,
    year: '2016',
    citation:
      'Izady A., Abdalla O., Sadeghi M., Majidi M., Karimi A., Chen M. (2016). A novel approach to modeling wastewater evaporation based on dimensional analysis. Water Resources Management, 30(8).',
  },
  {
    number: 8,
    year: '2016',
    citation:
      'Kalbus E., Zekri S., Karimi A. (2016). Intervention scenarios to manage seawater intrusion in a coastal agricultural area in Oman. Arabian Journal of Geosciences, 9.',
  },
  {
    number: 9,
    year: '2014',
    citation:
      'Daneshmand F., Karimi A., Nikoo M.R., Bazargan-Lari M.R., Adamowski J. (2014). Mitigating socioeconomic-environmental impacts during drought by optimizing conjunctive management of water resources. Water Resources Management.',
  },
  {
    number: 10,
    year: '2014',
    citation:
      'Nikoo M.R., Varjavand I., Kerachian R., Pirooz M.D., Karimi A. (2014). Multi-objective optimum design of double-layer perforated-wall breakwater: application of NSGA-II and bargaining models. Applied Ocean Research.',
  },
  {
    number: 11,
    year: '2013',
    citation:
      'Nikoo M.R., Kerachian R., Azadnia A.A., Karimi A., Jafarzadegan K. (2013). A long-term water and waste load allocation model in river-reservoir systems under uncertainty. Environmental Monitoring and Assessment.',
  },
  {
    number: 12,
    year: '2013',
    citation:
      'Nikoo M.R., Karimi A., Kerachian R., Poursepahi-Samian H., Daneshmand F. (2013). Rules for optimal operation of reservoir-river-groundwater systems considering water quality targets. Water Resources Management.',
  },
  {
    number: 13,
    year: '2013',
    citation:
      'Nikoo M.R., Karimi A., Kerachian R. (2013). Optimal long-term operation of reservoir-river systems under hydrologic uncertainties: interval programming. Water Resources Management, 27, 3865-3883.',
  },
  {
    number: 14,
    year: '2013',
    citation:
      'Nikoo M.R., Kerachian R., Karimi A. (2013). A fuzzy transformation model for water and waste load allocation in rivers. Environmental Monitoring and Assessment, 185(3), 2483-2502.',
  },
  {
    number: 15,
    year: '2012',
    citation:
      'Nikoo M.R., Kerachian R., Karimi A. (2012). A nonlinear interval model for water and waste load allocation in river basins. Water Resources Management, 26(10), 2911-2926.',
  },
  {
    number: 16,
    year: '2011',
    citation:
      'Karimi A., Ardakanian R. (2011). Development of a long-term water allocation model for agriculture and industry demands. Water Resources Management, 24, 1717-1746.',
  },
  {
    number: 17,
    year: '2012',
    citation:
      'Nikoo M.R., Karimi A., Kerachian R., Bashi-Azghadi S.N. (2012). Long-term optimum water and waste load allocation rules in river-reservoir-groundwater system: SVR. Journal of Iranian Water and Environmental Engineering, 1(1), 1-11.',
  },
  {
    number: 18,
    year: '2008',
    citation:
      'Soltani M.A., Karimi A., Bazargan-Lari M.R., Shirangi E. (2008). Stochastic multi-purpose reservoir operation planning by scenario optimization and differential evolutionary algorithm. Journal of Applied Science, 8(22).',
  },
  {
    number: 19,
    year: '2006',
    citation:
      'Ardakanian R., Karimi A. (2006). Applying parameters uncertainty to hydrothermal coordination model for multi-purpose reservoirs (HTCOM). International Journal on Hydropower and Dams, Issue 3.',
  },
  {
    number: 20,
    year: '2013',
    citation:
      "Ayazi A., Karimi A. (2013). Assessment of Karkheh multi-reservoir systems' operation coordinating impacts on long-term water supply. Water Engineering Journal, 6, 99-116.",
  },
  {
    number: 21,
    year: '2013',
    citation:
      'Karimi A., Nikoo M.R., Kerachian R., Shirangi E. (2013). Optimization of long-term conjunctive water use at basin scale considering water quality constraints: Zayandehrood. Iran Water Research Journal, 6(11), 155-165.',
  },
  {
    number: 22,
    year: '2012',
    citation:
      'Karimi A., Nikoo M.R., Kerachian R., Mokhtarpour A. (2012). Optimization of long-term conjunctive water use: Zayandehrood water basin. Water Research Journal, Shahr-e-Kord University.',
  },
  {
    number: 23,
    year: '2011',
    citation:
      'Karimi A., Nikoo M.R., Kerachian R., Shirangi S.E. (2011). Assessment of water transport projects impact on long term water supply in Zayandehrood Basin. Water Research Journal, 6(11).',
  },
  {
    number: 24,
    year: '2011',
    citation:
      'Ardakanian R., Karimi A. (2011). Development and application of a long-term water allocation model in assessment of water policies. Sharif Journal, 27-2(1), 95-105.',
  },
  {
    number: 25,
    year: '2008',
    citation:
      'Ardakanian R., Karimi A. (2008). Dynamic long-term water allocation model for irrigation. Civil Engineering Journal, Islamic Azad University, 1(1), 10-42.',
  },
  {
    number: 26,
    year: '2006',
    citation:
      'Ardakanian R., Karimi A. (2006). Application of finite elements concept in water resources management: FEWREM model and software. Iran Water Resources Research Journal, 2(2), 1-14.',
  },
  {
    number: 27,
    year: '2005',
    citation:
      'Ardakanian R., Karimi A. (2005). Applying uncertainty in energy demand to hydro-thermal coordination model for multi-purpose reservoirs. Iran Water Resources Research Journal, 1(1), 68-77.',
  },
];

export const CONFERENCE_PAPERS: PublicationItem[] = [
  {
    number: 1,
    year: '2023',
    citation:
      'Karimi A., Nematollahi B., Nikoo M.R. (2023). Efficient reservoir operation in an arid region with extreme hydrologic flows: Wadi Dayqah Dam, Oman. CIC23, Qatar University.',
  },
  {
    number: 2,
    year: '2022',
    citation:
      'Karimi A., Saad Omer T., Ahmed S.E. (2022). Managing a two-reservoir system for water supply: Roseires & Sennar Dams. 23rd Gulf Engineering Forum, Muscat.',
  },
  {
    number: 3,
    year: '2016',
    citation:
      'Karimi A. (2016). How multi-reservoir operation coordinating reduces impacts of Kawar Dam construction on Salman Farsi Dam. Water Resources in Arid Areas Conference, SQU.',
  },
  {
    number: 4,
    year: '2014',
    citation:
      'Zekri S., Karimi A., Madani K. (2014). The value of cooperation in coastal aquifer management: lessons for Oman. IEEE SMC 2014, San Diego.',
  },
  {
    number: 5,
    year: '2014',
    citation:
      'Kalbus E., Zekri S., Karimi A. (2014). Benefits of improved irrigation technologies and recharge dams in arid area affected by seawater intrusion. Water Symposium 2014, Blenheim, New Zealand.',
  },
  {
    number: 6,
    year: '2014',
    citation:
      'Kalbus E., Zekri S., Karimi A. (2014). Can smart irrigation technologies reverse saltwater intrusion in arid coastal aquifer? German Association for Hydrogeology, Bayreuth.',
  },
  {
    number: 7,
    year: '2013',
    citation:
      'Nikoo M.R., Karimi A., Mahjouri N. (2013). Optimum operating rules in reservoir-river-groundwater systems: SVR. IPWE2013, ASCE/EWRI, Izmir.',
  },
  {
    number: 8,
    year: '2013',
    citation:
      'Nikoo M.R., Karimi A., Kerachian R. (2013). Optimum water allocation rules in Zayandehrood waterbasin. IPWE2013, ASCE/EWRI, Izmir.',
  },
  {
    number: 9,
    year: '2013',
    citation:
      'Karimi A., Nikoo M.R., Kerachian R. (2013). Interval parameter optimization for basin-wide surface and groundwater allocation. IPWE2013, ASCE/EWRI, Izmir.',
  },
  {
    number: 10,
    year: '2011',
    citation:
      'Roozbahani R., Torabi P.S., Karimi A. (2011). Water deficit sharing: a new approach to conflict resolution among stakeholders. MODSIM 2011, Perth, Australia.',
  },
  {
    number: 11,
    year: '2011',
    citation:
      'Karimi A., Ghasemi A., Mazidi M. (2011). Assessment of socio-economic impacts of water storage pools on Gorganrud agriculture. 21st ICID Congress, Tehran.',
  },
  {
    number: 12,
    year: '2011',
    citation:
      'Bazargan Lari M.R., Bashi-Azghadi S.N., Modiri F., Karimi A. (2011). Application of regret theory in optimum design of pollution detection system. 9th International Civil Engineering Congress, Isfahan.',
  },
  {
    number: 13,
    year: '2011',
    citation:
      'Safari S., Karimi A., Bazargan Lari M.R. (2011). Derivation of optimal operation rules for Zayandehrood Dam by SVM. 9th International Civil Engineering Congress, Isfahan.',
  },
  {
    number: 14,
    year: '2012',
    citation:
      'Nikoo M.R., Bashi-Azghadi S.N., Kerachian R., Karimi A. (2012). Selecting monitoring wells using ELECTRE-III. ICEEBS 2012, Dubai.',
  },
  {
    number: 15,
    year: '2007',
    citation:
      'Karimi A., Ardakanian R. (2007). Application of FEWREM in Karkheh Dam to Hour-Al-Azim Hydrosystem. 2nd Iranian Water Resources Management Conference, Isfahan.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Hydrology and hydraulics',
    items: 'HEC-HMS, HEC-RAS 1D/2D, SWMM, EPANET, WaterGEMS, AFT Impulse',
    note: 'HEC-HMS, HEC-RAS and SWMM: super user',
  },
  {
    category: 'Water resources planning',
    items: 'WEAP, MODSIM, GAMS',
    note: 'GAMS user since 2002',
  },
  {
    category: 'Groundwater',
    items: 'MODFLOW (ModelMuse), SEAWAT',
  },
  {
    category: 'GIS and spatial',
    items: 'ArcGIS, QGIS, Civil 3D',
  },
  {
    category: 'Stormwater and sewer',
    items: 'SewerCAD',
  },
  {
    category: 'AI and automation',
    items: 'Claude API, Google AI Studio (Gemini), ChatGPT, Python, Visual Basic',
    note: 'Python: intermediate · Visual Basic: advanced',
  },
  {
    category: 'Statistics and machine learning',
    items: 'MINITAB, SPSS, SVM, Bayesian networks',
  },
  {
    category: 'Geotechnical and structural (supporting)',
    items: 'GEO5, GeoStudio; ETABS, SAFE, SAP2000',
  },
  {
    category: 'Australian / NZ platforms',
    items: 'TUFLOW and RORB',
    note: 'Not yet used on a live project; HEC-HMS/HEC-RAS experience is directly transferable.',
  },
  {
    category: 'Languages',
    items: 'Persian (native), English (professionally fluent), Arabic (B1), Turkish/Azeri (B1)',
  },
];

export const EDUCATION = [
  {
    degree: 'PhD, Water Resources Management (Civil Engineering)',
    institution: 'Sharif University of Technology',
    year: '2010',
    note: 'Supervisor: Prof. Reza Ardakanian. WES evaluation: equivalent to Canadian/US degree.',
  },
  {
    degree: 'MSc, Water Resources Engineering',
    institution: 'Sharif University of Technology',
    year: '2004',
    note: 'WES evaluation: equivalent to Canadian/US degree.',
  },
  {
    degree: 'BSc, Civil Engineering',
    institution: 'Shiraz University',
    year: '2002',
  },
];

export const LICENCES_AND_AWARDS = [
  {
    title: 'Engineers Australia Professional Engineer',
    detail: 'Washington Accord basis, assessed 2009. Engineering New Zealand CPEng eligible via the EA mutual recognition agreement.',
  },
  {
    title: 'TRC / Sultan Qaboos Research and Innovation Award in Water Sciences',
    detail: 'Awarded March 2019.',
  },
];

export const PEER_REVIEW_JOURNALS: string[] = [
  'Water Resources Management',
  'Environmental Monitoring & Assessment',
  'KSCE Journal of Civil Engineering',
  'Global and Planetary Change',
  'Scientia Iranica',
  'Hydrology Research',
  'River Research and Applications',
  'Arabian Journal of Geosciences',
  'Environmental Engineering',
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Prof. Reza Ardakanian',
    affiliation: 'Sharif University of Technology / UN University',
  },
  {
    name: 'Prof. Kaveh Madani',
    affiliation: 'Imperial College London / Yale / UNU-INWEH',
  },
  {
    name: 'Prof. Reza Kerachian',
    affiliation: 'University of Tehran',
  },
  {
    name: 'Prof. Mohammad Reza Nikoo',
    affiliation: 'Sultan Qaboos University',
  },
  {
    name: 'Prof. Nasser Talebbeydokhti',
    affiliation: 'Shiraz University',
  },
  {
    name: 'Prof. Seyed Jamshid Mousavi',
    affiliation: 'Amirkabir University of Technology',
  },
  {
    name: 'Dr. Behnam Vakhshouri',
    affiliation: 'University of Technology Sydney',
  },
  {
    name: 'Dr. Mohammad Amin Shoushtari',
    affiliation: 'NUST Oman',
  },
];

export interface ProfileFaq {
  question: string;
  answer: string;
}

export const PROFILE_FAQS: ProfileFaq[] = [
  {
    question: 'Who is Dr. Akbar Karimi?',
    answer:
      'Dr. Akbar Karimi is a water resources and hydraulic engineer and academic based in Muscat, Oman, with a PhD from Sharif University of Technology (2010) and over 20 years of international experience across Iran, Oman, and Iraq.',
  },
  {
    question: "What are Dr. Akbar Karimi's current leadership roles?",
    answer:
      'He serves as General Manager of AlDhafer International (tank calibration, ATG, and fuel-station services across 200+ stations in Oman) and Board Member of Modern Blue Horizon International (managing company relations, business administration, and business development). The School of Water Resources has not yet started (Coming soon).',
  },
  {
    question: 'How many peer-reviewed publications and citations does Dr. Akbar Karimi have?',
    answer:
      'He has authored 27 peer-reviewed journal articles and 15 conference papers. As of May 2026 on Google Scholar, his work has 524 citations, an h-index of 12, and an i10-index of 13.',
  },
  {
    question: 'What funded research grants has Dr. Akbar Karimi led?',
    answer:
      "He has been involved in 11 funded research projects, including 2 as Principal Investigator under Oman's TRC/MOHERI programme on Wadi Dayqah Dam pumped-storage hydropower (2021–2022) and fouling-resistant wastewater membranes (2020–2021), plus 9 Co-Investigator projects (2006–2014).",
  },
  {
    question: 'How can I contact Dr. Akbar Karimi?',
    answer:
      'You can email Dr.akbar.karimi1978@gmail.com, call +968 9117 5743, connect on LinkedIn, or send an inquiry directly through the contact form on this website.',
  },
];

