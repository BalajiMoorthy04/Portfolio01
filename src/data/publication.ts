export interface ChapterMeta {
  id: string;
  number: string;
  title: string;
}

export interface ProfileConfig {
  publicationTitle: string;
  publicationSubtitle: string;
  issueYear: string;
  name: string;
  shortName: string;
  field: string;
  role: string;
  college: string;
  degree: string;
  graduationYear: number;
  direction: string;
  portraitUrl: string;
  subjectPortraitUrl: string;
  coverStatement: string;
  shortBio: string;
  philosophy: string;
  interests: string[];
  currentFocus: string[];
  links: {
    email: string;
    emailIsPlaceholder: boolean;
    github: string;
    githubIsPlaceholder: boolean;
    linkedin: string;
    linkedinIsPlaceholder: boolean;
    resume: string;
    resumeIsPlaceholder: boolean;
  };
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  status: string;
  shortIntro: string;
  overview: string;
  problemMotivation: string;
  concept: string;
  proposedSolution: string;
  architecture: {
    summary: string;
    subsystems: { code: string; name: string; role: string }[];
    flows: string[];
  };
  technicalWorkflow: string[];
  components: string[];
  technologiesUsed: { name: string; purpose: string }[];
  developmentProcess: string[];
  designDecisions: { decision: string; rationale: string }[];
  limitations: string[];
  actualContribution: string;
  futureImprovements: string[];
  challenges: string[];
  lessonsLearned: string[];
  coverImage?: string;
  relatedToolkitIds: string[];
  links: {
    github?: string;
    demo?: string;
  };
}

export interface ToolkitCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  technologies: string[];
  relatedProjectIds: string[];
  usedFor: string;
  currentLearningFocus: string;
}

export interface FieldNoteEntry {
  id: string;
  entryNumber: string;
  title: string;
  date: string;
  category:
    | "Learning"
    | "Experiments"
    | "Technical Observations"
    | "Project Reflections"
    | "Ideas"
    | "Challenges"
    | "Discoveries";
  preview: string;
  content: string[];
  isPlaceholder?: boolean;
}

export interface RecordEntry {
  id: string;
  year: string;
  date?: string;
  status: "Completed" | "In Progress" | "Planned" | "Expected";
  category:
    | "Education"
    | "Projects"
    | "Learning Milestones"
    | "Hackathons"
    | "Hackathons & Projects"
    | "Research"
    | "Certifications"
    | "Achievements";
  event: string;
  description: string;
  highlights?: { label: string; detail: string }[];
  relatedProjectId?: string;
  isPlaceholder?: boolean;
}

export interface InterviewPrompt {
  number: string;
  question: string;
  answer: string;
}

export const SUBJECT_INTERVIEW: InterviewPrompt[] = [
  {
    number: "Q.01",
    question: "Who are you?",
    answer:
      "I am Balaji M, an undergraduate student pursuing Artificial Intelligence and Data Science at M. Kumarasamy College of Engineering, graduating in 2028. I learn best by building things, testing ideas in practice, and staying curious.",
  },
  {
    number: "Q.02",
    question: "What are you currently exploring?",
    answer:
      "Right now, I am deepening my foundations in SQL, Python, and data visualization while refining the system architecture and embedded decision logic behind DARKWAVE.",
  },
  {
    number: "Q.03",
    question: "What draws you to data and technology?",
    answer:
      "I am drawn to how structured analysis turns raw, noisy observations into clarity—and how practical engineering can translate an idea on paper into a tangible system.",
  },
  {
    number: "Q.04",
    question: "What are you trying to build?",
    answer:
      "I focus on analytical workflows and meaningful prototypes—such as DARKWAVE, an autonomous solar-powered buoy concept designed to support underwater vegetation during low-light marine conditions.",
  },
  {
    number: "Q.05",
    question: "Where are you heading?",
    answer:
      "I am working toward becoming a Data Analyst—continuing to bridge analytical reasoning, data technology, and applied AI systems as my studies and projects evolve.",
  },
];

