// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Umang Baldaniya",
  headline: "AI / ML Engineer",
  tagline: "Agentic AI, LLM & GenAI Systems",
  summary:
    "AI Engineer with 3+ years of experience building production-grade GenAI, agentic AI, backend systems and workflow orchestration across NLP, computer vision and RAG. Co-architected a multi-tenant AI agent platform powering custom AI agents through MCP, and built GenAI pipelines reducing manual effort by ~80% and operating costs by 60%.",
  location: "Ahmedabad, India",
  email: "Umangbaldaniya028@gmail.com",
  phone: "+91 9998116503",
  linkedin: "https://www.linkedin.com/in/umang-baldaniya-3a57561b7/",
  github: "https://github.com/UMANGG2002",
  resumeNote: "Available for AI / ML engineering roles",
};

export const stats = [
  { value: "3+", label: "Years building AI systems" },
  { value: "~80%", label: "Manual editing effort cut" },
  { value: "60%", label: "Operating cost reduction" },
  { value: "~5K/hr", label: "Videos processed" },
  { value: "100+", label: "REST endpoints turned into MCP tools" },
  { value: "97.1", label: "Columbia benchmark F1" },
];

export const experience = [
  {
    role: "Data Science Engineer",
    company: "Genuin Inc",
    location: "India",
    period: "Aug 2023 – Aug 2026",
    blurb:
      "Built the agentic AI platform, GenAI content pipelines, ML models and the distributed backend behind a social video product.",
    projects: [
      {
        name: "LLM Agent Workflow Engine",
        stack: ["Google ADK", "Python", "FastAPI", "Redis", "MongoDB", "MCP"],
        bullets: [
          "Worked on a multi-tenant system where users describe a workflow in natural language and it runs as a multi-agent pipeline; designed the planning and runtime execution modules.",
          "Built the LLM orchestration layer using Pydantic schemas to validate structured outputs, with a handler interface for adding new agents and tools via function calling.",
          "Implemented Redis-backed task execution with MongoDB checkpoints, supporting pause/resume for human approval, retries on failure and recovery from the last saved state.",
          "Converted 100+ existing REST API endpoints into MCP tools with shared schemas and auth, which agents call as tools to carry out workflow steps.",
        ],
      },
      {
        name: "Clip-It: AI Content Repurposing Service",
        stack: ["GenAI", "LLM-as-a-Judge", "Computer Vision", "TalkNet", "Python", "Prefect"],
        bullets: [
          "Built an end-to-end GenAI pipeline converting long-form video into short-form clips using agents for segmentation, hook detection, reframing and LLM-based clip ranking.",
          "Cut editing time by ~80% and cost by 60%, generating 8–12 ranked clips from a 60-minute video in under 15 minutes.",
          "Achieved a 73% approval rate across 1,000+ viewers in human evaluation.",
          "Established prompt engineering practices: versioned prompt templates, few-shot and chain-of-thought patterns.",
          "Set up LLM evaluation with golden-set regression checks and quality/latency/cost benchmarking.",
          "Developed SmartCrop, a parallel face detection and multi-object tracking pipeline for TalkNet active-speaker detection using IOU-based association and landmark-anchored crops — cutting track ID switches by ~30% and improving Columbia benchmark F1 from 96.3 to 97.1 without retraining.",
        ],
      },
      {
        name: "Category & Topic Classifier",
        stack: ["NLP", "BERT", "PyTorch", "Multi-Task Learning"],
        bullets: [
          "Developed a BERT-based multi-task classifier to categorize video transcripts into predefined categories and multiple relevant topics.",
          "Implemented a shared transformer encoder with separate classification heads, achieving 93.9% Category Macro F1 and 89.6% Topic Macro F1.",
          "Fine-tuned BERT using a joint training objective combining categorical cross-entropy and binary cross-entropy for multi-class and multi-label prediction.",
          "Integrated model predictions into the content pipeline to automate video categorization and multi-topic tagging.",
        ],
      },
      {
        name: "Content Ingestion & Processing Platform",
        stack: ["AWS ECS", "Prefect", "Python", "ClickHouse", "MongoDB", "Ray", "Docker", "Kubernetes"],
        bullets: [
          "Designed a distributed workflow orchestration system, built with Prefect, that ingests videos from social media platforms through queue-based ingestion.",
          "Scaled processing to ~5K videos/hour using autoscaled workers for transcoding, speech-to-text, clustering, captioning and embedding generation.",
          "Built data warehousing and analytics pipelines for content and engagement metrics.",
          "Used data modeling and precomputed aggregations to get up to 3× faster queries and real-time cohort reporting.",
          "Managed cloud-native deployments on AWS (ECS, EC2, S3, Lambda) with Docker, Kubernetes and GitHub Actions CI/CD.",
        ],
      },
      {
        name: "Content Management Backend & Async Processing Services",
        stack: ["Python", "FastAPI", "Celery", "Kafka", "MongoDB", "REST APIs", "Microservices"],
        bullets: [
          "Built a microservice-based FastAPI backend for content management, with CRUD, paginated and sequencer APIs to manage content across the staging area and the production backend.",
          "Built scheduling APIs for time-zone-aware scheduling and automated triggering of AI algorithms and content ingestion flows.",
          "Designed an event-driven sync pipeline using Kafka to keep the staging area consistent with the production backend, propagating changes such as deletions.",
          "Implemented Celery workers and an asynchronous processing pipeline to handle video sanitization and processing in the background.",
        ],
      },
    ],
  },
  {
    role: "Data Science Intern",
    company: "Nervanik AI Labs",
    location: "India",
    period: "Jan 2023 – Jun 2023",
    blurb: "Fleet and driver analytics on telematics and geospatial data.",
    projects: [
      {
        name: "Driver & Fleet Performance Analytics",
        stack: ["Python", "ELD Data", "Geospatial Analytics"],
        bullets: [
          "Developed driver and fleet performance analytics using ELD and geospatial data, identifying driving behaviour trends, traffic hotspots and delivery hub patterns.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    title: "Agent-as-Spec Console",
    tag: "Live demo",
    description:
      "A deployed console for the Agent-as-Spec project. Open it to see the work running live.",
    stack: ["Vercel", "Web"],
    link: "https://agent-as-spec-xcva-h316iaujy-joey-7d3b.vercel.app/",
    featured: true,
  },
  {
    title: "LLM Agent Workflow Engine",
    tag: "Agentic AI",
    description:
      "Multi-tenant system turning natural-language workflow descriptions into multi-agent pipelines, with planning, runtime execution, 100+ MCP tools, human-in-the-loop approval and crash recovery.",
    stack: ["Google ADK", "FastAPI", "Redis", "MongoDB", "MCP"],
    link: null,
  },
  {
    title: "Clip-It: AI Content Repurposing",
    tag: "GenAI · Computer Vision",
    description:
      "Long-form video to ranked short-form clips via segmentation, hook detection, reframing and LLM-as-a-judge ranking. 8–12 clips from a 60-minute video in under 15 minutes, 73% human approval.",
    stack: ["LLM-as-a-Judge", "TalkNet", "Prefect", "Computer Vision"],
    link: null,
  },
  {
    title: "SmartCrop Active-Speaker Pipeline",
    tag: "Computer Vision",
    description:
      "Parallel face detection and multi-object tracking for TalkNet active-speaker detection, with IOU-based association and landmark-anchored crops. ~30% fewer track ID switches; Columbia F1 96.3 → 97.1 with no retraining.",
    stack: ["Face Detection", "MOT", "TalkNet", "PyTorch"],
    link: null,
  },
  {
    title: "Category & Topic Classifier",
    tag: "NLP · Deep Learning",
    description:
      "BERT multi-task classifier with a shared encoder and separate heads for categories and multi-label topics. 93.9% Category Macro F1, 89.6% Topic Macro F1.",
    stack: ["BERT", "PyTorch", "Multi-Task Learning"],
    link: null,
  },
  {
    title: "Content Ingestion Platform",
    tag: "Data · MLOps",
    description:
      "Distributed Prefect orchestration ingesting social video through queue-based ingestion, scaling to ~5K videos/hour on autoscaled workers, with ClickHouse analytics and up to 3× faster queries.",
    stack: ["Prefect", "Ray", "ClickHouse", "Kubernetes", "AWS ECS"],
    link: null,
  },
  {
    title: "Content Management & Async Services",
    tag: "Backend",
    description:
      "Microservice FastAPI backend with paginated and sequencer APIs, time-zone-aware scheduling, Celery workers and an event-driven Kafka sync pipeline keeping staging consistent with production.",
    stack: ["FastAPI", "Celery", "Kafka", "MongoDB"],
    link: null,
  },
  {
    title: "Fleet & Driver Analytics",
    tag: "Data Science",
    description:
      "Driver and fleet performance analytics on ELD and geospatial data, surfacing driving behaviour trends, traffic hotspots and delivery hub patterns.",
    stack: ["Python", "Geospatial", "ELD"],
    link: null,
  },
];

export const skillGroups = [
  {
    title: "Languages & Backend",
    items: ["Python", "SQL", "FastAPI", "REST APIs", "Microservices", "Celery", "Event-Driven & Distributed Systems", "System Design", "React.js", "JavaScript"],
  },
  {
    title: "LLMs & GenAI",
    items: ["OpenAI", "Anthropic (Claude)", "Google Gemini", "Hugging Face Transformers", "Prompt & Context Engineering", "Few-Shot Learning", "Structured Outputs", "Function Calling", "Tool Use", "Embeddings"],
  },
  {
    title: "Agentic AI & RAG",
    items: ["Google ADK", "LangGraph", "MCP", "A2A", "Multi-Agent Systems", "Planning & Reasoning", "Agent Memory & State", "Human-in-the-Loop", "Guardrails", "RAG Pipelines", "Hybrid Search", "Re-ranking", "Milvus", "Qdrant"],
  },
  {
    title: "ML, Deep Learning & CV",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "LightGBM", "BERT", "Transformers", "CNN / LSTM", "ASR", "Object & Face Detection", "Multi-Object Tracking", "Time-Series Forecasting", "Anomaly Detection", "A/B Testing"],
  },
  {
    title: "MLOps & Model Lifecycle",
    items: ["AWS SageMaker", "SageMaker Pipelines", "Training & Tuning Jobs", "Model Registry", "SageMaker Experiments", "Model Deployment", "Model Monitoring", "Hyperparameter Optimization", "CI/CD"],
  },
  {
    title: "Evaluation & Observability",
    items: ["LLM-as-a-Judge", "RAGAS", "DeepEval", "Golden Datasets", "Hallucination Detection", "Regression Testing", "Prompt Versioning", "OpenTelemetry", "Distributed Tracing", "Latency & Cost Benchmarking"],
  },
  {
    title: "Data & Cloud Infrastructure",
    items: ["Prefect", "Airflow", "Kafka", "Ray", "ClickHouse", "MongoDB", "Redis", "ETL / ELT", "Data Modeling", "AWS (EC2, ECS, S3, Lambda, ECR, Bedrock)", "GCP", "Docker", "Kubernetes", "GitHub Actions", "Jenkins"],
  },
];

export const education = {
  degree: "B.Tech in Computer Science",
  school: "Nirma University",
  period: "2019 – 2023",
};
