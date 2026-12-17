export type IconKey =
  | "target"
  | "lightbulb"
  | "cog"
  | "users"
  | "trendingUp"
  | "eye"
  | "shield"
  | "landmark"
  | "umbrella"
  | "flag"
  | "mountain"
  | "search"
  | "compass"
  | "play"
  | "barChart"
  | "heartHandshake"
  | "award"
  | "sparkles";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ValueItem {
  title: string;
  subtitle: string;
  icon: IconKey;
}

export interface PositioningItem {
  number: string;
  title: string;
  description: string;
}

export interface TrainingProgramme {
  number: string;
  name: string;
  description: string;
  format: string;
  duration: string;
}

export interface PillarItem {
  number: string;
  id: string;
  eyebrow: string;
  name: string;
  category: string;
  tagline: string;
  leadStatement: string;
  icon: IconKey;
  programmes: TrainingProgramme[];
  outcomes: string[];
}

export interface DomainItem {
  number: string;
  id: string;
  name: string;
  category: string;
  tagline: string;
  leadStatement: string;
  icon: IconKey;
  programmes: TrainingProgramme[];
  outcomes: string[];
}

export interface MethodologyStep {
  number: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface CycleStage {
  label: string;
  description: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  bio: string;
  image: string;
}

export interface MeraPathStat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel?: string;
  isTextOnly?: boolean;
  displayText?: string;
}

/**
 * Contact details in the reference PDF (page 12) are placeholders.
 * Keep verified values null until confirmed by MeraPath / ABHIGYAN.
 */
export const SITE_CONFIG = {
  brandName: "ABHIGYAN",
  brandSubtitle: "Learning & Leadership",
  parentOrg: "MeraPath Limited",
  heroTagline: "Transforming Knowledge into Performance.",
  contactEmail: null as string | null,
  contactPhone: null as string | null,
  contactWebsite: null as string | null,
  contactPlaceholders: {
    email: "[add email address]",
    phone: "[add phone number]",
    website: "[add website]",
  },
};

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About Us", href: "#about", id: "about" },
  { label: "Our Framework", href: "#framework", id: "framework" },
  { label: "Programmes", href: "#programmes", id: "programmes" },
  { label: "Industries", href: "#industries", id: "industries" },
  { label: "Our Team", href: "#team", id: "team" },
  { label: "MeraPath", href: "#merapath", id: "merapath" },
];

export const DELIVERY_MODES = [
  "Simulations",
  "Labs",
  "Challenges",
  "Drills",
];

export const VALUES: ValueItem[] = [
  {
    title: "Curiosity",
    subtitle: "to Learn",
    icon: "lightbulb",
  },
  {
    title: "Commitment",
    subtitle: "to People",
    icon: "users",
  },
  {
    title: "Drive",
    subtitle: "for Excellence",
    icon: "trendingUp",
  },
];

export const POSITIONING: PositioningItem[] = [
  {
    number: "01",
    title: "Experience-led",
    description:
      "Every pillar is delivered as practical interventions, not lectures, so learning is felt before it is explained.",
  },
  {
    number: "02",
    title: "One integrated framework",
    description:
      "Seven pillars that move from setting direction to building digital awareness, designed to work together or stand alone.",
  },
  {
    number: "03",
    title: "Tailored to your context",
    description:
      "We begin with your business challenge, then shape content, scenarios, format and duration around it.",
  },
  {
    number: "04",
    title: "Measured for impact",
    description:
      "Each engagement is anchored to behaviours and business outcomes that can be reviewed and tracked.",
  },
];

