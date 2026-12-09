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
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const roles = [
  "AI Engineer",
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mahilet-alemayehu-395b8a291/", icon: "Linkedin" },
  { label: "GitHub", href: "https://github.com/MAHI134456", icon: "Github" },
  { label: "Email", href: "mailto:mahiletalemayehu36@gmail.com", icon: "Mail" },
  // TODO: Verify these URLs are correct before publishing
  // { label: "X", href: "https://x.com/mahilet_ai", icon: "Twitter" },
  // { label: "Medium", href: "https://medium.com/@mahilet-alemayehu", icon: "BookOpen" },
  // { label: "Kaggle", href: "https://kaggle.com/mahiletalemayehu", icon: "Trophy" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "Code2",
    skills: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 88 },
    ],
  },
  {
    title: "Machine Learning",
    icon: "BrainCircuit",
    skills: [
      { name: "Machine Learning", level: 92 },
      { name: "Deep Learning", level: 88 },
      { name: "Scikit-learn", level: 92 },
      { name: "TensorFlow", level: 82 },
      { name: "PyTorch", level: 84 },
      { name: "Pandas", level: 93 },
      { name: "NumPy", level: 93 },
    ],
  },
  {
    title: "Generative AI & NLP",
    icon: "Sparkles",
    skills: [
      { name: "Generative AI", level: 85 },
      { name: "NLP", level: 87 },
      { name: "LLMs & RAG", level: 86 },
    ],
  },
  {
    title: "Backend & Data",
    icon: "Server",
    skills: [
      { name: "FastAPI", level: 90 },
      { name: "REST APIs", level: 88 },
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 78 },
    ],
  },
  {
    title: "DevOps & Tooling",
    icon: "Cpu",
    skills: [
      { name: "Docker", level: 82 },
      { name: "Git", level: 92 },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "ai-electrical-assistant",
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
    tech: ["FastAPI", "Python", "LLMs & RAG", "Generative AI", "PostgreSQL"],
    image: "assistant",
    github: "https://github.com/MAHI134456/ai-electrical-assistant",
    demo: undefined,
    caseStudy: undefined,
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
    github: "https://github.com/MAHI134456/ML_Project_Jiji",
    demo: undefined,
    caseStudy: undefined,
    featured: true,
  },
  {
    slug: "amharic-ecommerce-data-extractor",
    title: "Amharic E-Commerce Data Extractor",
    summary:
      "An NLP pipeline that extracts structured product data from Amharic-language e-commerce Telegram channels.",
    description:
      "A data extraction pipeline designed to process unstructured Amharic text from e-commerce Telegram channels. It uses NLP techniques to identify and extract product names, prices, and locations, producing structured datasets suitable for downstream analysis and model training.",
    features: [
      "Amharic text preprocessing and tokenisation pipeline",
      "Named entity recognition for product, price, and location extraction",
      "Telegram channel data ingestion",
      "Structured output for downstream ML and analytics workflows",
    ],
    tech: ["NLP", "Python", "Named Entity Recognition", "Data Engineering"],
    image: "sentiment",
    github: "https://github.com/MAHI134456/amharic_e_comerce_data_extractor",
    demo: undefined,
    caseStudy: undefined,
    featured: true,
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "AI/ML Engineer",
    company: "Commercial Bank of Ethiopia",
    employmentType: "Full-time",
    location: "Addis Ababa, Ethiopia",
    locationType: "On-site",
    startDate: "Nov 2024",
    endDate: "Present",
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
    period: "2024 – Expected June 2028",
    status: "In Progress",
    details:
      "Graduate research focused on large language models, machine learning systems, and responsible AI.",
  },
  {
    degree: "BSc in Computer Engineering",
    institution: "Hawassa University",
    period: "2018 – 2023",
    status: "Completed",
    details:
      "Foundational engineering degree covering computer systems, embedded computing, and software engineering.",
  },
];

export const certifications: Certification[] = [
  { title: "AI Mastery Training Program", issuer: "Kifiya Financial Technology", category: "Machine Learning" },
  { title: "AI Fundamentals", issuer: "Udacity", category: "Deep Learning" },
  { title: "Programming Fundamentals", issuer: "Udacity", category: "Python" },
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
