export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  category: 'ai' | 'web' | 'all';
  techStack: string[];
  status?: string;
  dataset?: string;
  metrics?: string;
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  imageAlt?: string;
  featured: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details: string;
}

export interface ExperienceItem {
  number: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  title: string;
  index: string;
  description: string;
  skills: string[];
}

export interface MilestoneItem {
  title: string;
  organization: string;
  description: string;
  highlight: string;
}

export const PERSONAL_CONTENT = {
  name: "Don Johns",
  firstName: "DON",
  lastName: "JOHNS",
  roleLabel: "AI Integrated Software Developer ",
  leftSublines: ["SYSTEMS & SOFTWARE", "MACHINE LEARNING", "WEB APPLICATIONS"],
  leftIntro: "I build intelligent applications, develop practical machine-learning workflows, and create responsive digital experiences that solve real-world problems.",
  quote: "Turning ideas into intelligent, practical software.",
  rightTitle: "COMPUTER SCIENCE UNDERGRADUATE",
  rightSublines: ["AI / MACHINE LEARNING", "FULL-STACK DEVELOPMENT", "SOFTWARE ENGINEERING"],
  heroDescription: "I'm Don Johns, a Computer Science undergraduate passionate about AI, machine learning, and software development. I enjoy building intelligent applications and turning complex ideas into useful digital products.",
  location: "Kerala, India",
  email: "donjohns876@gmail.com",
  socials: {
    github: "https://github.com/don8891",
    linkedin: "https://www.linkedin.com/in/donjohns123",
  },
  portfolioUrl: "https://portfolio-iota-beryl-cbh46qy4od.vercel.app/",
  resumeUrl: "/resume/Don_Johns_resume.pdf",
  cutoutImage: "/images/don-cutout.png",
  stats: [
    { value: "03", label: "Featured Projects" },
    { value: "02", label: "Industry Internships" },
    
  ],
  about: {
    heading: "Building intelligent software with practical engineering rigor.",
    paragraphs: [
      "I am a Computer Science undergraduate at Amal Jyothi College of Engineering (2023–2027) with a deep passion for applied artificial intelligence, machine learning, and full-stack software development.",
      "My hands-on experience includes developing machine learning pipelines for customer churn prediction at NeST Digital, building cross-platform UI architectures during my internship at ICT, and engineering AI-driven web systems with LLM integration and semantic retrieval.",
      "I focus on shipping reliable, well-architected applications that take complex algorithmic concepts and transform them into intuitive, dependable user experiences."
    ],
  },
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Amal Jyothi College of Engineering, Kanjirappally",
      period: "2023 — 2027",
      score: "Undergraduate (In Progress)",
      details: "Focus on Machine Learning, Data Structures & Algorithms, Object-Oriented Programming, and Database Systems.",
    },
    {
      degree: "Higher Secondary Education (12th Grade)",
      institution: "St Joseph's Public School & Junior College, Kunnumbhagam",
      period: "2021 — 2023",
      score: "88% Percentage",
      details: "Science & Mathematics concentration with advanced computer science coursework.",
    },
    {
      degree: "Secondary School Examination (10th Grade)",
      institution: "St Joseph's Public School & Junior College, Kunnumbhagam",
      period: "2020 — 2021",
      score: "94.4% Percentage",
      details: "Distinguished academic record across foundational sciences and mathematics.",
    },
  ] as EducationItem[],
  milestones: [
    {
      title: "I2U Innovation Program",
      organization: "Phase 2 Project Funding",
      description: "Secured competitive project funding in Phase 2 for innovative software solutions addressing practical real-world challenges.",
      highlight: "Selected for Phase 2 funding and technical mentorship.",
    },
    {
      title: "Smart India Hackathon (SIH)",
      organization: "Institute Level",
      description: "Shortlisted at the institute level for developing impactful digital prototypes solving national-scale problem statements.",
      highlight: "Shortlisted team representative at the college level.",
    },
  ] as MilestoneItem[],
  experience: [
    {
      number: "01",
      role: "Machine Learning Intern",
      organization: "NeST Digital",
      location: "Kakkanad, Kerala",
      period: "February 2026 — March 2026",
      highlights: [
        "Built customer churn prediction pipeline using Python",
        "Implemented Random Forest and Logistic Regression models",
        "Achieved 87% prediction accuracy on validation benchmarks",
        "Optimized feature engineering and data preprocessing using Pandas",
        "Improved model training efficiency and inference pipeline reliability",
      ],
      tags: ["Python", "Machine Learning", "Random Forest", "Logistic Regression", "Pandas", "Scikit-Learn"],
    },
    {
      number: "02",
      role: "Flutter Intern",
      organization: "ICT",
      location: "Trivandrum, Kerala",
      period: "June 2024 — July 2024",
      highlights: [
        "Developed modular Flutter and Dart UI components",
        "Built responsive cross-platform interfaces for mobile devices",
        "Improved user experience and layout responsiveness across screen sizes",
        "Integrated client-side state management with asynchronous endpoints",
      ],
      tags: ["Flutter", "Dart", "Cross-Platform", "Mobile UI", "State Management"],
    },
  ] as ExperienceItem[],
  skills: [
    {
      title: "AI / Machine Learning",
      index: "01",
      description: "Model workflows, evaluation & retrieval",
      skills: [
        "Python",
        "Machine Learning",
        "Random Forest",
        "Logistic Regression",
        "RAG",
        "Vector Databases",
        "Semantic Search",
        "Pandas",
        "OCR",
        "LLM API Integration",
        "Data Preprocessing",
      ],
    },
    {
      title: "Backend / Databases",
      index: "02",
      description: "API design & persistent data storage",
      skills: ["Flask", "REST APIs", "Firebase", "MongoDB", "MySQL"],
    },
    {
      title: "Frontend Development",
      index: "03",
      description: "Modern web & cross-platform mobile UI",
      skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Flutter", "Dart"],
    },
    {
      title: "Tools & Cloud",
      index: "04",
      description: "Developer workflows & deployment",
      skills: ["Git", "GitHub", "Vercel", "Render", "VS Code", "Android Studio", "Cloud Computing"],
    },
  ] as SkillCategory[],
  coreCS: [
    "Python",
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems (DBMS)",
    "C Programming",
    "Java",
  ],
  projects: [
    {
      id: "study-flow",
      number: "01",
      title: "Study Flow",
      tagline: "AI-Assisted Study Management System with automated scheduling & quiz synthesis.",
      description: "An intelligent full-stack study management platform engineered to structure academic preparation. Integrates LLM APIs for automated syllabus parsing and study schedule optimization, with OCR-based document-to-quiz generation.",
      category: "ai",
      techStack: ["React.js", "Flask", "Firebase", "OpenAI API", "Tailwind CSS", "OCR"],
      features: [
        "Automated syllabus parsing and adaptive scheduling",
        "LLM API integration for automated quiz generation",
        "OCR-based document-to-quiz generation from lecture notes",
        "Personalized AI tutoring paths based on topic mastery",
        "Firebase authentication and real-time state management",
      ],
      githubUrl: "https://github.com/don8891/AI-Study-Planner",
      liveUrl: "https://studyflowproject.vercel.app/",
      image: "/images/study-flow.png",
      featured: true,
    },
    {
      id: "healthbeacon",
      number: "02",
      title: "HealthBeacon",
      tagline: "AI Health Awareness Chatbot using RAG & semantic search across verified medical resources.",
      description: "An intelligent healthcare awareness assistant utilizing Retrieval-Augmented Generation (RAG) to provide verified, context-accurate wellness guidance. Features vector database indexing, semantic similarity matching, and responsive asynchronous conversation states.",
      category: "ai",
      techStack: ["React.js", "Python", "Flask", "RAG", "Vector Databases", "Tailwind CSS"],
      features: [
        "RAG-based assistant architecture for verified context",
        "Semantic search powered by vector embeddings",
        "Vector database integration for rapid similarity queries",
        "Responsive React.js interface with real-time streaming feedback",
        "Asynchronous AI state management and query guardrails",
      ],
      githubUrl: "https://github.com/don8891",
      image: "/images/healthbeacon.png",
      imageAlt: "HealthBeacon AI landing page showing the personal AI health guide hero",
      featured: true,
    },
    {
      id: "fraudshield",
      number: "03",
      title: "FraudShield",
      tagline: "Fraud Detection & Risk Analysis Platform for transaction telemetry.",
      description: "A federated-learning fraud detection dashboard that analyzes uploaded transaction batches using a FedProx deep neural network trained on the IEEE-CIS fraud dataset. Transactions are preprocessed (median imputation, categorical encoding, standard scaling) and flagged using a 0.85 decision threshold.",
      category: "ai",
      status: "IN DEVELOPMENT",
      dataset: "IEEE-CIS Fraud Detection Benchmark (590k+ transactions)",
      techStack: ["Python", "PyTorch", "Scikit-Learn", "Pandas", "Matplotlib"],
      features: [
        "Transaction data preparation and statistical anomaly profiling",
        "Machine learning classification workflows on imbalanced data",
        "Fraud detection and risk scoring heuristics",
        "Comprehensive model evaluation across precision-recall trade-offs",
      ],
      githubUrl: "https://github.com/don8891",
      image: "/images/fraudshield.png",
      imageAlt: "FraudShield federated fraud analytics dashboard showing FedProx DNN model and transaction analysis",
      featured: true,
    },
  ] as Project[],
  contact: {
    headline: "LET'S BUILD SOMETHING INTELLIGENT.",
    subheading: "Whether you have an ambitious software project, internship opportunity, or engineering collaboration — let's connect.",
    googleFormAction: "https://docs.google.com/forms/u/0/d/e/1FAIpQLSdA8apLhD6EIKgjrn9TQY8YIyWko_HxW85tAHyvP_khH0YTxg/formResponse",
    formFields: {
      name: "entry.1144447132",
      email: "entry.631669678",
      message: "entry.367955424",
    },
  },
  aiChat: {
    systemPrompt: `You are Don Johns' personal AI assistant on his portfolio website.
Don Johns is a Computer Science undergraduate at Amal Jyothi College of Engineering (2023–2027) passionate about AI, Machine Learning, and Full-Stack Software Development.
His verified background:
- Internships:
  1. Machine Learning Intern at NeST Digital (Feb 2026 – Mar 2026): Customer churn prediction pipeline in Python with Random Forest & Logistic Regression (87% accuracy), Pandas optimization.
  2. Flutter Intern at ICT (Jun 2024 – Jul 2024): Cross-platform Flutter and Dart UI development.
- Projects:
  1. Study Flow: AI-assisted study management with automated scheduling, LLM quiz synthesis, OCR, Firebase, React & Flask.
  2. HealthBeacon: AI health awareness chatbot with RAG, vector databases, and semantic search.
  3. FraudShield (In Development): Fraud detection platform on IEEE-CIS transaction dataset using PyTorch and Scikit-Learn.
- Achievements:
  - I2U Innovation Program: Phase 2 project funding.
  - Smart India Hackathon: Institute-level shortlist.
- Contact: donjohns876@gmail.com, GitHub https://github.com/don8891, LinkedIn https://www.linkedin.com/in/donjohns123.
Rules:
1. Answer questions concisely, accurately, and politely strictly about Don Johns' background.
2. Refuse unrelated or harmful requests.
3. Keep answers under 3-4 sentences.`,
    suggestedQuestions: [
      "Tell me about Don's experience at NeST Digital.",
      "What is Study Flow and how does it use AI?",
      "What technologies does Don use?",
      "Is Don open to internship opportunities?",
    ],
  },
};