export const CHAPTERS: ChapterMeta[] = [
  { id: "cover", number: "00", title: "Cover" },
  { id: "subject", number: "01", title: "The Subject" },
  { id: "work", number: "02", title: "Selected Work" },
  { id: "toolkit", number: "03", title: "The Toolkit" },
  { id: "notes", number: "04", title: "Field Notes" },
  { id: "record", number: "05", title: "The Record" },
  { id: "colophon", number: "06", title: "Colophon" },
];

export const PROFILE: ProfileConfig = {
  publicationTitle: "INDEX",
  publicationSubtitle: "An Ongoing Study of Balaji",
  issueYear: "2026",
  name: "Balaji M",
  shortName: "Balaji",
  field: "Artificial Intelligence & Data Science",
  role: "Undergraduate Student · Aspiring Data Analyst",
  college: "M. Kumarasamy College of Engineering",
  degree: "B.Tech in Artificial Intelligence and Data Science",
  graduationYear: 2028,
  direction: "Data Analytics, Data Science, AI & Practical Engineering",
  portraitUrl: "/images/balaji.jpg",
  subjectPortraitUrl: "/images/balaji-subject.jpg",
  coverStatement: "AN ONGOING STUDY OF THE THINGS I BUILD.",
  shortBio:
    "I am an Artificial Intelligence and Data Science student at M. Kumarasamy College of Engineering, graduating in 2028. I learn through curiosity—exploring data, analytical thinking, and practical systems by building tangible prototypes and observing how they behave.",
  philosophy:
    "Understanding is earned through iteration: ask a clear question, build a working model, examine where it breaks, and refine the thinking.",
  interests: [
    "Data Analytics & Visualization",
    "Data Science & Statistical Reasoning",
    "Artificial Intelligence Systems",
    "Environmental & Embedded Problem-Solving",
  ],
  currentFocus: [
    "Deepening analytical fluency in SQL, Python, and structured data exploration",
    "Designing clear, decision-ready data visualizations",
    "Refining the architecture and embedded logic behind DARKWAVE",
  ],
  links: {
    email: "itzbala04@gmail.com",
    emailIsPlaceholder: false,
    github: "https://github.com/BalajiMoorthy04",
    githubIsPlaceholder: false,
    linkedin: "https://www.linkedin.com/in/balaji-m-112ba2390/",
    linkedinIsPlaceholder: false,
    resume: "/resume/balaji-resume.pdf",
    resumeIsPlaceholder: false,
  },
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "darkwave",
    number: "01",
    title: "DARKWAVE",
    subtitle: "AI-Powered Autonomous Marine Ecosystem Restoration Buoy",
    year: "2026",
    category: "Environmental AI & Embedded Systems",
    status: "Applied for Patent",
    shortIntro:
      "An autonomous solar-powered buoy concept designed to support underwater vegetation conservation through emergency illumination in low-light marine conditions.",
    overview:
      "DARKWAVE is an engineering and research exploration focused on protecting submerged aquatic vegetation during prolonged low-light periods. By combining ambient underwater light sensing, solar power harvesting, and threshold-driven decision logic on an embedded controller, the buoy is designed to deliver targeted underwater illumination only when natural light falls below critical levels.",
    problemMotivation:
      "Submerged aquatic vegetation anchors coastal biodiversity, stabilizes sediment, and supports marine ecosystems. Sudden turbidity spikes, algal blooms, and extended overcast periods can sharply reduce underwater photosynthetically active light, placing vegetation under stress.",
    concept:
      "Deploy an off-grid, solar-charged surface buoy anchored above vulnerable underwater vegetation beds, equipped with submerged light sensing and dual-spectrum underwater lighting modules coordinated by onboard decision logic.",
    proposedSolution:
      "Continuously sample ambient underwater illuminance using a BH1750 sensor, evaluate light deficits against Li-ion battery reserves on an ESP32 microcontroller, activate underwater lighting modules during critical low-light windows, and transmit status telemetry over LoRa.",
    architecture: {
      summary:
        "Closed-loop environmental sensing, power-aware decision logic, underwater lighting actuation, and long-range LoRa telemetry.",
      subsystems: [
        {
          code: "SYS-01",
          name: "BH1750 Light Sensor",
          role: "Captures digital ambient lux measurements at vegetation depth via I2C.",
        },
        {
          code: "SYS-02",
          name: "Solar + Li-Ion Power",
          role: "Harvests solar energy and regulates battery storage for autonomous deployment.",
        },
        {
          code: "SYS-03",
          name: "ESP32 Controller",
          role: "Polls environmental sensors, tracks power state, and executes control logic.",
        },
        {
          code: "SYS-04",
          name: "Decision Logic",
          role: "Evaluates lux deficits against battery state-of-charge to schedule illumination.",
        },
        {
          code: "SYS-05",
          name: "Underwater Lighting Modules",
          role: "Provides targeted emergency illumination when natural light is insufficient.",
        },
        {
          code: "SYS-06",
          name: "LoRa Communication",
          role: "Relays low-power environmental and battery telemetry packets to shore.",
        },
      ],
      flows: [
        "BH1750 Sensor → ESP32 Controller (I2C Lux Telemetry)",
        "Solar + Li-Ion Power → ESP32 Controller (Regulated Supply & Battery State)",
        "ESP32 Controller → Decision Logic (Threshold & Power-Budget Evaluation)",
        "Decision Logic → Underwater Lighting Modules (PWM Illumination Control)",
        "ESP32 Controller → LoRa Communication (Remote Monitoring Packets)",
      ],
    },
    technicalWorkflow: [
      "Sample underwater ambient lux periodically using the BH1750 sensor.",
      "Read battery voltage and solar charging state to determine available energy budget.",
      "Compare ambient lux against low-light threshold curves for aquatic vegetation.",
      "Trigger underwater lighting modules only when both light deficit and safe battery reserve conditions are met.",
      "Transmit periodic environmental monitoring status packets via LoRa.",
    ],
    components: [
      "ESP32 Microcontroller",
      "BH1750 Ambient Light Sensor",
      "LoRa Transceiver Module",
      "Solar Panel & Charge Controller",
      "Lithium-Ion Battery Pack",
      "Underwater Lighting Modules",
      "Environmental Monitoring Enclosure",
    ],
    technologiesUsed: [
      {
        name: "ESP32",
        purpose: "Central embedded controller managing sensing, logic, and telemetry.",
      },
      {
        name: "BH1750 Light Sensor",
        purpose: "Digital I2C ambient illuminance measurement.",
      },
      {
        name: "LoRa Communication",
        purpose: "Long-range, low-power wireless telemetry transmission.",
      },
      {
        name: "Solar & Li-Ion Power",
        purpose: "Off-grid energy harvesting and regulated storage.",
      },
      {
        name: "Underwater Lighting Modules",
        purpose: "Targeted emergency illumination for submerged vegetation.",
      },
    ],
    developmentProcess: [
      "Defined the ecological motivation and low-light conservation problem statement.",
      "Mapped subsystem boundaries across sensing, power, compute, lighting, and telemetry.",
      "Specified threshold-driven control logic balancing illumination against battery longevity.",
      "Prepared hardware component selection for staged benchtop prototyping (in progress).",
    ],
    designDecisions: [
      {
        decision: "ESP32 + I2C BH1750 over analog photoresistors",
        rationale:
          "Digital lux output avoids manual ADC calibration drift and simplifies threshold tuning.",
      },
      {
        decision: "Deterministic threshold logic before onboard ML",
        rationale:
          "Keeps power consumption predictable and system behavior transparent on a solar/Li-ion budget.",
      },
      {
        decision: "LoRa telemetry over cellular/Wi-Fi",
        rationale:
          "Supports low-power, long-range status packets in coastal environments without Wi-Fi coverage.",
      },
    ],
    limitations: [
      "Currently at the concept and architecture stage; physical waterproofing and submerged optical attenuation have not yet been field-tested.",
    ],
    actualContribution:
      "Conceived the autonomous conservation buoy architecture, selected the sensing/power/telemetry stack (ESP32, BH1750, LoRa, Solar/Li-ion), and designed the threshold-based decision workflow.",
    futureImprovements: [
      "Benchtop validation of BH1750 readings through turbid water columns.",
      "Duty-cycle optimization based on multi-day solar recharge curves.",
    ],
    challenges: [],
    lessonsLearned: [],
    coverImage: "/images/darkwave-scene.jpg",
    relatedToolkitIds: ["data", "analytics", "exploration"],
    links: {
      github: "https://github.com/BalajiMoorthy04/Darkwave",
    },
  },
  {
    id: "smart-irrigation",
    number: "02",
    title: "Smart Irrigation System",
    subtitle: "Data-Driven Precision Farming & Automated Watering Logic",
    year: "2025",
    category: "IoT / Data-Driven Agriculture",
    status: "Completed",
    shortIntro:
      "Analyzed real-time soil moisture sensor data to drive automated irrigation decisions—converting raw readings into actionable watering thresholds to cut water wastage.",
    overview:
      "Built as a data-driven agriculture system, this project connects real-time soil moisture sensing with threshold-based irrigation control so water is delivered only when soil conditions require it.",
    problemMotivation:
      "Fixed-schedule manual watering ignores actual soil moisture levels, leading to over-irrigation, water wastage, and inconsistent crop hydration.",
    concept:
      "Continuously monitor soil moisture readings, translate raw sensor values into calibrated moisture states, and automate irrigation actuation around defined thresholds.",
    proposedSolution:
      "Ingest real-time soil moisture sensor data, evaluate readings against actionable watering thresholds, and trigger automated irrigation only within deficit windows to support sustainable resource management.",
    architecture: {
      summary:
        "Sensor data acquisition, threshold evaluation logic, and automated irrigation actuation.",
      subsystems: [
        {
          code: "AGR-01",
          name: "Soil Moisture Sensing",
          role: "Captures real-time soil moisture readings from the field.",
        },
        {
          code: "AGR-02",
          name: "Threshold Decision Logic",
          role: "Converts raw sensor readings into actionable watering thresholds.",
        },
        {
          code: "AGR-03",
          name: "Automated Irrigation Control",
          role: "Triggers watering only when moisture drops below target bounds, reducing wastage.",
        },
      ],
      flows: [
        "Soil Moisture Sensor → Data Acquisition (Real-Time Readings)",
        "Data Acquisition → Threshold Logic (Actionable Watering Bounds)",
        "Threshold Logic → Irrigation Actuator (Automated Watering Decision)",
      ],
    },
    technicalWorkflow: [
      "Collect real-time soil moisture sensor readings.",
      "Normalize and evaluate raw sensor values against defined watering thresholds.",
      "Trigger automated irrigation when soil moisture falls below the threshold.",
      "Halt irrigation once target moisture levels are restored to prevent water wastage.",
    ],
    components: [
      "Soil Moisture Sensors",
      "Threshold Decision Logic",
      "Automated Irrigation Control",
      "Real-Time Sensor Data",
    ],
    technologiesUsed: [
      {
        name: "Soil Moisture Sensors",
        purpose: "Real-time field moisture measurement.",
      },
      {
        name: "Data Analysis & Threshold Logic",
        purpose: "Converting raw sensor readings into actionable watering decisions.",
      },
      {
        name: "Automated Actuation",
        purpose: "Reducing water wastage through data-informed irrigation control.",
      },
    ],
    developmentProcess: [
      "Analyzed real-time soil moisture sensor behavior across dry and watered states.",
      "Defined threshold rules to translate raw readings into reliable irrigation triggers.",
      "Validated automated decision flow for sustainable water resource management.",
    ],
    designDecisions: [
      {
        decision: "Threshold-driven irrigation over fixed timers",
        rationale:
          "Bases watering directly on measured soil moisture rather than assumptions, cutting unnecessary water usage.",
      },
    ],
    limitations: [
      "Threshold calibration depends on local soil type and crop moisture requirements.",
    ],
    actualContribution:
      "Analyzed real-time soil moisture sensor data, built the threshold logic converting raw readings into automated irrigation decisions, and aligned the workflow with sustainable farming outcomes.",
    futureImprovements: [
      "Expand historical moisture logging for seasonal trend analysis and dashboarding.",
    ],
    challenges: [],
    lessonsLearned: [],
    coverImage: "/images/smart-irrigation.jpg",
    relatedToolkitIds: ["data", "analytics", "exploration"],
    links: {},
  },
];

