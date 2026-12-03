import type { ProjectItem } from './types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'enterprise-rag-assistant',
    title: 'Enterprise RAG Assistant',
    category: 'RAG Systems',
    featured: true,
    description:
      'Retrieval-augmented knowledge assistant that helps site engineers query SOPs and technical manuals with grounded citations.',
    iconClass: 'fas fa-book-open',
    variant: 'default',
    demoUrl: '#',
    codeUrl: '#',
    techStack: ['Python', 'RAG', 'LLMs', 'Embeddings', 'Vector Search', 'Prompt Engineering'],
    caseStudy: {
      positioning: 'Enterprise Knowledge Assistant using Retrieval-Augmented Generation',
      problem:
        'Site engineers need fast, accurate answers from Standard Operating Procedures (SOPs) and technical manuals. Searching large operational PDFs by hand slows field work and risks skipped steps.',
      solution:
        'Built a RAG application that retrieves relevant procedure chunks via vector search and grounds LLM answers directly in approved documentation.',
      architectureSteps: [
        'Technical Documentation & SOPs',
        'Document Processing & Text Chunking',
        'Embedding Generation & Vector Search',
        'User Query -> Similarity Retrieval',
        'Context Construction & Prompt Engineering',
        'LLM Generation & Response Validation',
        'Grounded Answer / Out-of-Scope Fallback',
      ],
      implementation: [
        'Document ingestion pipeline with text chunking and embedding generation for semantic retrieval.',
        'Context construction and prompt rules that constrain LLM responses to retrieved documentation.',
        'Response validation, out-of-scope query detection, and fallback handling to reduce unsupported answers.',
      ],
      challenges:
        'Tuning chunk size and overlap so multi-step technical procedures stay intact without exceeding prompt context limits.',
      limitations: 'Internal enterprise deployment; source repository and live demo are private.',
      futureImprovements:
        'Automated retrieval evaluation benchmarks, hybrid keyword + vector search, and inline citation highlighting.',
    },
  },
  {
    id: 'mcp-plane-integration',
    title: 'MCP-Based Plane Integration',
    category: 'MCP Integration',
    featured: true,
    description:
      'Experimental Python MCP server exposing self-hosted Plane REST endpoints as structured tools for AI clients.',
    iconClass: 'fas fa-cubes',
    variant: 'default',
    demoUrl: '#',
    codeUrl: '#',
    techStack: ['Python', 'Model Context Protocol', 'Python MCP SDK', 'Asyncio', 'REST APIs'],
    caseStudy: {
      positioning: 'Project Management Tool Harness via Model Context Protocol',
      problem:
        'Managing issues and workspaces in a self-hosted Plane instance across multiple REST endpoints requires repetitive manual steps or brittle one-off scripts.',
      solution:
        'Built an experimental MCP server in Python that wraps Plane REST API endpoints as typed, schema-validated MCP tools.',
      architectureSteps: [
        'User -> AI Application / MCP Client',
        'MCP Server (Python MCP SDK)',
        'Registered Tools & Asyncio Handlers',
        'Plane REST API -> Self-Hosted Plane Instance',
        'Structured Tool Response -> AI Application',
      ],
      implementation: [
        'Built an MCP server using the Python MCP SDK and asynchronous Python (Asyncio).',
        'Wrapped Plane REST API endpoints as structured tools with explicit failure handling.',
        'Tested client-server MCP tool calls across project management workflows.',
      ],
      challenges:
        'Designing clear tool schemas and returning predictable error payloads when upstream REST calls fail.',
      limitations:
        'Experimental build only — not claimed as production-ready or a fully autonomous agent.',
      futureImprovements:
        'Broader endpoint coverage, stricter input/output schema validation, and automated integration tests.',
    },
  },
  {
    id: 'lms-automation-portal',
    title: 'LMS Automation & Assessment Portal',
    category: 'Backend Development',
    featured: true,
    description:
      'Internal automation platform handling candidate registration, LMS user provisioning, assessment assignment, and score retrieval.',
    iconClass: 'fas fa-cogs',
    variant: 'default',
    demoUrl: '#',
    codeUrl: '#',
    techStack: ['Python', 'REST APIs', 'SQL', 'Workflow Automation', 'Backend'],
    caseStudy: {
      positioning: 'Automated LMS Integration and Candidate Assessment Portal',
      problem:
        'Manual candidate registration, LMS account creation, test allocation, and score collection create repetitive administrative bottlenecks.',
      solution:
        'Built an internal Python portal that collects candidate records and automates account creation, test assignment, and result syncing over LMS REST APIs.',
      architectureSteps: [
        'Candidate Form Collection',
        'Python Backend Validation & Database Storage',
        'LMS REST API Integration (User Creation)',
        'Automated Assessment Assignment',
        'Result Retrieval & Evaluation Display',
      ],
      implementation: [
        'Candidate intake forms and profile management backed by relational SQL storage.',
        'Automated LMS user provisioning and assessment allocation over REST APIs.',
        'Score retrieval and evaluation summaries for internal reviewers.',
      ],
      challenges:
        'Keeping local candidate records synchronized with external LMS API state when multi-step provisioning fails mid-flight.',
      limitations: 'Internal organizational tool; source code and live URL are private.',
      futureImprovements: 'Retry queues for failed API calls and role-based audit logging.',
    },
  },
  {
    id: 'arogyam-ai',
    title: 'Arogyam.ai',
    category: 'Generative AI',
    featured: true,
    description:
      'Doctor-patient consultation platform built with Python, Flask, MySQL, Hugging Face Transformers, translation APIs, and RBAC.',
    iconClass: 'fas fa-heartbeat',
    variant: 'healthcare',
    demoUrl: '#',
    codeUrl: 'https://github.com/Kawinkawin/Arogyam.ai',
    techStack: [
      'Python',
      'Flask',
      'MySQL',
      'Hugging Face Transformers',
      'Google Cloud Translation',
      'Docker',
      'RBAC',
    ],
    caseStudy: {
      positioning: 'Doctor-Patient Consultation Platform with Multilingual AI Support',
      problem:
        'Clinicians and patients need structured consultation workflows, multilingual communication, and context-aware assistance without removing clinical oversight.',
      solution:
        'Built a Flask and MySQL healthcare web app with Role-Based Access Control (RBAC), appointment scheduling, multilingual translation, and specialty-aware AI support.',
      architectureSteps: [
        'Doctor / Patient Registration (RBAC)',
        'Consultation & Patient History Context',
        'Hugging Face Transformers AI Assistance',
        'Google Cloud Translation API (Multilingual)',
        'Pharmacy & Follow-Up Reminder Workflows',
      ],
      implementation: [
        'Doctor and patient accounts protected by Role-Based Access Control (RBAC).',
        'Specialty-aware AI responses using Hugging Face Transformers grounded in patient history.',
        'Google Cloud Translation API integration, appointment scheduling, and Docker packaging.',
      ],
      challenges:
        'Keeping AI-generated healthcare summaries strictly assistive so clinicians retain final judgment.',
      limitations:
        'AI outputs are informational only and require clinical verification; HIPAA-grade field encryption and full audit trails remain future work.',
      futureImprovements:
        'Field-level encryption, clinician feedback loops, and structured audit logging.',
    },
  },
  {
    id: 'market-mind-ai',
    title: 'Market Mind AI',
    category: 'Machine Learning',
    description:
      'Stock market analysis app combining LLM-driven RAG pipelines, LSTM price forecasting, and CNN chart diagnostics.',
    iconClass: 'fas fa-chart-line',
    variant: 'default',
    demoUrl: 'https://github.com/Kawinkawin/Market-Mind.AI',
    codeUrl: 'https://github.com/Kawinkawin/Market-Mind.AI',
    techStack: ['React.js', 'MongoDB', 'NLP', 'LSTM', 'Machine Learning'],
  },
  {
    id: 'ai-speech-therapy-game',
    title: 'AI Speech Therapy Game',
    category: 'Machine Learning',
    description:
      'Interactive speech therapy game pairing targeted pronunciation exercises with real-time audio feedback and progress tracking.',
    iconClass: 'fas fa-gamepad',
    variant: 'speech',
    demoUrl: 'https://github.com/Kawinkawin/AI-Speech-Therapy-Game',
    codeUrl: 'https://github.com/Kawinkawin/AI-Speech-Therapy-Game',
    techStack: ['AI/ML', 'Speech Recognition', 'Unity', 'Node.js', 'MongoDB'],
  },
  {
    id: 'surveillance-vit',
    title: 'Surveillance System using Vision Transformers',
    category: 'Computer Vision',
    description:
      'Real-time object detection and activity monitoring in video streams built with Vision Transformers (ViT) and PyTorch.',
    iconClass: 'fas fa-video',
    variant: 'vision',
    demoUrl: 'https://github.com/Kawinkawin/Surveillance-Using-Vision-Transformers',
    codeUrl: 'https://github.com/Kawinkawin/Surveillance-Using-Vision-Transformers',
    techStack: ['Python', 'PyTorch', 'ViT', 'OpenCV', 'Computer Vision'],
  },
  {
    id: 'dream-pdf',
    title: 'Dream-PDF',
    category: 'Generative AI',
    description:
      'Cross-platform PDF reader using BERT for sentiment analysis and RVC voice models for expressive audio narration.',
    iconClass: 'fas fa-file-pdf',
    variant: 'pdf',
    demoUrl: '#',
    codeUrl: '#',
    techStack: ['ReactJS', 'ExpressJS', 'Python', 'Flask', 'Flutter'],
  },
  {
    id: 'text-summarizer',
    title: 'Text-Summarizer',
    category: 'Generative AI',
    description:
      'Web summarization app built with the T5 Transformer model, a Flask API backend, and a Streamlit UI.',
    iconClass: 'fas fa-file-alt',
    variant: 'text-summarizer',
    demoUrl: '#',
    codeUrl: '#',
    techStack: ['Python 3.x', 'Flask', 'T5', 'PyTorch', 'Streamlit'],
  },
];