export const PILLARS: PillarItem[] = [
  {
    number: "01",
    id: "sankalp",
    eyebrow: "SETTING DIRECTION",
    name: "SANKALP",
    category: "Goal Setting",
    tagline: "Clarity of purpose. Commitment to results.",
    leadStatement: "Turn organisational vision into goals every person owns.",
    icon: "target",
    programmes: [
      {
        number: "01",
        name: "Vision-to-Goal Alignment",
        description: "Link company vision to team and individual goals.",
        format: "Facilitated workshop",
        duration: "1 day",
      },
      {
        number: "02",
        name: "SMART Goals & OKRs",
        description: "Write sharp, measurable objectives and key results.",
        format: "Hands-on workshop",
        duration: "1 day",
      },
      {
        number: "03",
        name: "Ownership & Accountability Workshop",
        description: "Build ownership through commitments and peer check-ins.",
        format: "Interactive lab",
        duration: "Half day",
      },
    ],
    outcomes: [
      "Aligned priorities across every level",
      "Goals that are measurable and trackable",
      "A culture of ownership",
    ],
  },
  {
    number: "02",
    id: "navachar",
    eyebrow: "ENCOURAGING INNOVATION",
    name: "NAVACHAR",
    category: "Innovation",
    tagline: "Think differently. Create possibilities.",
    leadStatement: "Make innovation a repeatable discipline, not a lucky spark.",
    icon: "lightbulb",
    programmes: [
      {
        number: "01",
        name: "Design Thinking Workshops",
        description: "Solve a real business challenge, user-first.",
        format: "Immersive workshop",
        duration: "1–2 days",
      },
      {
        number: "02",
        name: "Creative Problem-Solving Labs",
        description: "Crack stubborn problems with fresh thinking tools.",
        format: "Lab with rotating teams",
        duration: "Half to 1 day",
      },
      {
        number: "03",
        name: "Building Innovation Culture",
        description: "Build everyday habits that keep new ideas flowing.",
        format: "Culture workshop",
        duration: "1 day",
      },
    ],
    outcomes: [
      "A healthy pipeline of ideas",
      "Sharper, more creative problem solving",
      "A curiosity-led culture",
    ],
  },
  {
    number: "03",
    id: "kriyanvayan",
    eyebrow: "IMPLEMENTING IDEAS",
    name: "KRIYANVAYAN",
    category: "Implementation",
    tagline: "Convert ideas into measurable action.",
    leadStatement: "Turn decisions into delivered, measurable results.",
    icon: "cog",
    programmes: [
      {
        number: "01",
        name: "Execution Excellence",
        description: "Build a steady rhythm of planning and follow-through.",
        format: "Practice lab",
        duration: "1 day",
      },
      {
        number: "02",
        name: "Continuous Improvement",
        description: "Fix real processes with Lean and Kaizen tools.",
        format: "Hands-on lab",
        duration: "1 day",
      },
      {
        number: "03",
        name: "Project Management Essentials",
        description: "Plan, run and close a project in a live simulation.",
        format: "Simulation workshop",
        duration: "1–2 days",
      },
    ],
    outcomes: [
      "Faster journey from decision to delivery",
      "Smoother adoption of change",
      "Impact that can be measured",
    ],
  },
  {
    number: "04",
    id: "samanvay",
    eyebrow: "CREATING COHESIVE TEAMS",
    name: "SAMANVAY",
    category: "Team Building & Collaboration",
    tagline: "Together we connect. Together we achieve.",
    leadStatement: "Build trust and teamwork through shared experiences.",
    icon: "users",
    programmes: [
      {
        number: "01",
        name: "Experiential Team-Building Challenges",
        description: "Outdoor and indoor missions that build real teamwork.",
        format: "Outbound or indoor",
        duration: "1–2 days",
      },
      {
        number: "02",
        name: "Trust & Collaboration Exercises",
        description: "Exercises that open up communication and trust.",
        format: "Facilitated exercises",
        duration: "Half day",
      },
      {
        number: "03",
        name: "Leadership Offsites",
        description: "Strategy and bonding offsites for senior teams.",
        format: "Offsite",
        duration: "1–2 days",
      },
    ],
    outcomes: [
      "Higher trust within teams",
      "Collaboration across functions",
      "Stronger morale and cohesion",
    ],
  },
  {
    number: "05",
    id: "pragati",
    eyebrow: "DEVELOPING PEOPLE",
    name: "PRAGATI",
    category: "Growth & Development",
    tagline: "Build capabilities. Accelerate performance.",
    leadStatement: "Grow the skills that lift people and performance together.",
    icon: "trendingUp",
    programmes: [
      {
        number: "01",
        name: "Leadership & Managerial Development",
        description: "Practise coaching, delegation and feedback.",
        format: "Cohort programme",
        duration: "2–3 days",
      },
      {
        number: "02",
        name: "Sales & Customer Excellence",
        description: "Sharpen selling and service through role-play.",
        format: "Practice studio",
        duration: "1–2 days",
      },
      {
        number: "03",
        name: "Communication & Personal Effectiveness",
        description: "Build clear communication and better work habits.",
        format: "Skills clinic",
        duration: "1 day",
      },
    ],
    outcomes: [
      "A stronger leadership pipeline",
      "Higher sales and service quality",
      "More effective workplace habits",
    ],
  },
  {
    number: "06",
    id: "pragya",
    eyebrow: "STRENGTHENING LEADERSHIP",
    name: "PRAGYA",
    category: "Strategic Thinking & Leadership",
    tagline: "Think deeper. Lead wiser. Inspire greater.",
    leadStatement: "Help senior leaders think strategically and decide wisely.",
    icon: "eye",
    programmes: [
      {
        number: "01",
        name: "Strategic Thinking Simulations",
        description: "Lead a simulated business through market shocks.",
        format: "Business simulation",
        duration: "1–2 days",
      },
      {
        number: "02",
        name: "Executive Decision-Making Workshops",
        description: "Decide under pressure and spot your own biases.",
        format: "Case-room workshop",
        duration: "1 day",
      },
      {
        number: "03",
        name: "Leadership Motivation, Coaching & Mentoring",
        description: "Coaching circles that grow motivated leaders.",
        format: "Coaching circles",
        duration: "3–6 months",
      },
    ],
    outcomes: [
      "Stronger strategic decisions",
      "Confident, reflective senior leadership",
      "A living mentoring culture",
    ],
  },
  {
    number: "07",
    id: "cyber-saarthi",
    eyebrow: "BUILDING DIGITAL AWARENESS",
    name: "CYBER SAARTHI",
    category: "Digital Awareness & Cyber Safety",
    tagline: "Stay aware. Stay alert. Stay secure.",
    leadStatement: "Make every employee the first line of cyber defence.",
    icon: "shield",
    programmes: [
      {
        number: "01",
        name: "Phishing & Social Engineering Simulations",
        description: "Spot phishing and impersonation in safe simulations.",
        format: "Simulation",
        duration: "2–4 hours per wave",
      },
      {
        number: "02",
        name: "Digital Hygiene & Data Privacy Workshops",
        description: "Learn safe habits for passwords, devices and data.",
        format: "Practice stations",
        duration: "Half day",
      },
      {
        number: "03",
        name: "Cyber Incident Response & Safe Digital Practices",
        description: "Practise detecting and reporting a cyber incident.",
        format: "Tabletop drill",
        duration: "Half to 1 day",
      },
    ],
    outcomes: [
      "Reduced human-risk exposure",
      "Faster reporting of incidents",
      "Shared responsibility for security",
    ],
  },
];

