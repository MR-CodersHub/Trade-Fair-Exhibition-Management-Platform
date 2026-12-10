const EXPO_EVENTS = {
  'industry-forward': {
    slug: 'industry-forward',
    title: 'Industry Forward Expo',
    category: 'Manufacturing',
    status: 'Registrations Open · Flagship 2027',
    dateShort: '18–20 MAR',
    dateFull: '18 – 20 March 2027',
    startDate: '18 March 2027',
    endDate: '20 March 2027',
    timings: '09:30 AM – 06:30 PM Daily',
    duration: '3 Days · 220+ Exhibitors',
    visitorScale: '45,000+ Trade Visitors',
    hallsCount: 'Hall A & Hall B (38,000 sqm)',
    passFee: 'Free Trade Pass · VIP $199',
    venue: 'Grand Convention Centre · Hall A & B',
    city: 'Singapore',
    address: '10 Bayfront Expo Boulevard, Hall A & B, Marina District, Singapore',
    entryInfo: 'Complimentary for Verified Trade Visitors · Pre-registration required',
    heroImage: 'assets/images/hero-aerial-badge.jpg',
    image: 'assets/images/expo-floor-booths.jpg',
    venueImage: 'assets/images/industry-manufacturing.jpg',
    ribbonColor: 'coral',
    summary: 'Flagship international manufacturing, industrial robotics, CNC machinery, and smart factory summit uniting global equipment makers and procurement leaders.',
    about: 'Industry Forward Expo brings together over 220 robotics pioneers, precision machinery fabricators, and supply-chain directors across two interconnected exhibition halls. Experience live factory-floor demonstrations, executive automation keynotes, and private sourcing lounges.',
    purpose: 'Built to help industrial manufacturers evaluate autonomous production lines, compare multi-axis tooling live on the floor, and finalize OEM supplier partnerships in three focused days.',
    highlights: ['Live 6-Axis Robotics Arena', 'Smart Factory Digital Twin Showcase', 'Global Supply Chain Forum', '24 Prime Island Booths Open'],
    targets: ['Industrial Automation', 'Precision Engineering', 'Logistics & Warehousing', 'Smart Manufacturing'],
    expect: [
      { title: 'Product Showcases', desc: 'Compare 220+ live CNC centers, cobots, and automated assembly cells.' },
      { title: 'Industry Innovations', desc: 'Explore AI predictive maintenance and zero-downtime factory twins.' },
      { title: 'Live Demonstrations', desc: 'Hourly full-speed robotic welding and palletizing trials in Arena 01.' },
      { title: 'Business Networking', desc: 'Pre-scheduled OEM procurement tables inside the VIP Sourcing Lounge.' },
      { title: 'Expert Sessions', desc: '32 technical keynotes led by global plant directors and automation architects.' }
    ],
    exhibitors: [
      { name: 'KronoBotics GmbH', sector: '6-Axis Robotics', booth: 'A01', tier: 'Presenting Sponsor' },
      { name: 'Apex CNC Systems', sector: 'Precision Machining', booth: 'A04', tier: 'Gold Partner' },
      { name: 'VeloChain Logistics', sector: 'Smart Warehousing', booth: 'B02', tier: 'Gold Partner' },
      { name: 'Helios Drives', sector: 'Industrial Motors', booth: 'B05', tier: 'Exhibitor' },
      { name: 'NovaSteel Precision', sector: 'Alloys & Tooling', booth: 'C01', tier: 'Exhibitor' },
      { name: 'Astra Sensors', sector: 'Vision & IoT', booth: 'C04', tier: 'Exhibitor' }
    ],
    schedule: {
      1: [
        ['09:30 – 10:30', 'Opening Keynote: Autonomous Factories 2030', 'Main Plenary Theatre', 'Keynote', 'Dr. Henrik Lind · VP Automation, KronoBotics'],
        ['11:30 – 13:00', 'Live Precision Robotics & Cobot Assembly Demo', 'Hall A · Arena 01', 'Live Demo', 'Apex Engineering Crew'],
        ['14:30 – 17:00', 'Global OEM Buyer & Supplier Matchmaking', 'VIP Sourcing Lounge', 'Networking', 'ExpoSphere Buyer Concierge']
      ],
      2: [
        ['10:00 – 12:00', 'Workshop: AI Predictive Maintenance on the Floor', 'Tech Stage B', 'Workshop', 'Mei-Ling Tan · Chief Plant Architect'],
        ['13:30 – 15:30', 'High-Speed CNC & Additive Manufacturing Showcase', 'Hall B · Zone 03', 'Live Demo', 'Apex CNC & NovaSteel'],
        ['16:00 – 18:00', 'Executive Manufacturing Roundtable & Gala', 'Atrium Lounge', 'Networking', 'Invited Directors & Sponsors']
      ],
      3: [
        ['10:00 – 12:30', 'Green Supply Chains & Energy-Efficient Plants', 'Main Plenary Theatre', 'Keynote', 'Elena Rostova · Global Supply Lead'],
        ['13:30 – 16:00', 'Startup Automation Pitch & Innovation Awards', 'Hall A · Central Stage', 'Showcase', 'ExpoSphere Jury Panel']
      ]
    },
    travel: {
      metro: 'Bayfront Expo MRT (Exit B) connects directly via covered skybridge in 3 minutes.',
      airport: '20 minutes from Changi International Airport via East Coast Expressway.',
      freight: 'Dedicated marshalling yard & heavy forklift access at South Dock Gate 4.'
    },
    calendar: { month: 'March 2027', days: [18, 19, 20] }
  },
  'futuretech-showcase': {
    slug: 'futuretech-showcase',
    title: 'FutureTech Showcase',
    category: 'Technology',
    status: 'Early-Bird Passes Open',
    dateShort: '09–11 APR',
    dateFull: '09 – 11 April 2027',
    startDate: '09 April 2027',
    endDate: '11 April 2027',
    timings: '10:00 AM – 07:00 PM Daily',
    duration: '3 Days · 160+ Exhibitors',
    visitorScale: '34,000+ Tech Delegates',
    hallsCount: 'Digital Atrium (26,000 sqm)',
    passFee: 'Free Trade Pass · Executive $149',
    venue: 'Innovation Pavilion · Digital Atrium',
    city: 'Dubai',
    address: 'Gate 4, Future District Expo Complex, Digital Atrium, Dubai',
    entryInfo: 'Free Trade Pass · VIP Tech Pass Available',
    heroImage: 'assets/images/gallery-keynote.jpg',
    image: 'assets/images/industry-tech.jpg',
    venueImage: 'assets/images/expo-hall-bright.jpg',
    ribbonColor: 'royal',
    summary: 'Enterprise AI infrastructure, cloud hardware, cybersecurity, and interactive product demos inside the Digital Atrium.',
    about: 'FutureTech Showcase connects software architects, enterprise CIOs, hardware founders, and venture partners across three days of live technology deployments, hands-on AI sandboxes, and global keynote briefings.',
    purpose: 'Designed for technology buyers and enterprise leaders seeking production-ready AI clusters, zero-trust cloud tools, and strategic venture partnerships.',
    highlights: ['Enterprise AI Deployment Zone', 'Cloud & Edge Hardware Labs', 'CIO Innovation Briefing Suites', 'Startup Launchpad'],
    targets: ['Enterprise AI', 'Cloud Infrastructure', 'Cybersecurity', 'IoT & Smart Cities'],
    expect: [
      { title: 'Product Showcases', desc: '160+ enterprise SaaS, edge silicon, and cloud infrastructure booths.' },
      { title: 'Industry Innovations', desc: 'Live sovereign AI clusters and low-latency inference racks.' },
      { title: 'Live Demonstrations', desc: 'Real-time cyber defense simulations and interactive sandbox pods.' },
      { title: 'Business Networking', desc: 'Dedicated CIO roundtables and global VC founder lounges.' },
      { title: 'Expert Sessions', desc: '40+ technical tracks on scaling AI, security, and cloud economics.' }
    ],
    exhibitors: [
      { name: 'Synapse Cloud', sector: 'AI Infrastructure', booth: 'A02', tier: 'Presenting Sponsor' },
      { name: 'Veridian AI', sector: 'Enterprise Agents', booth: 'A05', tier: 'Gold Partner' },
      { name: 'QuantumGrid Systems', sector: 'Edge Hardware', booth: 'B01', tier: 'Gold Partner' },
      { name: 'CipherCore', sector: 'Zero-Trust Security', booth: 'B04', tier: 'Exhibitor' },
      { name: 'NexaEdge Hardware', sector: 'Data Center Cooling', booth: 'C02', tier: 'Exhibitor' },
      { name: 'PulseData Labs', sector: 'Real-Time Analytics', booth: 'C05', tier: 'Exhibitor' }
    ],
    schedule: {
      1: [
        ['10:00 – 11:15', 'Keynote: Scaling Enterprise AI Infrastructure', 'Digital Atrium Stage', 'Keynote', 'Tariq Al-Mansoor · CTO, Synapse Cloud'],
        ['12:00 – 14:30', 'Live Edge Computing & Silicon Hardware Demos', 'Hall A · Pod 12', 'Live Demo', 'QuantumGrid Engineering Team'],
        ['15:30 – 18:00', 'Enterprise Tech Buyer Speed Networking', 'Executive Suite 2', 'Networking', 'CIO Delegation Host']
      ],
      2: [
        ['10:30 – 12:30', 'Zero-Trust Cybersecurity Architecture Forum', 'Theatre B', 'Workshop', 'Nadia Patel · CISO, CipherCore'],
        ['14:00 – 16:30', 'Interactive Cloud Migration Workshops', 'Tech Lab 04', 'Workshop', 'Veridian Cloud Architects']
      ],
      3: [
        ['10:00 – 13:00', 'Global Startup Product Launch Showcase', 'Digital Atrium Stage', 'Showcase', 'FutureTech Venture Jury'],
        ['14:30 – 17:00', 'Closing Panel: Next-Gen Computing Horizons', 'Main Hall', 'Keynote', 'Industry Leadership Panel']
      ]
    },
    travel: {
      metro: 'World Trade / Future District Metro Station connects directly to Gate 4.',
      airport: '18 minutes from Dubai International Airport (DXB) via Sheikh Zayed Road.',
      freight: 'Climate-controlled IT freight receiving bay at North Gate.'
    },
    calendar: { month: 'April 2027', days: [9, 10, 11] }
  },
  'global-mobility': {
    slug: 'global-mobility',
    title: 'Global Mobility Forum',
    category: 'Automotive',
    status: 'Booths Booking Fast',
    dateShort: '22–24 MAY',
    dateFull: '22 – 24 May 2027',
    startDate: '22 May 2027',
    endDate: '24 May 2027',
    timings: '09:30 AM – 06:00 PM Daily',
    duration: '3 Days · 140+ Exhibitors',
    visitorScale: '31,000+ Mobility Leaders',
    hallsCount: 'West Wing Arena (30,000 sqm)',
    passFee: 'Free Trade Pass · Track Access Included',
    venue: 'International Expo Arena · West Wing',
    city: 'Tokyo',
    address: '88 Harbour Mobility Way, West Wing Convention Arena, Tokyo',
    entryInfo: 'Complimentary Trade Pass · Test Track Booking Included',
    heroImage: 'assets/images/exhibition-production.jpg',
    image: 'assets/images/industry-mobility.jpg',
    venueImage: 'assets/images/hero-aerial-badge.jpg',
    ribbonColor: 'coral',
    summary: 'Electric vehicle platforms, battery innovation, autonomous logistics fleets, and clean urban transit engineering.',
    about: 'Global Mobility Forum puts concept EVs, solid-state battery breakthroughs, and autonomous fleet platforms center stage with an indoor live demonstration circuit and OEM engineering symposiums.',
    purpose: 'Uniting automotive OEMs, battery chemists, charging infrastructure operators, and municipal transit planners around live vehicle demonstrations.',
    highlights: ['Concept EV Turntable Reveals', 'Autonomous Fleet Live Track', 'Battery & Charging Tech Hall', 'OEM Procurement Summits'],
    targets: ['Electric Vehicles', 'Battery & Charging', 'Autonomous Systems', 'Urban Transit'],
    expect: [
      { title: 'Product Showcases', desc: '140+ EV powertrains, concept vehicles, and ultra-fast chargers.' },
      { title: 'Industry Innovations', desc: 'Solid-state battery packs and V2G smart grid charging architecture.' },
      { title: 'Live Demonstrations', desc: 'Ride-and-drive autonomous shuttle trials on the West Wing track.' },
      { title: 'Business Networking', desc: 'Tier-1 automotive supplier matchmaking and fleet buyer briefings.' },
      { title: 'Expert Sessions', desc: 'Engineering panels on thermal management, range, and city transit.' }
    ],
    exhibitors: [
      { name: 'VoltDrive Motors', sector: 'EV Platforms', booth: 'A01', tier: 'Presenting Sponsor' },
      { name: 'Solis Battery Corp', sector: 'Solid-State Cells', booth: 'A03', tier: 'Gold Partner' },
      { name: 'Aether Autonomy', sector: 'Self-Driving Stack', booth: 'B02', tier: 'Gold Partner' },
      { name: 'Kuroda EV Tech', sector: 'Power Electronics', booth: 'B05', tier: 'Exhibitor' },
      { name: 'GridCharge Global', sector: 'Megawatt Charging', booth: 'C01', tier: 'Exhibitor' },
      { name: 'AeroFleet Labs', sector: 'Urban Logistics', booth: 'C06', tier: 'Exhibitor' }
    ],
    schedule: {
      1: [
        ['09:30 – 11:00', 'Unveiling: Next-Gen Solid-State EV Platforms', 'Main Rotunda', 'Keynote', 'Kenji Takahashi · Chief EV Architect'],
        ['12:30 – 15:00', 'Live Autonomous Fleet Demonstration', 'West Wing Track', 'Live Demo', 'Aether Autonomy Flight & Track Team']
      ],
      2: [
        ['10:00 – 12:30', 'Ultra-Fast Charging Infrastructure Summit', 'Forum Hall 1', 'Workshop', 'GridCharge Global Engineers'],
        ['14:00 – 17:00', 'Tier-1 Automotive Supplier Networking', 'Mobility Lounge', 'Networking', 'OEM Procurement Council']
      ],
      3: [
        ['10:00 – 13:00', 'Clean Urban Transit Policy & Engineering', 'Main Rotunda', 'Keynote', 'Metropolitan Transit Panel'],
        ['14:00 – 16:30', 'Public Concept Vehicle Showcase & Awards', 'Exhibition Floor', 'Showcase', 'ExpoSphere Mobility Awards']
      ]
    },
    travel: {
      metro: 'Yurikamome Harbour Line stops directly outside the West Wing plaza.',
      airport: '25 minutes from Haneda Airport via express bayshore shuttle.',
      freight: 'Drive-in vehicle ramp access available for full-size concept builds.'
    },
    calendar: { month: 'May 2027', days: [22, 23, 24] }
  },
  'medtech-wellness': {
    slug: 'medtech-wellness',
    title: 'MedTech & Healthcare Summit',
    category: 'Healthcare',
    status: 'Registrations Open',
    dateShort: '12–14 JUN',
    dateFull: '12 – 14 June 2027',
    startDate: '12 June 2027',
    endDate: '14 June 2027',
    timings: '09:30 AM – 06:00 PM Daily',
    duration: '3 Days · 110+ Exhibitors',
    visitorScale: '24,000+ Clinical Delegates',
    hallsCount: 'Central Rotunda (22,000 sqm)',
    passFee: 'Free Clinical Pass · VIP $129',
    venue: 'Royal Exhibition Rotunda · Central Hall',
    city: 'London',
    address: '24 Regent Exhibition Crescent, Central Hall Rotunda, London',
    entryInfo: 'Verified Healthcare & Lifestyle Professionals · Free Entry Pass',
    heroImage: 'assets/images/hero-aerial-badge.jpg',
    image: 'assets/images/industry-healthcare.jpg',
    venueImage: 'assets/images/gallery-keynote.jpg',
    ribbonColor: 'royal',
    summary: 'Clinical diagnostics, hospital robotics, digital health platforms, and modern architectural wellness showcases.',
    about: 'MedTech & Healthcare Summit brings hospital directors, medical device innovators, and digital wellness pioneers together inside an interactive clinical demonstration environment.',
    purpose: 'Helping healthcare systems and wellness brands evaluate diagnostic precision, surgical robotics, and connected patient workflows under one roof.',
    highlights: ['Diagnostic Imaging Showcase', 'Digital Hospital Workflow Labs', 'Clinical Leadership Keynotes', 'Wellness Pavilion'],
    targets: ['Medical Devices', 'Digital Health', 'Diagnostics', 'Healthcare Design'],
    expect: [
      { title: 'Product Showcases', desc: '110+ medical imaging, wearable monitoring, and surgical systems.' },
      { title: 'Industry Innovations', desc: 'AI triage platforms and next-gen automated lab diagnostics.' },
      { title: 'Live Demonstrations', desc: 'Simulated smart-ward and robotic-assisted clinical trials.' },
      { title: 'Business Networking', desc: 'Hospital procurement summits and European distributor briefings.' },
      { title: 'Expert Sessions', desc: '28 clinical leadership talks on patient safety and digital care.' }
    ],
    exhibitors: [
      { name: 'MedCore Diagnostics', sector: 'Imaging Systems', booth: 'A02', tier: 'Presenting Sponsor' },
      { name: 'Vitalis Robotics', sector: 'Surgical Assistance', booth: 'A05', tier: 'Gold Partner' },
      { name: 'AuraHealth Cloud', sector: 'Digital Records', booth: 'B01', tier: 'Gold Partner' },
      { name: 'BioSense Europe', sector: 'Point-of-Care Labs', booth: 'B03', tier: 'Exhibitor' },
      { name: 'CliniCare Systems', sector: 'Smart Wards', booth: 'C02', tier: 'Exhibitor' },
      { name: 'Lumina Labs', sector: 'Wellness Tech', booth: 'C04', tier: 'Exhibitor' }
    ],
    schedule: {
      1: [
        ['09:30 – 11:00', 'Keynote: AI-Assisted Diagnostics in Modern Hospitals', 'Central Theatre', 'Keynote', 'Dr. Clara Hughes · NHS Innovation Lead'],
        ['12:00 – 15:30', 'Hands-On Clinical Robotics & Imaging Demos', 'Rotunda Floor', 'Live Demo', 'Vitalis & MedCore Teams']
      ],
      2: [
        ['10:00 – 13:00', 'Global Healthcare Procurement Forum', 'VIP Suite A', 'Networking', 'International Hospital Alliance'],
        ['14:30 – 17:00', 'Telemedicine & Connected Patient Care Track', 'Central Theatre', 'Workshop', 'AuraHealth Clinical Team']
      ],
      3: [
        ['10:00 – 13:30', 'Preventive Wellness & Bio-Tech Showcase', 'Exhibition Hall', 'Showcase', 'Lumina Labs & Partners'],
        ['14:30 – 16:30', 'Healthcare Innovation Awards Ceremony', 'Main Stage', 'Keynote', 'MedTech Advisory Board']
      ]
    },
    travel: {
      metro: 'Elizabeth Line & Docklands Rail station sits 200m from the Rotunda entrance.',
      airport: '22 minutes from London City Airport; direct rail link from Heathrow.',
      freight: 'Medical device clean-loading bays open 48 hours prior to opening day.'
    },
    calendar: { month: 'June 2027', days: [12, 13, 14] }
  },
  'global-agritech': {
    slug: 'global-agritech',
    title: 'Global Harvest & AgriTech',
    category: 'Agriculture',
    status: 'Early Exhibitor Rates',
    dateShort: '19–21 AUG',
    dateFull: '19 – 21 August 2027',
    startDate: '19 August 2027',
    endDate: '21 August 2027',
    timings: '09:00 AM – 05:30 PM Daily',
    duration: '3 Days · 125+ Exhibitors',
    visitorScale: '27,000+ Agri & Retail Buyers',
    hallsCount: 'Hall C Complex (24,000 sqm)',
    passFee: 'Complimentary Trade Pass',
    venue: 'Metropolitan Expo Grounds · Hall C',
    city: 'Amsterdam',
    address: '15 Delta Agro Park, Exhibition Hall C, Amsterdam',
    entryInfo: 'Complimentary Trade Visitor Pass',
    heroImage: 'assets/images/exhibition-production.jpg',
    image: 'assets/images/industry-food.jpg',
    venueImage: 'assets/images/expo-floor-booths.jpg',
    ribbonColor: 'coral',
    summary: 'Vertical farming towers, precision agri-robotics, cold-chain food logistics, and sustainable food sourcing.',
    about: 'Global Harvest & AgriTech showcases next-generation greenhouse automation, smart irrigation, and global food distribution networks connecting growers with international retail buyers.',
    purpose: 'Accelerating sustainable food production by connecting controlled-environment growers, cold-chain operators, and retail sourcing executives.',
    highlights: ['Live Vertical Farming Towers', 'Cold-Chain Logistics Zone', 'Artisan & Retail Buyer Tables', 'Agri-Drone Arena'],
    targets: ['Vertical Farming', 'Food Processing', 'Cold-Chain Logistics', 'Precision Agriculture'],
    expect: [
      { title: 'Product Showcases', desc: '125+ hydroponic towers, soil sensors, and automated harvesters.' },
      { title: 'Industry Innovations', desc: 'Low-energy LED grow arrays and AI yield forecasting platforms.' },
      { title: 'Live Demonstrations', desc: 'Live autonomous agri-drone flight trials and cold-chain audits.' },
      { title: 'Business Networking', desc: 'Direct supermarket & international food distributor sourcing tables.' },
      { title: 'Expert Sessions', desc: 'Workshops on resilient water systems and zero-waste packaging.' }
    ],
    exhibitors: [
      { name: 'TerraGrow Systems', sector: 'Vertical Farming', booth: 'A01', tier: 'Presenting Sponsor' },
      { name: 'AeroFarm Tech', sector: 'Climate Greenhouses', booth: 'A04', tier: 'Gold Partner' },
      { name: 'Nordic ColdChain', sector: 'Food Logistics', booth: 'B02', tier: 'Gold Partner' },
      { name: 'GreenPulse Sensors', sector: 'Precision Soil IoT', booth: 'B05', tier: 'Exhibitor' },
      { name: 'HarvestFlow', sector: 'Automated Sorting', booth: 'C01', tier: 'Exhibitor' },
      { name: 'PureSource Global', sector: 'Sustainable Sourcing', booth: 'C03', tier: 'Exhibitor' }
    ],
    schedule: {
      1: [
        ['09:30 – 11:00', 'Keynote: Climate-Resilient Food Supply Chains', 'Hall C Stage', 'Keynote', 'Pieter van Dijk · TerraGrow'],
        ['12:00 – 15:30', 'Live Vertical Farming & Hydroponics Tour', 'Greenhouse Zone', 'Live Demo', 'AeroFarm Engineering Team']
      ],
      2: [
        ['10:00 – 13:00', 'International Food Retail Buyer Matchmaking', 'Buyer Lounge', 'Networking', 'Global Retail Buyers Desk'],
        ['14:00 – 16:30', 'Autonomous Drones & Soil Analytics Demo', 'Agri Arena', 'Live Demo', 'GreenPulse Robotics']
      ],
      3: [
        ['10:00 – 13:00', 'Zero-Waste Packaging & Cold-Chain Summit', 'Hall C Stage', 'Workshop', 'Nordic ColdChain Panel'],
        ['14:00 – 16:00', 'Closing Networking & Partnership Signing', 'Central Plaza', 'Networking', 'All Exhibitors & Buyers']
      ]
    },
    travel: {
      metro: 'RAI / Agro Park Station sits directly beside the Hall C concourse.',
      airport: '14 minutes by direct rail from Amsterdam Schiphol Airport.',
      freight: 'Refrigerated cold-storage loading docks available for perishable showcases.'
    },
    calendar: { month: 'August 2027', days: [19, 20, 21] }
  },
  'urban-build': {
    slug: 'urban-build',
    title: 'Built Environment & Infra Expo',
    category: 'Construction',
    status: 'Booths Open',
    dateShort: '14–16 OCT',
    dateFull: '14 – 16 October 2027',
    startDate: '14 October 2027',
    endDate: '16 October 2027',
    timings: '09:30 AM – 06:30 PM Daily',
    duration: '3 Days · 190+ Exhibitors',
    visitorScale: '36,000+ Architects & Builders',
    hallsCount: 'South Wing (34,000 sqm)',
    passFee: 'Free Trade Pass · VIP $169',
    venue: 'Grand Convention Centre · South Wing',
    city: 'Frankfurt',
    address: '42 Europa Exhibition Strasse, South Wing Pavilions, Frankfurt',
    entryInfo: 'Free Pass for Architects, Engineers & Contractors',
    heroImage: 'assets/images/gallery-keynote.jpg',
    image: 'assets/images/industry-construction.jpg',
    venueImage: 'assets/images/expo-hall-bright.jpg',
    ribbonColor: 'royal',
    summary: 'Architectural materials, urban masterplanning models, smart building automation, and sustainable civil infrastructure.',
    about: 'Built Environment & Infra Expo convenes urban planners, structural engineering firms, and sustainable building material suppliers for three days of architectural showcases and infrastructure tenders.',
    purpose: 'Connecting civil engineering authorities, commercial developers, and low-carbon construction suppliers to accelerate resilient urban growth.',
    highlights: ['Interactive Urban Masterplan Models', 'Low-Carbon Materials Gallery', 'BIM & Smart Building Labs', 'Infrastructure Tender Desk'],
    targets: ['Architecture', 'Civil Infrastructure', 'Smart Buildings', 'Sustainable Materials'],
    expect: [
      { title: 'Product Showcases', desc: '190+ structural timber, facade, and smart HVAC systems.' },
      { title: 'Industry Innovations', desc: 'Net-zero concrete blends and digital twin BIM command suites.' },
      { title: 'Live Demonstrations', desc: 'Interactive architectural scale models and modular assembly.' },
      { title: 'Business Networking', desc: 'Public-private infrastructure tender briefings & contractor lounges.' },
      { title: 'Expert Sessions', desc: '35 architectural & civil engineering keynotes across 3 days.' }
    ],
    exhibitors: [
      { name: 'ArchForm Studio', sector: 'Urban Masterplanning', booth: 'A01', tier: 'Presenting Sponsor' },
      { name: 'Structura Steel', sector: 'Modular Framing', booth: 'A04', tier: 'Gold Partner' },
      { name: 'EcoCrete Global', sector: 'Low-Carbon Concrete', booth: 'B02', tier: 'Gold Partner' },
      { name: 'UrbanGrid BIM', sector: 'Digital Twin CAD', booth: 'B05', tier: 'Exhibitor' },
      { name: 'MetroPlan Partners', sector: 'Civil Infrastructure', booth: 'C01', tier: 'Exhibitor' },
      { name: 'Vantage Facades', sector: 'Solar Glass Systems', booth: 'C04', tier: 'Exhibitor' }
    ],
    schedule: {
      1: [
        ['09:30 – 11:00', 'Keynote: Designing Net-Zero Metropolitan Districts', 'South Plenary', 'Keynote', 'Lukas Weber · ArchForm Studio'],
        ['12:30 – 16:00', 'Architectural Scale Model & Facade Showcase', 'Pavilion B', 'Showcase', 'Vantage & Structura Teams']
      ],
      2: [
        ['10:00 – 13:00', 'Digital Twin & BIM Construction Workflow Summit', 'Tech Stage', 'Workshop', 'UrbanGrid BIM Specialists'],
        ['14:30 – 17:30', 'Public-Private Infrastructure Procurement Forum', 'Executive Hall', 'Networking', 'European Civic Authorities']
      ],
      3: [
        ['10:00 – 13:00', 'Next-Gen Modular Timber & Composite Materials', 'Materials Zone', 'Live Demo', 'EcoCrete Research Lab'],
        ['14:00 – 16:30', 'Urban Design Excellence Awards', 'South Plenary', 'Keynote', 'International Jury']
      ]
    },
    travel: {
      metro: 'Messe / Europa Strasse S-Bahn stops directly beneath the South Wing.',
      airport: '15 minutes from Frankfurt International Airport via ICE rail or taxi.',
      freight: 'Full-height heavy construction exhibit gates at Gate 8.'
    },
    calendar: { month: 'October 2027', days: [14, 15, 16] }
  }
};

