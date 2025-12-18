
import { Project, SkillCategory, ExperienceItem, BlogPost, Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'rag',
    title: 'Enterprise RAG Systems',
    description: 'Transform your company’s static data into an intelligent conversational engine with citation-backed accuracy.',
    icon: 'database',
    features: ['Multi-tenant Isolation', 'Hybrid Search (Vector + Keyword)', 'Source Attribution']
  },
  {
    id: 'agents',
    title: 'Agentic Workflows',
    description: 'Build autonomous AI agents that can interact with your file systems, APIs, and tools to execute complex tasks.',
    icon: 'robot',
    features: ['MCP Integration', 'Tool Use & Tool Calling', 'Self-Correction Loops']
  },
  {
    id: 'strategy',
    title: 'AI Strategy & Audits',
    description: 'Technical consulting to identify AI opportunities and audit existing pipelines for performance and cost.',
    icon: 'trending-up',
    features: ['Latency Optimization', 'Cost-to-Performance Audits', 'Tech Stack Planning']
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Multi-Tenant Compliance Engine',
    problem: 'Enterprises struggle to manage compliance across diverse HITRUST and SOC 2 documents while ensuring data isolation.',
    solution: 'Engineered a RAG-based solution with strict tenant isolation, delivering instant, high-fidelity audit responses.',
    deepDive: {
      architecture: 'Distributed Vector Architecture',
      model: 'LlamaIndex + Qdrant',
      metrics: 'Zero cross-tenant leakage; < 2s response latency'
    },
    tags: ['RAG', 'LangChain', 'Security', 'FastAPI'],
    links: {
      github: 'https://github.com/SheshuGit',
      demo: '#'
    }
  },
  {
    id: '2',
    title: 'MCP Intelligent File Agent',
    problem: 'Traditional search tools lack the ability to reason over internal document structures and metadata.',
    solution: 'Designed an intelligent agent that reads, searches, and summarizes local and cloud data using the Model Context Protocol.',
    deepDive: {
      architecture: 'Model Context Protocol (MCP)',
      model: 'Google ADK + Custom Tools',
      metrics: 'Real-time reasoning over 10k+ files'
    },
    tags: ['Agents', 'MCP', 'Google ADK', 'Python'],
    links: {
      github: 'https://github.com/SheshuGit'
    }
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Core AI',
    skills: ['PyTorch', 'TensorFlow', 'LangChain', 'LlamaIndex', 'HuggingFace']
  },
  {
    name: 'Engineering',
    skills: ['Python', 'FastAPI', 'Docker', 'SQL', 'TypeScript']
  },
  {
    name: 'Infrastructure',
    skills: ['AWS Bedrock', 'GCP Vertex AI', 'Qdrant', 'FAISS', 'PostgreSQL']
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'AI Full Stack Developer',
    company: 'Catalyst Info Labs',
    duration: '2025 — Present',
    description: [
      'Architecting RAG pipelines for legal and medical compliance firms.',
      'Integrating LLMs into existing SaaS workflows to automate data entry and reasoning.',
      'Consulting on cost-effective model selection (Open vs Closed source).'
    ]
  },
  {
    role: 'AI Researcher & Engineer',
    company: 'KITS (Academia)',
    duration: '2021 — 2025',
    description: [
      'Focused on Deep Learning and Machine Learning specialization.',
      'Published/Developed 5+ major AI projects in health and automation.',
      'Maintained 8.1/10.0 CGPA while managing freelance client projects.'
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'Why RAG is the Future of Enterprise AI',
    excerpt: 'How custom retrieval-augmented generation beats fine-tuning for most business use cases.',
    date: 'Dec 02, 2024',
    readTime: '6 min read',
    link: '#'
  }
];