/*
 * EXTENSIBLE PROJECT TEMPLATE
 * Add future ProjectCaseStudy objects to PROJECTS above without modifying any UI code.
 */

export const TOOLKIT_CATEGORIES: ToolkitCategory[] = [
  {
    id: "data",
    number: "01",
    title: "Data",
    summary:
      "Foundational languages and tools for querying, cleaning, and structuring tabular datasets.",
    technologies: ["SQL", "Python", "Pandas", "NumPy", "Excel"],
    relatedProjectIds: ["darkwave", "smart-irrigation"],
    usedFor:
      "Writing relational queries, inspecting datasets, cleaning raw records, and building structured analytical summaries.",
    currentLearningFocus:
      "Complex SQL aggregations, joins, and reproducible Python data preparation workflows.",
  },
  {
    id: "analytics",
    number: "02",
    title: "Analytics",
    summary:
      "Turning structured observations into clear patterns, visual explanations, and grounded questions.",
    technologies: [
      "Data Analysis",
      "Data Visualization",
      "Analytical Methods",
      "Power BI",
      "Tableau",
      "R",
    ],
    relatedProjectIds: ["darkwave", "smart-irrigation"],
    usedFor:
      "Exploratory data analysis (EDA), framing analytical questions, and designing uncluttered charts that communicate findings clearly.",
    currentLearningFocus:
      "Statistical reasoning, metric design, and interactive visual reporting.",
  },
  {
    id: "systems",
    number: "03",
    title: "Systems",
    summary:
      "Storage, relational modeling, and cloud data warehouse concepts under active study.",
    technologies: [
      "MySQL",
      "PostgreSQL",
      "Snowflake",
      "Data Warehouses",
      "Big Data Concepts",
      "Spark",
    ],
    relatedProjectIds: [],
    usedFor:
      "Designing relational schemas, practicing SQL across database engines, and studying how cloud warehouses separate storage from compute.",
    currentLearningFocus:
      "Analytical SQL patterns in PostgreSQL and understanding distributed data architecture.",
  },
  {
    id: "development",
    number: "04",
    title: "Development",
    summary:
      "Programming and engineering tools for turning ideas into working prototypes and interactive interfaces.",
    technologies: [
      "Java",
      "Python",
      "Streamlit",
      "Web Development",
      "Git & GitHub",
      "VS Code",
    ],
    relatedProjectIds: ["darkwave"],
    usedFor:
      "Object-oriented programming fundamentals, building lightweight data interfaces, and version-controlling project iterations.",
    currentLearningFocus:
      "Clean modular code structure and interactive data application workflows.",
  },
  {
    id: "exploration",
    number: "05",
    title: "Exploration",
    summary:
      "Domains currently being studied and mapped out as part of my ongoing AI & Data Science education.",
    technologies: [
      "Artificial Intelligence",
      "Machine Learning",
      "Embedded Sensor Logic",
      "Cloud Data Engineering",
    ],
    relatedProjectIds: ["darkwave"],
    usedFor:
      "Conceptualizing sensor-driven decision systems like DARKWAVE and building theoretical foundations in AI.",
    currentLearningFocus:
      "Supervised learning fundamentals, honest model evaluation, and applied AI systems.",
  },
];