// Render Upcoming Events List & Interactive Calendar (events.html)
const eventsHost = document.querySelector('#eventsListHost');
if (eventsHost) {
  const allEvents = Object.values(EXPO_EVENTS);
  let activeCat = new URLSearchParams(window.location.search).get('industry') || 'all';
  let searchQuery = '';

  const renderEvents = () => {
    const filtered = allEvents.filter((ev) => {
      const catOk = activeCat === 'all' || ev.category.toLowerCase() === activeCat.toLowerCase();
      const qOk =
        !searchQuery ||
        `${ev.title} ${ev.category} ${ev.city} ${ev.venue} ${ev.summary}`.toLowerCase().includes(searchQuery);
      return catOk && qOk;
    });

    eventsHost.innerHTML = filtered.length
      ? filtered
          .map(
            (ev) => `
        <a class="ev-disc-card" href="event-details.html?event=${ev.slug}">
          <div class="ev-disc-media">
            <img src="${ev.image}" alt="${ev.title}">
            <span class="ev-disc-date">${ev.dateShort}</span>
            <span class="ev-disc-cat ${ev.ribbonColor === 'royal' ? 'is-royal' : ''}">${ev.category}</span>
          </div>
          <div class="ev-disc-body">
            <span class="ev-disc-status">${ev.status}</span>
            <h3>${ev.title}</h3>
            <p>${ev.summary}</p>
            <div class="ev-disc-meta">
              <span>&#8982; ${ev.city}</span>
              <span>${ev.duration}</span>
            </div>
            <div class="ev-disc-foot">
              <strong>${ev.passFee}</strong>
              <span>Explore Details &rarr;</span>
            </div>
          </div>
        </a>`
          )
          .join('')
      : `<div class="notice">No exhibitions match your filter. <button type="button" class="text-link" id="resetEvFilter" style="border:0;background:none;cursor:pointer;margin-left:8px">Show all events ↗</button></div>`;

    document.querySelector('#resetEvFilter')?.addEventListener('click', () => {
      activeCat = 'all';
      searchQuery = '';
      const sInput = document.querySelector('#evSearchInput');
      if (sInput) sInput.value = '';
      const hInput = document.querySelector('#evHeroSearch');
      if (hInput) hInput.value = '';
      document.querySelectorAll('[data-ev-cat]').forEach((b) => b.classList.toggle('active', b.dataset.evCat === 'all'));
      renderEvents();

  // Rolling Sphere Bridge animation tied to scroll between Section 01 Hero & Section 02 Spotlight
  const bridgeOrb = document.getElementById('evBridgeOrb');
  const bridgeWrap = document.getElementById('evSphereBridge');
  if (bridgeOrb && bridgeWrap) {
    let ticking = false;
    const syncOrb = () => {
      const rect = bridgeWrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.95)));
      const shiftX = (progress * 110 - 55).toFixed(1);
      const deg = (progress * 360).toFixed(1);
      bridgeOrb.style.transform = `translateX(${shiftX}px) rotate(${deg}deg)`;
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(syncOrb);
      },
      { passive: true }
    );
    syncOrb();
  }
    });
  };

  document.querySelectorAll('[data-ev-cat]').forEach((btn) => {
    if (btn.dataset.evCat.toLowerCase() === activeCat.toLowerCase()) {
      document.querySelectorAll('[data-ev-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    }
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.evCat;
      document.querySelectorAll('[data-ev-cat]').forEach((b) => b.classList.toggle('active', b === btn));
      renderEvents();
    });
  });

  document.querySelector('#evSearchInput')?.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderEvents();
  });

  document.querySelector('#evHeroSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.querySelector('#evHeroSearch')?.value.trim().toLowerCase() || '';
    searchQuery = val;
    const sInput = document.querySelector('#evSearchInput');
    if (sInput) sInput.value = val;
    renderEvents();
    document.querySelector('#all-exhibitions')?.scrollIntoView({ behavior: 'smooth' });
  });

  renderEvents();

  // Interactive Monthly Exhibition Calendar
  const calData = [
    { month: 'March 2027', daysInMonth: 31, startOffset: 0, event: EXPO_EVENTS['industry-forward'] },
    { month: 'April 2027', daysInMonth: 30, startOffset: 3, event: EXPO_EVENTS['futuretech-showcase'] },
    { month: 'May 2027', daysInMonth: 31, startOffset: 5, event: EXPO_EVENTS['global-mobility'] },
    { month: 'June 2027', daysInMonth: 30, startOffset: 1, event: EXPO_EVENTS['medtech-wellness'] },
    { month: 'August 2027', daysInMonth: 31, startOffset: 6, event: EXPO_EVENTS['global-agritech'] },
    { month: 'October 2027', daysInMonth: 31, startOffset: 4, event: EXPO_EVENTS['urban-build'] }
  ];

  const calGrid = document.querySelector('#calDaysGrid');
  const calTitle = document.querySelector('#calMonthLabel');
  const calDetail = document.querySelector('#calEventSpotlight');

  const renderCal = (i, selectedDay = null) => {
    const item = calData[i];
    const ev = item.event;
    const activeDay = selectedDay || ev.calendar.days[0];
    if (calTitle) calTitle.textContent = item.month;

    document.querySelectorAll('[data-cal-month]').forEach((b, bi) => b.classList.toggle('active', bi === i));

    if (calGrid) {
      let html = '';
      for (let e = 0; e < item.startOffset; e++) html += `<span class="cal-empty"></span>`;
      for (let d = 1; d <= item.daysInMonth; d++) {
        const isEv = ev.calendar.days.includes(d);
        const isSel = d === activeDay && isEv;
        html += `<button type="button" class="cal-day ${isEv ? 'has-event' : ''} ${isSel ? 'selected' : ''}" ${
          isEv ? `data-cal-day="${d}"` : 'disabled'
        }>${d}</button>`;
      }
      calGrid.innerHTML = html;

      calGrid.querySelectorAll('[data-cal-day]').forEach((btn) => {
        btn.addEventListener('click', () => renderCal(i, Number(btn.dataset.calDay)));
      });
    }

    if (calDetail) {
      calDetail.innerHTML = `
        <div class="cal-spot-img"><img src="${ev.image}" alt="${ev.title}"></div>
        <span class="eyebrow">${ev.category} · DAY ${ev.calendar.days.indexOf(activeDay) + 1}</span>
        <h3>${ev.title}</h3>
        <p>${ev.summary}</p>
        <div class="cal-spot-meta">
          <span><strong>Selected Date:</strong> ${activeDay} ${item.month}</span>
          <span><strong>Venue:</strong> ${ev.venue}, ${ev.city}</span>
          <span><strong>Timings:</strong> ${ev.timings}</span>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
          <a class="btn" href="event-details.html?event=${ev.slug}">View Event Details →</a>
          <a class="btn btn-outline-dark" href="visitor-registration.html">Book Entry Pass</a>
        </div>`;
    }
  };

  document.querySelectorAll('[data-cal-month]').forEach((btn) => {
    btn.addEventListener('click', () => renderCal(Number(btn.dataset.calMonth)));
  });

  if (calGrid) renderCal(0);

  // Interactive Ticket Booking Section (#book-tickets)
  const ticketRows = document.getElementById('evTicketRows');
  if (ticketRows) {
    const trayCount = document.getElementById('evTrayCount');
    const trayTotal = document.getElementById('evTrayTotal');
    const trayList = document.getElementById('evTrayList');
    const checkoutBtn = document.getElementById('evTrayCheckoutBtn');
    const clearBtn = document.getElementById('evTrayClearBtn');
    const cart = [];

    const syncRowDates = (row) => {
      const evSel = row.querySelector('.ev-tk-event');
      const dateSel = row.querySelector('.ev-tk-date');
      if (!evSel || !dateSel) return;
      const ev = EXPO_EVENTS[evSel.value] || EXPO_EVENTS['industry-forward'];
      const monthShort = (ev.calendar?.month || 'March 2027').split(' ')[0].slice(0, 3);
      const year = (ev.calendar?.month || 'March 2027').split(' ')[1] || '2027';
      const days = ev.calendar?.days || [18, 19, 20];
      const isVip = row.dataset.ticketTier === 'vip-executive';
      const opts = isVip ? [`All ${days.length} Days (${ev.dateShort})`] : [];
      days.forEach((d) => opts.push(`${String(d).padStart(2, '0')} ${monthShort} ${year}`));
      dateSel.innerHTML = opts.map((label) => `<option value="${label}">${label}</option>`).join('');
    };

    const renderTray = () => {
      const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
      const totalCost = cart.reduce((acc, item) => acc + item.qty * item.price, 0);
      if (trayCount) trayCount.textContent = `${totalQty} ${totalQty === 1 ? 'pass' : 'passes'} selected`;
      if (trayTotal) trayTotal.textContent = `$${totalCost}`;
      if (trayList) {
        if (!cart.length) {
          trayList.innerHTML = '<p class="ev-tray-empty">Click <strong>Add Pass &rarr;</strong> on any ticket left to build your exhibition booking.</p>';
        } else {
          trayList.innerHTML = cart
            .map(
              (item, idx) => `
            <div class="ev-tray-item">
              <div>
                <strong>${item.qty}&times; ${item.name} (${item.price === 0 ? 'FREE' : `$${item.price}`})</strong>
                <span>${item.eventTitle} &middot; ${item.date}</span>
              </div>
              <button type="button" class="ev-tray-rm" data-rm-idx="${idx}" aria-label="Remove pass">&times;</button>
            </div>`
            )
            .join('');
          trayList.querySelectorAll('[data-rm-idx]').forEach((btn) => {
            btn.addEventListener('click', () => {
              cart.splice(Number(btn.dataset.rmIdx), 1);
              renderTray();
            });
          });
        }
      }
      if (checkoutBtn) {
        if (cart.length) {
          const primary = cart[0];
          checkoutBtn.href = `visitor-registration.html?event=${encodeURIComponent(primary.eventSlug)}&pass=${encodeURIComponent(primary.tier)}&qty=${totalQty}`;
        } else {
          checkoutBtn.href = 'visitor-registration.html';
        }
      }
    };

    ticketRows.querySelectorAll('.ev-ticket-row').forEach((row) => {
      syncRowDates(row);
      row.querySelector('.ev-tk-event')?.addEventListener('change', () => syncRowDates(row));

      const qtyVal = row.querySelector('.ev-qty-val');
      row.querySelectorAll('[data-qty-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!qtyVal) return;
          const next = Math.max(1, Math.min(20, Number(qtyVal.textContent) + Number(btn.dataset.qtyAct)));
          qtyVal.textContent = String(next);
        });
      });

      const addBtn = row.querySelector('.ev-add-ticket-btn');
      addBtn?.addEventListener('click', () => {
        const tier = row.dataset.ticketTier || '1-day-trade';
        const name = row.dataset.ticketName || 'Exhibition Pass';
        const price = Number(row.dataset.ticketPrice || 0);
        const eventSlug = row.querySelector('.ev-tk-event')?.value || 'industry-forward';
        const eventTitle = (EXPO_EVENTS[eventSlug] || EXPO_EVENTS['industry-forward']).title;
        const date = row.querySelector('.ev-tk-date')?.value || '';
        const qty = Number(qtyVal?.textContent || 1);

        const existing = cart.find((c) => c.tier === tier && c.eventSlug === eventSlug && c.date === date);
        if (existing) {
          existing.qty = Math.min(20, existing.qty + qty);
        } else {
          cart.push({ tier, name, price, eventSlug, eventTitle, date, qty });
        }
        renderTray();
        if (addBtn) {
          const orig = 'Add Pass →';
          addBtn.textContent = 'Added ✓';
          setTimeout(() => {
            addBtn.textContent = orig;
          }, 1100);
        }
      });
    });

    clearBtn?.addEventListener('click', () => {
      cart.length = 0;
      renderTray();
    });

    renderTray();
  }
}