export const DOMAINS: DomainItem[] = [
  {
    number: "01",
    id: "bfsi",
    name: "BFSI",
    category: "Banking & Financial Services",
    tagline: "Trust, compliance and customer confidence, built through practice.",
    leadStatement: "Build customer trust and compliance through practice.",
    icon: "landmark",
    programmes: [
      {
        number: "01",
        name: "Customer Conversations & Ethical Selling",
        description: "Role-play needs-based, ethical customer conversations.",
        format: "Practice studio",
        duration: "1–2 days",
      },
      {
        number: "02",
        name: "Cyber & Fraud Awareness for Financial Teams",
        description: "Fraud and data-safety drills for banking teams.",
        format: "Simulation and drill",
        duration: "Half to 1 day",
      },
      {
        number: "03",
        name: "Branch & Team Leadership Development",
        description: "Coaching and performance skills for branch heads.",
        format: "Cohort programme",
        duration: "2–3 days",
      },
    ],
    outcomes: [
      "Stronger customer trust",
      "Safer data and fraud practices",
      "Capable branch leadership",
    ],
  },
  {
    number: "02",
    id: "insurance",
    name: "INSURANCE",
    category: "Life, General & Health Insurance",
    tagline: "Protect more people. Honour every promise.",
    leadStatement: "Strengthen the skills behind every insurance promise.",
    icon: "umbrella",
    programmes: [
      {
        number: "01",
        name: "Advisor Excellence & Needs-Based Selling",
        description: "Needs-based selling and renewal conversations.",
        format: "Practice studio",
        duration: "1–2 days",
      },
      {
        number: "02",
        name: "Claims & Service Excellence",
        description: "Handle the claim journey with empathy and clarity.",
        format: "Simulation workshop",
        duration: "1 day",
      },
      {
        number: "03",
        name: "Agency Leadership & Team Building",
        description: "Motivate agency teams and build a shared rhythm.",
        format: "Cohort and team challenge",
        duration: "1–2 days",
      },
    ],
    outcomes: [
      "Better advisor productivity",
      "Improved claim experience",
      "Cohesive agency teams",
    ],
  },
  {
    number: "03",
    id: "leadership",
    name: "LEADERSHIP",
    category: "Leadership Development",
    tagline: "Lead with clarity. Grow leaders at every level.",
    leadStatement: "Develop leaders at every level, from first role to the top.",
    icon: "flag",
    programmes: [
      {
        number: "01",
        name: "First-Time Manager Programme",
        description: "Help new managers move from doing to leading.",
        format: "Cohort programme",
        duration: "2–3 days",
      },
      {
        number: "02",
        name: "Strategic Leadership Simulations",
        description: "Business simulations that sharpen strategic judgement.",
        format: "Business simulation",
        duration: "1–2 days",
      },
      {
        number: "03",
        name: "Coaching, Mentoring & Succession Circles",
        description: "Mentoring that prepares the next line of leaders.",
        format: "Coaching circles",
        duration: "3–6 months",
      },
    ],
    outcomes: [
      "A stronger leadership pipeline",
      "Confident, reflective senior leaders",
      "A living mentoring culture",
    ],
  },
  {
    number: "04",
    id: "outbound-training",
    name: "OUTBOUND TRAINING",
    category: "Experiential Outdoor Learning",
    tagline: "Take people out of routine. Bring teams back together.",
    leadStatement: "Step out of the office, come back a stronger team.",
    icon: "mountain",
    programmes: [
      {
        number: "01",
        name: "Experiential Team-Building Challenges",
        description: "Outdoor and indoor missions with guided reflection.",
        format: "Outbound or indoor",
        duration: "1–2 days",
      },
      {
        number: "02",
        name: "Leadership in the Outdoors",
        description: "See how people lead and decide under pressure.",
        format: "Outdoor lab",
        duration: "1–2 days",
      },
      {
        number: "03",
        name: "Leadership Offsites",
        description: "Offsites that align senior teams on direction.",
        format: "Offsite",
        duration: "1–2 days",
      },
    ],
    outcomes: [
      "Higher trust within teams",
      "Leadership learning that sticks",
      "Stronger morale and cohesion",
    ],
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: "01",
    title: "Understand Your Needs",
    description:
      "We diagnose your organisational priorities, team dynamics, and capability gaps before proposing a single session.",
    icon: "search",
  },
  {
    number: "02",
    title: "Design Tailored Solutions",
    description:
      "Content, real-world scenarios, delivery format, and duration are shaped specifically around your business challenge.",
    icon: "compass",
  },
  {
    number: "03",
    title: "Deliver Engaging Learning",
    description:
      "Practical simulations, labs, challenges, and drills ensure participants feel and practise every concept.",
    icon: "play",
  },
  {
    number: "04",
    title: "Measure Real Impact",
    description:
      "Every engagement is anchored to observable behaviours and business outcomes that can be reviewed and tracked.",
    icon: "barChart",
  },
];