export const FIELD_NOTES: FieldNoteEntry[] = [
  {
    id: "note-01",
    entryNumber: "FN—01",
    title: "Why Threshold Logic Comes Before Complex Models",
    date: "2026",
    category: "Technical Observations",
    preview:
      "Exploring why constrained embedded systems like DARKWAVE benefit from transparent, power-aware decision rules before introducing heavier inference.",
    content: [
      "When designing an off-grid marine buoy powered by solar panels and a Li-ion battery, every milliwatt matters. Before reaching for complex onboard ML models, defining clear lux thresholds and battery-reserve states makes system behavior predictable, testable, and energy-efficient.",
      "Once baseline sensor behavior and power budgets are established, adaptive thresholds or predictive models can be layered on with clear justification.",
    ],
  },
  {
    id: "note-02",
    entryNumber: "FN—02",
    title: "Framing Questions Before Writing SQL",
    date: "2026",
    category: "Learning",
    preview:
      "Notes on separating the analytical question from query syntax when exploring unfamiliar relational datasets.",
    content: [
      "Writing SQL works best when the analytical question is clear before touching SELECT or JOIN. Defining the grain of the table, what constitutes a valid row, and what edge cases exist prevents misleading aggregations.",
      "This habit carries directly into Python exploratory analysis and Power BI reporting.",
    ],
  },
  {
    id: "note-03",
    entryNumber: "FN—03",
    title: "Designing for Real-World Environmental Constraints",
    date: "2026",
    category: "Project Reflections",
    preview:
      "Reflections from conceptualizing DARKWAVE—balancing sensing accuracy, underwater lighting power draw, and long-range LoRa telemetry.",
    content: [
      "In marine restoration concepts, hardware constraints shape software logic. Underwater light attenuation, solar recharge variability, and low-bandwidth LoRa packets all require tight coordination between sensing, actuation, and communication.",
    ],
  },
];

