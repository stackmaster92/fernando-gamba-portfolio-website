// Import project images from src/images
import project1 from "../images/hostinger.png";
import project2 from "../images/adventureclues.png";
import project3 from "../images/data.worldbank.org.png";
import project4 from "../images/fao.org.png";
import project5 from "../images/firstrade.png";
import project6 from "../images/hsbc.png";
import project7 from "../images/matsuyama.co.png";
import project8 from "../images/tradingeconomics.com.png";
import project9 from "../images/us.betway.png";
import project10 from "../images/vaave.png";
import project11 from "../images/worklete.png";
import project12 from "../images/webullcorp.png";
import project13 from "../images/loveawake.png";
import project14 from "../images/sofi.png";
import project15 from "../images/pokerrankings.eu.png";

const GITHUB = "https://github.com/fgamba";

// Static projects data — images unchanged; content follows Fernando Gamba's resume
export const projects = [
  {
    id: 1,
    Title: "Engineering Quality & Code Review",
    Description: "Frontend and backend quality assurance for a digital investment platform connecting startups with investment funds. Review pull requests across Python, React, and TypeScript, checking correctness, integration quality, and maintainability, and flag defects and gaps against business requirements.",
    Img: project1,
    TechStack: ["Python", "React.js", "TypeScript", "JavaScript", "Code Review", "Software Testing"],
    Github: GITHUB,
  },
  {
    id: 2,
    Title: "Multi-Provider AI Gateway",
    Description: "Centralized multi-provider AI gateway built with Python, FastAPI, and LiteLLM. Unified model access, intelligent routing, API key management, usage metering, cost tracking, and rate limiting for educational and enterprise workloads.",
    Img: project2,
    TechStack: ["Python", "FastAPI", "LiteLLM", "LLMs", "PostgreSQL", "Docker", "AWS"],
    Github: GITHUB,
  },
  {
    id: 3,
    Title: "Scientific Metadata for NKI",
    Description: "Automated metadata extraction and standardization for the Netherlands Cancer Institute. Improved treatment classification, sample-level annotations, and scientific data consistency with LLM, RAG, and semantic search pipelines.",
    Img: project3,
    TechStack: ["Python", "LLMs", "RAG", "Semantic Search", "PostgreSQL", "Supabase"],
    Github: GITHUB,
  },
  {
    id: 4,
    Title: "AI Educational Content Platform",
    Description: "AI-powered educational content generation integrating Gemini, Claude, and document retrieval. Model selection, context optimization, caching, and cost-quality trade-offs kept generation reliable and affordable.",
    Img: project4,
    TechStack: ["Python", "FastAPI", "Gemini", "Claude", "RAG", "React.js", "Vercel"],
    Github: GITHUB,
  },
  {
    id: 5,
    Title: "Multimodal Model Evaluation",
    Description: "Evaluation and deployment of multimodal models including NVIDIA Cosmos, FLUX, Wan, and CogVideoX. Compared inference performance, output quality, GPU requirements, and infrastructure cost before production use.",
    Img: project5,
    TechStack: ["Python", "NVIDIA Cosmos", "FLUX", "Wan", "CogVideoX", "Docker", "AWS"],
    Github: GITHUB,
  },
  {
    id: 6,
    Title: "Financial Platform Modernization",
    Description: "Technical planning and engineering lead for modernizing a financial services platform. Backend services in Python, FastAPI, and Node.js, PostgreSQL data modeling, REST integrations, and containerized AWS deployments with CI/CD.",
    Img: project6,
    TechStack: ["Python", "FastAPI", "Node.js", "PostgreSQL", "REST APIs", "AWS", "Docker", "CI/CD"],
    Github: GITHUB,
  },
  {
    id: 7,
    Title: "Cloud Infrastructure & Digital Platforms",
    Description: "Cloud infrastructure and delivery across digital business platforms. Backend services and third-party API integrations in Python and Node.js, with AWS, Docker, and GitHub Actions for containerized CI/CD.",
    Img: project7,
    TechStack: ["Python", "Node.js", "REST APIs", "AWS", "Docker", "GitHub Actions", "CI/CD"],
    Github: GITHUB,
  },
  {
    id: 8,
    Title: "Text-to-Video Generative Platform",
    Description: "Generative AI platform that turns text documents into video. Python and FastAPI services for document processing and LLM calls, agentic workflows with LangChain and LangGraph, and FFmpeg multimedia pipelines on AWS.",
    Img: project8,
    TechStack: ["Python", "FastAPI", "LangChain", "LangGraph", "FFmpeg", "AWS", "Docker"],
    Github: GITHUB,
  },
  {
    id: 9,
    Title: "Off-Market Real Estate Data",
    Description: "Python ETL for off-market real estate data, combining web scraping, external APIs, and cloud storage. Data models and transformations improved deal discovery accuracy by 25% and accelerated reporting by 40%, with GPT-3 assistants and React ROI dashboards.",
    Img: project9,
    TechStack: ["Python", "SQL", "GPT-3", "ETL", "React.js", "REST APIs", "Data Analytics"],
    Github: GITHUB,
  },
  {
    id: 10,
    Title: "WooCommerce to Shopify Migration",
    Description: "Custom frontend and backend work for an international e-commerce operation, including the migration from WooCommerce to Shopify. Resolved critical defects and kept the storefront aligned with ongoing retail operations.",
    Img: project10,
    TechStack: ["PHP", "JavaScript", "TypeScript", "React.js", "WordPress", "WooCommerce", "Shopify"],
    Github: GITHUB,
  },
  {
    id: 11,
    Title: "Scalable Backend & Cloud Apps",
    Description: "Technical planning and architecture for scalable backend systems. Python, FastAPI, and Node.js services, REST APIs, PostgreSQL, and AWS deployments with a focus on performance, maintainability, and delivery with stakeholders.",
    Img: project11,
    TechStack: ["Python", "FastAPI", "Node.js", "PostgreSQL", "REST APIs", "AWS", "Docker", "CI/CD"],
    Github: GITHUB,
  },
  {
    id: 12,
    Title: "CRM Integration Services",
    Description: "Python backend services for CRM integrations, customer workflows, and business process automation. REST APIs connected internal applications with third-party platforms on AWS.",
    Img: project12,
    TechStack: ["Python", "AWS", "SQL", "REST APIs", "CRM Integration"],
    Github: GITHUB,
  },
  {
    id: 13,
    Title: "AI Chatbot Web Platform",
    Description: "Backend lead for a corporate web platform with an AI-powered chatbot. REST APIs for chatbot responses, structured content, and frontend integration, plus Google Analytics and Google Cloud components.",
    Img: project13,
    TechStack: ["Node.js", "JavaScript", "PHP", "REST APIs", "React.js", "Google Cloud"],
    Github: GITHUB,
  },
  {
    id: 14,
    Title: "Parachute Healthcare App",
    Description: "Healthcare application for postoperative medication management. Backend logic, mobile-oriented interfaces, and administrative tools so physicians can adjust patient medication tracking in an AWS and Firebase environment.",
    Img: project14,
    TechStack: ["AWS", "Firebase", "MySQL", "JavaScript", "PHP"],
    Github: GITHUB,
  },
  {
    id: 15,
    Title: "International Client Platforms",
    Description: "Custom web applications for international clients, including the Recording Industry Association of America and GCSG, plus more than 100 freelance deliveries and 3,000 billable hours. Database-driven features, e-commerce, and security incident recovery.",
    Img: project15,
    TechStack: ["JavaScript", "PHP", "MySQL", "WordPress", "WooCommerce", "jQuery"],
    Github: GITHUB,
  },
];