export const EXPERIENTIAL_CYCLE: CycleStage[] = [
  {
    label: "Experience",
    description: "Engage in realistic simulations, labs, challenges, and drills.",
  },
  {
    label: "Reflect",
    description: "Examine decisions, behaviours, and team patterns with guided debriefs.",
  },
  {
    label: "Learn",
    description: "Distil practical frameworks and sharper mental models.",
  },
  {
    label: "Apply",
    description: "Translate insights into workplace commitments and action plans.",
  },
  {
    label: "Sustain",
    description: "Reinforce new habits through follow-through and measurable tracking.",
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: "Mr. Devesh Dewangan",
    designation: "Project Director",
    bio: "Certified corporate trainer with two decades in Learning & Development, expert in designing and delivering impactful learning interventions that drive professional and organisational growth. Specialises in capacity building, outbound programmes, keynote speaking and live digital training, using discovery-based and experiential learning with storytelling.",
    image: "/images/team/devesh-dewangan.png",
  },
  {
    name: "Mr. Ravi Rautela",
    designation: "Senior Vice President (Strategy & Business)",
    bio: "Distinguished business leader with 22+ years of experience in strategy, innovation and technology-driven enterprises. He champions business transformation, cultivates strategic alliances and empowers entrepreneurial ecosystems, delivering sustainable growth and long-term organisational impact.",
    image: "/images/team/ravi-rautela.png",
  },
  {
    name: "Dr. Shaakti Arora",
    designation: "Senior Strategic Advisor",
    bio: "Brings over 21 years of academic experience, including five years in cyber security, and has led over 100 awareness sessions across institutions, government bodies and industry. A Certified Trainer partnering with Times of India on regional campaigns.",
    image: "/images/team/shaakti-arora.png",
  },
  {
    name: "Mr. Amit Gupta",
    designation: "Senior IT Compliance & Digital Transformation Advisor",
    bio: "Seasoned IT leader with over 30 years of experience in compliance, audits and digital transformation. For the past decade he has advised risk and advisory practices on IT contract reviews and provided optimisation for domestic and multinational clients, and leads senior roles in governance leadership.",
    image: "/images/team/amit-gupta.png",
  },
  {
    name: "Mr. Vishu Ruhela",
    designation: "Senior SAP Consultant",
    bio: "Sales Learning & Development professional with 16+ years of experience driving sales capability, productivity and performance transformation across Agri-Inputs, Consumer Electronics, ERP/SAP, Fire Safety and B2B. Experienced in designing PAN-India learning strategies, sales training, leadership development, behavioural training, onboarding and competency-building programmes.",
    image: "/images/team/vishu-ruhela.png",
  },
  {
    name: "Ms. Parul Chaudhary",
    designation: "Sr. Information Security Architect, Optum Global Solutions",
    bio: "Enterprise security professional with 16+ years of experience across middleware, cloud and security architecture. Her credentials include Microsoft Azure Architecture and Security certifications, Azure Fundamentals, Azure Administrator Associate and Google Cloud Associate Cloud Engineer, supported by a degree from Birla Institute of Technology, Mesra.",
    image: "/images/team/parul-chaudhary.png",
  },
  {
    name: "Dr. K.V. Neel",
    designation: "Cyber & Digital Forensic Expert",
    bio: "Known professionally as Dr. Mr. OoPpSs, he is associated with ethical hacking, penetration testing, digital forensics and cyber-intelligence training. His LinkedIn profile lists advanced credentials including CEH, CHFI, ECIH, ECSA, C|HFI, OSCP and OSWP, alongside extensive training work with law-enforcement agencies. Associated with the Government of India.",
    image: "/images/team/kv-neel.png",
  },
  {
    name: "Dr. Ankur Singh Bist",
    designation: "Professor and HOD",
    bio: "Professor and CSE academic at Graphic Era-Hill, Bhimtal, with a Ph.D. in Computer Science & Engineering from Shri Venkateshwara University and an M.Tech from GBPUAT. His research spans artificial intelligence and computer virology. He has received the Young Scientist Award (2016) and AI Medal of Honour (2024), with 100+ research papers reported in scholarly sources.",
    image: "/images/team/ankur-singh-bist.png",
  },
  {
    name: "Mr. Nitin Pandey",
    designation: "Global Cybersecurity Researcher & Industry Veteran",
    bio: "Cybersecurity professional with over 18 years of experience in cybersecurity research, cyber intelligence, digital forensics, OSINT and cybercrime investigations. He has delivered expert workshops and training sessions across India and internationally, working with students, professionals and law-enforcement communities. He has received several international recognitions, including the International Award of Honour (2024) and the Cyber Forensics and Security International Trainer Award (2023). He is also recognized among India's Top 100 Cybersecurity Influencers (CF100 2025).",
    image: "/images/team/nitin-pandey.png",
  },
];

