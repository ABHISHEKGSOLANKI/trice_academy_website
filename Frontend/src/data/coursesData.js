const courses = [
  {
    slug: "civil-engineering-aio-ctq",
    title: "Civil Engineering (AIO + CTQ)",
    shortDescription: "Integrated preparation for AE, JE, GATE and PSU aspirants with concept-first mentoring.",
    description:
      "A full-stack preparation track for civil engineering candidates who want one disciplined system for technical depth, problem practice, and exam-oriented revision.",
    category: "Technical",
    mode: "Hybrid",
    duration: "9 months",
    schedule: "Weekday evening + weekend revision",
    fees: "Starting from Rs. 28,000",
    audience: "AE/JE, GATE, PSU and engineering-service aspirants",
    outcomes: ["Structured concept coverage", "Weekly tests with analysis", "Recorded revision support"],
    metrics: {
      students: "320+",
      batches: "12",
      sessions: "240+",
    },
    highlights: [
      "Concept lectures blended with problem-solving workshops",
      "Topic-wise CTQ sheets and exam-pattern mock tests",
      "Faculty-guided doubt rooms and performance tracking",
      "Recorded backup for revision and missed classes",
    ],
    syllabus: [
      "Engineering mechanics, RCC, steel structures and design",
      "Geotechnical engineering, environmental engineering and hydrology",
      "Transportation, surveying and construction management",
      "Previous-year problem solving and rank-improvement revision",
    ],
    batches: [
      { name: "Weekend Hybrid Batch", start: "06 Apr 2026", seats: "18 seats left" },
      { name: "Fast-Track Evening Batch", start: "20 Apr 2026", seats: "22 seats left" },
    ],
  },
  {
    slug: "non-tech-competitive-exams",
    title: "Non-Tech Competitive Exams",
    shortDescription: "Focused preparation for SSC, banking, defence, and state-level exams with test-driven practice.",
    description:
      "A fast-paced exam-preparation program designed to strengthen aptitude, reasoning, English, general awareness, and interview readiness across multiple non-technical exams.",
    category: "Competitive",
    mode: "Online + Offline",
    duration: "6 months",
    schedule: "Morning and evening options available",
    fees: "Starting from Rs. 18,500",
    audience: "SSC, banking, defence and state exam aspirants",
    outcomes: ["Daily practice plans", "Live doubt support", "Interview guidance"],
    metrics: {
      students: "500+",
      batches: "18",
      sessions: "180+",
    },
    highlights: [
      "Quant, reasoning, English and GK in a single mapped plan",
      "Current-affairs capsules and revision marathons",
      "Speed-building tests and accuracy review sessions",
      "Personal strategy support for multi-exam aspirants",
    ],
    syllabus: [
      "Quantitative aptitude and shortcut strategies",
      "Reasoning, English comprehension and grammar drills",
      "General awareness, current affairs and exam-specific modules",
      "Mock interviews, descriptive writing and final revision",
    ],
    batches: [
      { name: "Foundation Batch", start: "08 Apr 2026", seats: "26 seats left" },
      { name: "Working Professionals Batch", start: "25 Apr 2026", seats: "14 seats left" },
    ],
  },
  {
    slug: "software-design-and-analysis-tools",
    title: "Software Design and Analysis Tools",
    shortDescription: "Job-oriented software training on AutoCAD, Revit, STAAD, ETABS and project workflows.",
    description:
      "A practical software-skills track for students and early professionals who want project-ready drafting, modeling, analysis, and workflow confidence.",
    category: "Software",
    mode: "Lab + Recorded",
    duration: "4 months",
    schedule: "Hands-on lab sessions three days a week",
    fees: "Starting from Rs. 22,000",
    audience: "Civil students, freshers and working professionals",
    outcomes: ["Portfolio-ready projects", "Tool certification support", "Placement interview prep"],
    metrics: {
      students: "220+",
      batches: "10",
      sessions: "96+",
    },
    highlights: [
      "Hands-on workflow from drafting to structural analysis",
      "Project files, templates and guided assignments",
      "Industry-oriented shortcuts and review practices",
      "Lab support with recorded walkthroughs",
    ],
    syllabus: [
      "AutoCAD drafting standards and project setup",
      "Revit modeling, documentation and collaboration basics",
      "STAAD and ETABS structural analysis workflows",
      "Mini capstone project and interview presentation prep",
    ],
    batches: [
      { name: "Weekend Lab Batch", start: "13 Apr 2026", seats: "12 seats left" },
      { name: "Evening Project Batch", start: "27 Apr 2026", seats: "16 seats left" },
    ],
  },
];

export function getCourseBySlug(slug) {
  return courses.find((course) => course.slug === slug);
}

export default courses;
