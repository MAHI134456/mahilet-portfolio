import type {
  Certification,
  EducationItem,
  ExperienceItem,
  NavLink,
  Project,
  ResearchInterest,
  SkillCategory,
  SocialLink,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const roles = [
  "AI / Machine Learning Engineer",
  "Full-Stack AI Developer",
  "Electrical & Computer Engineer",
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/mahilet-alemayehu", icon: "Linkedin" },
  { label: "GitHub", href: "https://github.com/mahilet-alemayehu", icon: "Github" },
  { label: "Email", href: "mailto:mahilet.alemayehu@example.com", icon: "Mail" },
  { label: "X", href: "https://x.com/mahilet_ai", icon: "Twitter" },
  { label: "Medium", href: "https://medium.com/@mahilet-alemayehu", icon: "BookOpen" },
  { label: "Kaggle", href: "https://kaggle.com/mahiletalemayehu", icon: "Trophy" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "Code2",
    skills: [
      { name: "Python", level: 95 },
      { name: "JavaScript", level: 85 },
      { name: "C++", level: 75 },
      { name: "SQL", level: 88 },
    ],
  },
  {
    title: "Frontend",
    icon: "LayoutTemplate",
    skills: [
      { name: "React", level: 88 },
      { name: "Next.js", level: 86 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML / CSS", level: 92 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "FastAPI", level: 90 },
      { name: "Node.js", level: 78 },
    ],
  },
  {
    title: "Machine Learning",
    icon: "BrainCircuit",
    skills: [
      { name: "Scikit-learn", level: 92 },
      { name: "TensorFlow", level: 82 },
      { name: "PyTorch", level: 84 },
      { name: "Pandas", level: 93 },
      { name: "NumPy", level: 93 },
      { name: "OpenCV", level: 78 },
    ],
  },
  {
    title: "LLMs & RAG",
    icon: "Sparkles",
    skills: [
      { name: "LangChain", level: 87 },
      { name: "Ollama", level: 80 },
      { name: "vLLM", level: 75 },
      { name: "RAG Pipelines", level: 88 },
      { name: "Vector Databases", level: 82 },
    ],
  },
  {
    title: "Vector Databases",
    icon: "Database",
    skills: [
      { name: "FAISS", level: 85 },
      { name: "pgvector", level: 78 },
      { name: "Weaviate", level: 74 },
    ],
  },
  {
    title: "Data & DevOps",
    icon: "Cpu",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "SQLite", level: 88 },
      { name: "Docker", level: 82 },
      { name: "Git / GitHub", level: 92 },
      { name: "Linux", level: 85 },
    ],
  },
  {
    title: "Soft Skills",
    icon: "Users",
    skills: [
      { name: "Leadership", level: 88 },
      { name: "Communication", level: 90 },
      { name: "Problem Solving", level: 95 },
      { name: "Critical Thinking", level: 92 },
      { name: "Continuous Learning", level: 97 },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "ai-maintenance-assistant",
    title: "AI Maintenance Assistant for Electrical Equipment",
    summary:
      "An LLM-powered assistant that helps engineers diagnose and resolve electrical equipment faults using natural-language queries.",
    description:
      "A retrieval-augmented assistant built for maintenance teams working with electrical equipment. It combines a FastAPI backend, an LLM-powered reasoning layer, and a Next.js interface so technicians can describe a fault in plain language and receive grounded, source-linked guidance drawn from equipment manuals and historical maintenance logs.",
    features: [
      "Natural-language fault diagnosis grounded in technical documentation",
      "Retrieval-augmented generation over equipment manuals and maintenance logs",
      "FastAPI backend serving a streaming LLM inference API",
      "Responsive Next.js interface with conversation history",
    ],
    tech: ["FastAPI", "Next.js", "Python", "LLM Integration", "RAG"],
    image: "assistant",
    github: "https://github.com/mahilet-alemayehu/ai-maintenance-assistant",
    demo: "#",
    caseStudy: "#",
    featured: true,
  },
  {
    slug: "smartphone-price-prediction",
    title: "Smartphone Price Prediction & Tier Classifier",
    summary:
      "Regression and classification models that predict smartphone prices and label devices as budget or premium.",
    description:
      "An end-to-end machine learning project combining regression for price prediction with a classifier that labels smartphones as 'expensive' or 'cheap' based on specifications. The project covers data cleaning, feature engineering, model comparison, and evaluation using Scikit-learn.",
    features: [
      "Regression model for continuous price prediction",
      "Binary classifier for expensive vs. cheap tier labeling",
      "Feature engineering from raw specification data",
      "Model comparison and evaluation with Scikit-learn",
    ],
    tech: ["Machine Learning", "Regression", "Classification", "Feature Engineering", "Scikit-learn"],
    image: "smartphone",
    github: "https://github.com/mahilet-alemayehu/smartphone-price-prediction",
    demo: "#",
    caseStudy: "#",
    featured: true,
  },
  {
    slug: "banking-sentiment-analysis",
    title: "Banking App Sentiment Analysis",
    summary:
      "An NLP pipeline that classifies customer reviews of a banking app using a Linear SVM text classifier.",
    description:
      "A natural language processing project analyzing customer sentiment toward a banking mobile application. Text reviews are cleaned, vectorized, and classified with a Linear SVM to surface actionable sentiment trends for product and support teams.",
    features: [
      "Text preprocessing and vectorization pipeline",
      "Linear SVM sentiment classifier",
      "Sentiment trend analysis across review categories",
      "Evaluation with precision, recall, and F1 metrics",
    ],
    tech: ["NLP", "Linear SVM", "Text Classification", "Python"],
    image: "sentiment",
    github: "https://github.com/mahilet-alemayehu/banking-sentiment-analysis",
    demo: "#",
    caseStudy: "#",
    featured: true,
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Artificial Intelligence Engineer",
    company: "Commercial Bank of Ethiopia",
    employmentType: "Full-time",
    location: "Addis Ababa, Ethiopia",
    locationType: "On-site",
    startDate: "Nov 2024",
    endDate: "Present",
    duration: "1 yr 9 mos",
    description: [
      "Design and deploy AI-driven systems supporting banking operations and decision-making.",
      "Build and maintain machine learning pipelines from data preparation through deployment.",
      "Collaborate with cross-functional teams to translate business needs into applied AI solutions.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "MSc in Artificial Intelligence",
    institution: "Addis Ababa University",
    period: "2024 – Expected 2028",
    status: "In Progress",
    details:
      "Graduate research focused on large language models, machine learning systems, and responsible AI.",
  },
  {
    degree: "BSc in Electrical & Computer Engineering",
    institution: "Hawassa University",
    period: "2019 – 2023",
    status: "Completed",
    details:
      "Foundational engineering degree covering electrical systems, embedded computing, and signal processing.",
  },
];

export const certifications: Certification[] = [
  { title: "Machine Learning Specialization", issuer: "Coursera", category: "Machine Learning" },
  { title: "Deep Learning Specialization", issuer: "Coursera", category: "Deep Learning" },
  { title: "Python for Everybody", issuer: "Coursera", category: "Python" },
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", category: "AWS" },
  { title: "Docker for Developers", issuer: "Docker", category: "Docker" },
  { title: "Azure AI Fundamentals", issuer: "Microsoft", category: "Microsoft" },
  { title: "Google Data Analytics", issuer: "Google", category: "Google" },
];

export const researchInterests: ResearchInterest[] = [
  {
    title: "Large Language Models",
    description:
      "Investigating efficient fine-tuning, retrieval augmentation, and evaluation methods for LLMs in specialized domains.",
  },
  {
    title: "Machine Learning Systems",
    description:
      "Studying the engineering practices required to move ML models reliably from notebooks into production.",
  },
  {
    title: "Robotics",
    description:
      "Exploring the intersection of control systems and learning-based approaches for autonomous behavior.",
  },
  {
    title: "Computer Vision",
    description:
      "Applying deep learning to visual perception tasks, from classification to real-time detection.",
  },
  {
    title: "Explainability",
    description:
      "Researching interpretability techniques that make model decisions understandable to domain experts.",
  },
  {
    title: "Responsible AI",
    description:
      "Examining fairness, safety, and governance practices for deploying AI systems in sensitive settings.",
  },
];