export const MERAPATH_INFO = {
  eyebrow: "ABOUT MERAPATH LIMITED",
  heading: "Who We Are.",
  leadStatement:
    "A nationally recognised organisation committed to advancing skill development, capacity building and livelihood enhancement across India.",
  description:
    "Founded in 2004, MeraPath Limited has built over two decades of proven expertise and has emerged as a trusted implementing agency for flagship Government and PSU purpose-led initiatives.",
  bridgeNote:
    "ABHIGYAN is the corporate training initiative of MeraPath Limited — bringing two decades of large-scale delivery experience to organisational learning and leadership development.",
  initiatives: [
    "Digital Literacy",
    "Skill India",
    "Jal Jeevan Mission",
    "Lakhpati Didi",
    "Farmers Training",
  ],
  stats: [
    {
      value: 2004,
      label: "Established",
      sublabel: "Over two decades of delivery",
    },
    {
      value: 14,
      suffix: "+",
      label: "States",
      sublabel: "Presence across India",
    },
    {
      value: 100,
      suffix: "+",
      label: "Districts",
      sublabel: "Presence across India",
    },
    {
      value: 500,
      suffix: "+",
      label: "Blocks",
      sublabel: "Reached",
    },
    {
      value: 8000,
      suffix: "+",
      label: "Gram Panchayats",
      sublabel: "Reached",
    },
    {
      value: 5,
      suffix: " Lakh+",
      label: "Beneficiaries",
      sublabel: "Trained",
    },
    {
      value: 250,
      suffix: "+",
      label: "Professional Team",
      sublabel: "Dedicated practitioners",
    },
    {
      value: 7,
      suffix: "+",
      label: "ISO & QCI",
      sublabel: "Certifications",
    },
    {
      value: 0,
      isTextOnly: true,
      displayText: "MSME",
      label: "Registered",
      sublabel: "Verified enterprise status",
    },
  ] as MeraPathStat[],
};

export const CONTACT_AREA_OPTIONS = [
  "Integrated Framework (Multi-Pillar Journey)",
  "01 · SANKALP (Goal Setting)",
  "02 · NAVACHAR (Innovation)",
  "03 · KRIYANVAYAN (Implementation)",
  "04 · SAMANVAY (Team Building & Collaboration)",
  "05 · PRAGATI (Growth & Development)",
  "06 · PRAGYA (Strategic Thinking & Leadership)",
  "07 · CYBER SAARTHI (Digital Awareness & Cyber Safety)",
  "Domain: BFSI – Banking & Financial Services",
  "Domain: Insurance – Life, General & Health",
  "Domain: Leadership Development",
  "Domain: Outbound Training",
];