// Hydrate Individual Event Details Page (event-details.html?event=...)
const detailsHost = document.querySelector('#eventDetailsApp');
if (detailsHost) {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('event') || 'industry-forward';
  const ev = EXPO_EVENTS[slug] || EXPO_EVENTS['industry-forward'];

  document.title = `${ev.title} | ExpoSphere`;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  const setImg = (id, src, alt) => {
    const el = document.getElementById(id);
    if (el) {
      el.src = src;
      el.alt = alt;
    }
  };

  setImg('edHeroBg', ev.heroImage || ev.venueImage, `${ev.title} exhibition backdrop`);
  setImg('edHeroPoster', ev.image, ev.title);
  document.querySelectorAll('#ed-floor-plan a[href="floor-plan.html"]').forEach((a) => {
    a.href = `floor-plan.html?event=${ev.slug}`;
  });
  document.querySelectorAll('#eventDetailsApp a[href="exhibitor-registration.html"]').forEach((a) => {
    a.href = `exhibitor-registration.html?event=${ev.slug}`;
  });
  document.querySelectorAll('#eventDetailsApp a[href="visitor-registration.html"]').forEach((a) => {
    a.href = `visitor-registration.html?event=${ev.slug}`;
  });
  setText('edBreadcrumb', `HOME / EVENTS / ${ev.title.toUpperCase()}`);
  setText('edCategoryStatus', `${ev.category} · ${ev.status}`);
  setText('edTitle', ev.title);
  setText('edHeroSummary', ev.summary);
  setText('edHeroDate', ev.dateFull);
  setText('edHeroVenue', `${ev.venue} · ${ev.city}`);
  setText('edStatExhibitors', ev.duration.split('·')[1]?.trim() || '160+ Exhibitors');
  setText('edStatVisitors', ev.visitorScale);
  setText('edStatHalls', ev.hallsCount);
  setText('edStatPass', ev.passFee);

  setText('edAboutText', ev.about);
  setText('edPurposeText', ev.purpose);
  setImg('edAboutImg', ev.image, `${ev.title} floor preview`);

  setText('edOvStart', ev.startDate);
  setText('edOvEnd', ev.endDate);
  setText('edOvTime', ev.timings);
  setText('edOvVenue', ev.address);
  setText('edOvDuration', ev.duration);
  setText('edOvEntry', ev.entryInfo);
  setText('edOvHalls', ev.hallsCount);

  setImg('edVenueImg', ev.venueImage, `${ev.venue} exterior and concourse`);
  setText('edVenueTitle', `${ev.venue} (${ev.city})`);
  setText('edVenueAddr', ev.address);
  setText('edTravelMetro', ev.travel.metro);
  setText('edTravelAirport', ev.travel.airport);
  setText('edTravelFreight', ev.travel.freight);

  const hlList = document.getElementById('edHighlights');
  if (hlList) {
    hlList.innerHTML = ev.highlights.map((h) => `<li>✓ ${h}</li>`).join('');
  }

  const targetWrap = document.getElementById('edTargets');
  if (targetWrap) {
    targetWrap.innerHTML = ev.targets.map((t) => `<span class="event-chip">${t}</span>`).join('');
  }

  const expectWrap = document.getElementById('edExpectGrid');
  if (expectWrap) {
    expectWrap.innerHTML = `
      <div class="ed-expect-spotlight">
        <img src="${ev.image}" alt="${ev.title} experience">
        <div class="ed-expect-spot-overlay">
          <span class="eyebrow" style="color:var(--coral-bright)">ON THE SHOW FLOOR</span>
          <h3>Designed for Hands-On Discovery</h3>
          <p>Walk live aisles, test real equipment, and meet decision-makers across ${ev.hallsCount}.</p>
        </div>
      </div>
      <div class="ed-expect-cards">
        ${ev.expect
          .map(
            (item, idx) => `
          <div class="ed-expect-item">
            <b>0${idx + 1}</b>
            <div>
              <h4>${item.title}</h4>
              <p>${item.desc}</p>
            </div>
          </div>`
          )
          .join('')}
      </div>`;
  }

  const exhWrap = document.getElementById('edExhibitors');
  if (exhWrap) {
    exhWrap.innerHTML = ev.exhibitors
      .map(
        (ex) => `
      <div class="ed-brand-card">
        <div class="ed-brand-top">
          <span class="ed-brand-monogram">${ex.name.slice(0, 2).toUpperCase()}</span>
          <span class="ed-brand-tier ${ex.tier.includes('Sponsor') || ex.tier.includes('Partner') ? 'is-partner' : ''}">${ex.tier}</span>
        </div>
        <h4>${ex.name}</h4>
        <p>${ex.sector}</p>
        <div class="ed-brand-foot">
          <span>Booth ${ex.booth}</span>
          <a class="text-link" href="floor-plan.html?event=${ev.slug}">Locate ↗</a>
        </div>
      </div>`
      )
      .join('');
  }

  const schedBox = document.getElementById('edScheduleList');
  const renderDay = (day) => {
    document.querySelectorAll('[data-ed-day]').forEach((b) => b.classList.toggle('active', b.dataset.edDay === String(day)));
    if (schedBox) {
      schedBox.innerHTML = (ev.schedule[day] || ev.schedule[1])
        .map(
          ([time, title, loc, track, speaker]) => `
        <div class="ed-agenda-card">
          <div class="ed-agenda-time">
            <strong>${time}</strong>
            <span class="ed-agenda-track">${track}</span>
          </div>
          <div class="ed-agenda-main">
            <h4>${title}</h4>
            <p>${speaker}</p>
          </div>
          <span class="ed-agenda-loc">⌖ ${loc}</span>
        </div>`
        )
        .join('');
    }
  };
  document.querySelectorAll('[data-ed-day]').forEach((b) => b.addEventListener('click', () => renderDay(b.dataset.edDay)));
  renderDay(1);

  // Related Upcoming Events
  const relatedWrap = document.getElementById('edRelatedGrid');
  if (relatedWrap) {
    const others = Object.values(EXPO_EVENTS).filter((item) => item.slug !== ev.slug).slice(0, 3);
    relatedWrap.innerHTML = others
      .map(
        (item) => `
      <a class="event-card" href="event-details.html?event=${item.slug}">
        <div class="event-art">
          <img src="${item.image}" alt="${item.title}">
          <span class="event-date">${item.dateShort}</span>
          <span class="art-label">${item.title}</span>
        </div>
        <div class="event-body">
          <span class="eyebrow">${item.category}</span>
          <h3>${item.title}</h3>
          <div class="meta">⌖ ${item.venue} · ${item.city}</div>
          <span class="text-link">View Event Details →</span>
        </div>
      </a>`
      )
      .join('');
  }

  // Interactive FAQ Accordion
  document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.ed-faq-item');
      item?.classList.toggle('open');
    });
  });
}