export const THE_RECORD: RecordEntry[] = [
  {
    id: "rec-2024",
    year: "2024",
    status: "Completed",
    category: "Education",
    event: "Began B.Tech in Artificial Intelligence & Data Science",
    description:
      "Enrolled at M. Kumarasamy College of Engineering, Karur, starting formal undergraduate study in AI, computing, and data science.",
  },
  {
    id: "rec-2025",
    year: "2025",
    status: "Completed",
    category: "Hackathons & Projects",
    event: "Hackathon Wins & Precision Farming System",
    description:
      "Combined competitive rapid prototyping with data-driven IoT engineering across hackathons and applied builds:",
    highlights: [
      {
        label: "HackNova 2025 — Winner, 1st Prize",
        detail: "Awarded 1st Prize for building a practical, data-driven system.",
      },
      {
        label: "Appradix 2025 (Appathon) — 3rd Prize",
        detail: "Secured 3rd Prize applying rapid prototyping and problem-solving.",
      },
      {
        label: "Smart Irrigation System for Precision Farming",
        detail:
          "Analyzed real-time soil moisture sensor data and built threshold logic to automate watering and cut water wastage.",
      },
    ],
    relatedProjectId: "smart-irrigation",
  },
  {
    id: "rec-2026",
    year: "2026",
    status: "In Progress",
    category: "Projects",
    event: "DARKWAVE — Applied for Patent & Analytical Toolkit",
    description:
      "Developed the DARKWAVE autonomous marine conservation buoy architecture (applied for patent) while expanding hands-on practice in SQL, Python, and data visualization.",
    relatedProjectId: "darkwave",
  },
  {
    id: "rec-2027",
    year: "2027",
    status: "Planned",
    category: "Learning Milestones",
    event: "Applied Practice & Industry Readiness",
    description:
      "Planned focus on data analytics internships, end-to-end SQL/Python/BI projects, and applied AI & machine learning practice.",
  },
  {
    id: "rec-2028",
    year: "2028",
    status: "Expected",
    category: "Education",
    event: "Expected Graduation — Class of 2028",
    description:
      "Anticipated completion of B.Tech in Artificial Intelligence and Data Science at M. Kumarasamy College of Engineering.",
  },
];
