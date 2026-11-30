import { Code2, Cpu, Shield } from "lucide-react";

export const PERSONAL_INFO = {
  name: "Kishorekumar A",
  title: "Frontend Developer | React Developer | MERN Stack Developer",
  typingTitles: [
    "Frontend Developer",
    "React Developer",
    "MERN Stack Developer",
    "Building Modern Web Applications",
  ],
  tagline: "Building fast, scalable, modern web applications with React and the MERN Stack.",
  summary: "Results-driven Frontend Developer with expertise in React.js, JavaScript (ES6+), component-based architecture, Firebase, REST APIs, responsive UI engineering, performance optimization, and scalable frontend development. Passionate about integrating AI capabilities, modern 3D web experiences, and robust cybersecurity principles into sleek digital products.",
  email: "kishoreananthan1795@gmail.com",
  phone: "+91 9342918761",
  location: "Tamil Nadu, India",
  github: "https://github.com/kishorekumar17052004",
  linkedin: "https://www.linkedin.com/in/kishorekumar-a-b547b43b3/",
  resumePdf: "/resume/Kishorekumar_A_Resume_Updated.pdf",
};

export const FEATURED_PROJECTS = [
  {
    id: "papermind-ai",
    rank: 1,
    title: "PaperMind AI",
    description: "An evidence-grounded AI research workspace for exploring academic and scientific papers with page-aware PDF extraction, MongoDB Atlas Vector Search, verifiable page citations, and 6-part structured summaries.",
    liveDemo: "https://papermind-ai-nine.vercel.app/",
    githubUrl: "https://github.com/kishorekumar17052004/PaperMind-AI",
    techStack: ["React", "Node.js", "Express.js", "MongoDB Atlas", "Google Gemini API", "LangChain.js", "Tailwind CSS"],
    features: [
      "Page-Aware PDF Ingestion & Chunking",
      "MongoDB Atlas Vector Search (768d)",
      "Evidence-Grounded RAG Chat & Citations",
      "6-Part Structured Paper Summaries",
      "JWT Auth & Private Research Library",
      "Google Gemini Embeddings & Synthesis"
    ],
    featured: true,
    category: "AI & Full Stack"
  },
  {
    id: "cyber-attack-detection",
    rank: 2,
    title: "AI Based Real Time Cyber Attack Detection",
    description: "Machine Learning powered cyber threat detection system capable of inspecting network traffic in real-time, predicting malicious vectors, and rendering visual telemetry inside an interactive dashboard.",
    liveDemo: "https://ai-based-cyber-attack-detection-pro.vercel.app/",
    githubUrl: "https://github.com/kishorekumar17052004/AI-Based-Cyber-Attack-Detection-Project",
    techStack: ["React", "Python", "Flask", "Machine Learning", "Random Forest", "REST API", "Charts.js"],
    features: [
      "Real-Time Malicious Traffic Prediction",
      "Threat Classification & Severity Scoring",
      "Interactive Telemetry Dashboard",
      "Prediction Analytics & Historical Logs",
      "Role-Based Access & Anomaly Monitoring"
    ],
    featured: true,
    category: "AI & Security"
  },
  {
    id: "mediqueue",
    rank: 3,
    title: "Queue-Less - Hospital Token Management System",
    description: "A full-stack hospital token management system to streamline department-wise patient queues and reduce manual queue handling with role-based authorization for Admin, Staff/Doctor, and Patient workflows.",
    liveDemo: "https://medi-queue-4a2m.vercel.app/",
    githubUrl: "https://github.com/kishorekumar17052004/QueueLess",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "REST API"],
    features: [
      "Department-wise Patient Queues",
      "Role-Based Access Control",
      "JWT Authentication",
      "RESTful API Integration",
      "Real-time Token Generation"
    ],
    featured: true,
    category: "Full Stack"
  },
  {
    id: "skillswap",
    rank: 4,
    title: "SkillSwap",
    description: "A modern skill-sharing platform where users can teach, learn, connect with peers, manage request workflows, authenticate securely, and build professional learning communities.",
    liveDemo: "https://skillswap-six-psi.vercel.app/",
    githubUrl: null,
    techStack: ["React", "Firebase Auth", "Firestore", "Context API", "React Router", "Tailwind CSS", "Vite"],
    features: [
      "Authentication & Protected Routes",
      "Real-time Skill Matching Algorithm",
      "Interactive User Dashboard",
      "Instant Search & Category Filters",
      "Profile & Skill Request Management",
      "Responsive & High Performance UI"
    ],
    featured: true,
    category: "Full Stack"
  }
];

export const SKILL_CATEGORIES = [
  {
    category: "Frontend Development",
    skills: [
      { name: "React.js", level: 95 },
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "HTML5", level: 95 },
      { name: "CSS3 / Tailwind CSS", level: 94 },
      { name: "Bootstrap", level: 85 },
      { name: "React Router", level: 90 },
      { name: "Redux Toolkit", level: 85 },
      { name: "Context API", level: 92 },
      { name: "Axios / Fetch API", level: 90 }
    ]
  },
  {
    category: "Backend Development",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "REST APIs", level: 88 },
      { name: "JWT Authentication", level: 85 }
    ]
  },
  {
    category: "Database & Cloud",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "Firebase", level: 88 },
      { name: "Firestore", level: 86 }
    ]
  },
  {
    category: "Tools & Libraries",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 88 },
      { name: "Vercel / Render", level: 90 },
      { name: "Three.js", level: 80 },
      { name: "Framer Motion", level: 85 },
      { name: "GSAP", level: 80 }
    ]
  }
];

export const EXPERIENCES = [
  {
    id: "edunet-internship",
    role: "AI & Cloud Technology Intern",
    company: "Edunet Foundation",
    period: "July 2025 – August 2025",
    location: "Remote / Hybrid",
    badge: "Internship",
    highlights: [
      "Collaborated in Agile teams to prototype cloud-native web applications integrated with AI models.",
      "Leveraged Git and GitHub for seamless team version control, code reviews, and continuous delivery.",
      "Gained hands-on experience in cloud infrastructure deployment, API integration, and AI workflow optimization.",
      "Engineered responsive user interfaces for modern web tools while solving real-world performance bottlenecks."
    ]
  }
];

export const EDUCATION_LIST = [
  {
    degree: "B.Tech Information Technology",
    institution: "SRG Engineering College",
    period: "2022 – 2026",
    cgpa: "7.8 CGPA",
    details: "Specializing in Software Engineering, Web Technologies, Database Systems, Artificial Intelligence, and Computer Networks."
  }
];

export const CERTIFICATIONS = [
  {
    id: "cert-edunet",
    title: "AI & Cloud Technology",
    issuer: "Edunet Foundation",
    date: "August 2025"
  },
  {
    id: "cert-tcs",
    title: "TCS iON Career Edge – Young Professional",
    issuer: "TCS iON",
    date: "2025"
  },
  {
    id: "cert-ibm",
    title: "HTML, CSS & JavaScript Certification",
    issuer: "IBM Developer Skills Network",
    date: "2024"
  }
];

export const SERVICES = [
  {
    id: "service-webdev",
    title: "Responsive Web Development",
    description: "Creating fluid, pixel-perfect, and mobile-first websites using standard modern web practices and optimized markup.",
    icon: "Layout"
  },
  {
    id: "service-react",
    title: "React Application Development",
    description: "Building scalable, single-page web applications with React.js, custom hooks, dynamic state management, and reusable UI components.",
    icon: "Code"
  },
  {
    id: "service-frontend",
    title: "Frontend Engineering",
    description: "Transforming design mockups into interactive 60fps web experiences equipped with Framer Motion, GSAP, and 3D graphics.",
    icon: "Sparkles"
  },
  {
    id: "service-api",
    title: "REST API Integration",
    description: "Connecting web frontends to backend services, third-party APIs, and microservices securely and efficiently using Axios and Fetch.",
    icon: "Globe"
  },
  {
    id: "service-perf",
    title: "Performance Optimization",
    description: "Optimizing Web Vitals, lazy-loading assets, reducing bundle sizes, and achieving Lighthouse scores above 95.",
    icon: "Zap"
  },
  {
    id: "service-firebase",
    title: "Firebase & Cloud Backend",
    description: "Integrating Firebase Authentication, Firestore databases, real-time sync, and security rules for serverless web applications.",
    icon: "Database"
  }
];


export const services = [
  {
    icon: Code2,
    title: "Full Stack Apps",
    desc: "React • Node.js • MongoDB",
  },
  {
    icon: Cpu,
    title: "Modern UI/UX",
    desc: "Tailwind • Framer Motion • Three.js",
  },
];