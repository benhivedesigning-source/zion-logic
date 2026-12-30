import fintechCoreImg from '../assets/images/portfolio_fintech_core_1798430820608.jpg';
import logisticsAppImg from '../assets/images/portfolio_logistics_app_1798430820903.jpg';
import cyberSecurityImg from '../assets/images/portfolio_cyber_security_1798434081906.jpg';
import brandIdentityImg from '../assets/images/portfolio_brand_identity_1798434081109.jpg';
import aiHealthcareImg from '../assets/images/portfolio_ai_healthcare_1798434082933.jpg';
import smartIotImg from '../assets/images/portfolio_smart_iot_1798434081602.jpg';
import jhoneBiImg from '../assets/images/team_jhone_bi_1798430820383.jpg';
import saniAwesomeImg from '../assets/images/team_sani_awesome_1798430820461.jpg';
import andrioWilliImg from '../assets/images/team_andrio_willi_1798430819636.jpg';
import afaJonsonImg from '../assets/images/team_afa_jonson_1798430821327.jpg';

export interface CompanyMenuItem {
  slug: string;
  name: string;
  path: string;
  description: string;
  icon: 'Building2' | 'Users' | 'Layers' | 'Handshake';
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  classification: string;
  headline: string;
  description: string;
  image: string;
  icon: 'Cloud' | 'ShieldCheck' | 'Bot' | 'Database' | 'Code2' | 'Users';
  stats: Array<{ value: string; label: string }>;
  capabilities: Array<{ title: string; description: string }>;
  architecture: Array<{ layer: string; detail: string }>;
  outcomes: string[];
  technologies: string[];
}

export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  shortDesc: string;
  category: string;
  headline: string;
  description: string;
  image: string;
  icon: 'Mic' | 'Database' | 'MessageSquareText' | 'Bot' | 'Presentation' | 'ShoppingBag';
  stats: Array<{ value: string; label: string }>;
  modules: Array<{ title: string; description: string }>;
  capabilities: string[];
  outcomes: string[];
  demoType: 'voice' | 'data' | 'analytics' | 'agent' | 'demonstrator' | 'revcognix';
}

export interface IndustryItem {
  slug: string;
  name: string;
  pageHeading: string;
  shortDesc: string;
  headline: string;
  description: string;
  image: string;
  icon: 'Building2' | 'HeartPulse' | 'Landmark' | 'ShoppingCart' | 'Factory' | 'Truck' | 'GraduationCap';
  stats: Array<{ value: string; label: string }>;
  challenges: Array<{ title: string; description: string }>;
  solutions: Array<{ title: string; description: string }>;
  useCases: string[];
  benefits: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: 'Engineering Articles' | 'Case Studies' | 'Architecture Guides';
  categorySlug: 'engineering-articles' | 'case-studies' | 'architecture-guides';
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: string;
  tags: string[];
  sections: Array<{ heading: string; body: string; bullets?: string[] }>;
}

export interface LeaderProfile {
  name: string;
  role: string;
  image: string;
  bio: string;
  focus: string[];
}

export interface PartnerDetail {
  name: string;
  tier: string;
  description: string;
  certifications: string[];
  capabilities: string[];
  architectureHighlight: string;
}

export const CLOUDR_CONTACT = {
  company: 'Zion Logic Global Systems',
  legalName: 'Zion Logic Global Systems Inc.',
  email: 'contact@zionlogic.com',
  phone: '+1 (888) 270-0320',
  copyright: 'Copyright © 2026 Zion Logic Global Systems Inc. All rights reserved.',
};

export const COMPANY_MENU: CompanyMenuItem[] = [
  {
    slug: 'about',
    name: 'About Zion Logic',
    path: '/company/about',
    description: 'Our story, mission, operating principles and engineering methodology.',
    icon: 'Building2',
  },
  {
    slug: 'leadership',
    name: 'Leadership',
    path: '/company/leadership',
    description: 'Experience and principles that turn enterprise complexity into direction.',
    icon: 'Users',
  },
  {
    slug: 'expertise',
    name: 'Our Expertise',
    path: '/company/expertise',
    description: 'Deep domain capabilities across cloud, AI, data, and reliability.',
    icon: 'Layers',
  },
  {
    slug: 'partners',
    name: 'Partners',
    path: '/company/partners',
    description: 'Ecosystem collaboration delivering verified technology architectures.',
    icon: 'Handshake',
  },
];

export const COMPANY_STATS = [
  { value: '25+', label: 'Years of Excellence', subtext: 'Digital engineering & delivery' },
  { value: '600+', label: 'Global Clients', subtext: 'Enterprise transformations delivered' },
  { value: '98%', label: 'Client Retention', subtext: 'Long-term strategic partnerships' },
  { value: '24/7', label: 'Managed Operations', subtext: 'Always-on cloud & SRE support' },
];

export const OPERATING_PILLARS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Audit existing infrastructure, data estates, compliance baselines, and business priorities to align every technical decision with measurable outcomes.',
  },
  {
    step: '02',
    title: 'Architect',
    description: 'Design resilient multi-cloud, agentic AI, and modern data blueprints engineered for security, performance, and long-term cost efficiency.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Execute iterative engineering sprints with automated CI/CD, infrastructure-as-code, rigorous testing, and transparent stakeholder milestones.',
  },
  {
    step: '04',
    title: 'Operate',
    description: 'Run 24/7 proactive SRE monitoring, incident triage, FinOps optimization, and continuous modernization after launch.',
  },
];

export const EXPERTISE_AREAS = [
  {
    id: '01',
    title: 'Cloud & Infrastructure',
    description: 'Multi-cloud architecture, automated landing zones, Kubernetes orchestration, and seamless enterprise migrations across AWS, Azure, and GCP.',
    tags: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform'],
  },
  {
    id: '02',
    title: 'Agentic AI & Machine Learning',
    description: 'Autonomous AI agents, RAG knowledge systems, voice automation pipelines, and production MLOps integrated securely into enterprise workflows.',
    tags: ['LLM Ops', 'Agentic Workflows', 'Voice AI', 'RAG'],
  },
  {
    id: '03',
    title: 'Custom Software & Mobile Apps',
    description: 'Full-stack web platforms, native and cross-platform mobile apps, API ecosystems, and legacy application modernization with modern UI/UX.',
    tags: ['React', 'TypeScript', 'Node.js', 'Microservices'],
  },
  {
    id: '04',
    title: 'Data Intelligence & Analytics',
    description: 'Unified lakehouse engineering, real-time streaming pipelines, conversational BI, and executive forecasting models powered by governed data.',
    tags: ['Snowflake', 'Databricks', 'dbt', 'Power BI'],
  },
  {
    id: '05',
    title: 'Database Solutions & DBA',
    description: 'Zero-downtime database migrations, performance tuning, high-availability clustering, and continuous 24/7 DBA operations at enterprise scale.',
    tags: ['PostgreSQL', 'Oracle', 'SQL Server', 'MongoDB'],
  },
  {
    id: '06',
    title: '24/7 Managed Operations & SRE',
    description: 'Follow-the-sun site reliability engineering, automated incident triage, threat detection, compliance auditing, and FinOps cost governance.',
    tags: ['SOC 2', 'ISO 27001', 'Observability', 'FinOps'],
  },
];

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    name: 'Executive Technology Leadership',
    role: 'Application & Platform Engineering',
    image: jhoneBiImg,
    bio: 'Over two decades guiding enterprise application modernization, cloud-native delivery, and large-scale engineering transformations across global markets.',
    focus: ['Cloud Architecture', 'Delivery Governance', 'Platform Scale'],
  },
  {
    name: 'AI & Digital Strategy Leadership',
    role: 'AI Innovation & Client Growth',
    image: saniAwesomeImg,
    bio: 'Specializes in operationalizing agentic AI, voice automation, and conversational intelligence programs that drive measurable enterprise adoption.',
    focus: ['Agentic AI', 'Voice Automation', 'Digital Strategy'],
  },
  {
    name: 'Architecture & Content Practice',
    role: 'Enterprise Solutions Architecture',
    image: andrioWilliImg,
    bio: 'Leads reference architecture documentation, multi-cloud governance frameworks, and engineering knowledge enablement for enterprise teams.',
    focus: ['Reference Architectures', 'Data Governance', 'Technical Enablement'],
  },
  {
    name: 'Operations & Business Leadership',
    role: 'Global Operations & Alliances',
    image: afaJonsonImg,
    bio: 'Oversees global delivery centers, 24/7 managed operations, strategic hyperscaler alliances, and client success across 600+ enterprise engagements.',
    focus: ['24/7 Operations', 'Partner Alliances', 'Client Retention'],
  },
];

export const STRATEGIC_PARTNERS: PartnerDetail[] = [
  {
    name: 'Amazon Web Services (AWS)',
    tier: 'Cloud Infrastructure & Migration Partner',
    description: 'Delivering Well-Architected multi-account landing zones, EKS container platforms, serverless microservices, and enterprise data center exits on AWS.',
    certifications: ['AWS Solutions Architect Professional', 'AWS Security Specialty', 'AWS Data Engineer'],
    capabilities: ['Control Tower Landing Zones', 'RDS & Aurora Modernization', 'Bedrock GenAI Integrations'],
    architectureHighlight: 'Zero-trust multi-VPC design with automated CloudFormation/Terraform provisioning and FinOps guardrails.',
  },
  {
    name: 'Microsoft Azure',
    tier: 'Enterprise Cloud & AI Solutions Partner',
    description: 'Modernizing mission-critical enterprise workloads, hybrid Active Directory estates, Azure OpenAI copilots, and unified Fabric analytics platforms.',
    certifications: ['Azure Solutions Architect Expert', 'Azure DevOps Engineer', 'Azure AI Engineer'],
    capabilities: ['AKS Enterprise Clusters', 'Azure OpenAI Workflows', 'SQL Managed Instance Migration'],
    architectureHighlight: 'Hub-and-spoke enterprise networking integrated with Defender for Cloud and Microsoft Entra governance.',
  },
  {
    name: 'Google Cloud Platform (GCP)',
    tier: 'Data, AI & Kubernetes Partner',
    description: 'Harnessing GKE Autopilot, BigQuery lakehouse analytics, Vertex AI model orchestration, and global fiber networking for low-latency platforms.',
    certifications: ['GCP Professional Cloud Architect', 'GCP Data Engineer', 'GCP ML Engineer'],
    capabilities: ['BigQuery Lakehouse', 'Vertex AI Agent Builder', 'Anthos Hybrid Multi-Cloud'],
    architectureHighlight: 'Real-time streaming analytics pipelines built on Pub/Sub, Dataflow, and BigQuery with strict IAM boundaries.',
  },
  {
    name: 'Snowflake Data Cloud',
    tier: 'Data Intelligence Alliance Partner',
    description: 'Enabling elastic enterprise data warehousing, governed data sharing, Snowpark ML pipelines, and conversational analytics across distributed teams.',
    certifications: ['SnowPro Core Certified', 'SnowPro Architect', 'SnowPro Data Engineer'],
    capabilities: ['Enterprise Lakehouse', 'Zero-Copy Data Sharing', 'Cortex AI Analytics'],
    architectureHighlight: 'Multi-cluster warehouse separation with automated role-based masking, lineage tracking, and query optimization.',
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: 'cloud-infrastructure',
    title: 'Cloud & Infrastructure',
    shortDesc: 'Modernize and optimize with secure, scalable multi-cloud architectures and 24/7 infrastructure management.',
    classification: 'Core Infrastructure Practice',
    headline: 'Secure, scalable multi-cloud foundations built for resilience.',
    description: 'Modernize legacy workloads and optimize multi-cloud operations with automated landing zones, Kubernetes orchestration, infrastructure-as-code, and 24/7 infrastructure management across AWS, Azure, and GCP.',
    image: smartIotImg,
    icon: 'Cloud',
    stats: [
      { value: '99.99%', label: 'Target Availability' },
      { value: '35%', label: 'Avg. Cloud Cost Savings' },
      { value: '24/7', label: 'Infrastructure Operations' },
    ],
    capabilities: [
      { title: 'Cloud Migration & Modernization', description: 'Phased rehost, replatform, and refactor strategies that move mission-critical workloads with minimal downtime.' },
      { title: 'Multi-Cloud Landing Zones', description: 'Automated security baselines, identity federation, and network segmentation codified via Terraform.' },
      { title: 'Kubernetes & Container Platforms', description: 'Production-hardened EKS, AKS, and GKE clusters with GitOps delivery and automated autoscaling.' },
      { title: 'FinOps & Cost Optimization', description: 'Continuous right-sizing, reserved capacity planning, and real-time spend governance dashboards.' },
    ],
    architecture: [
      { layer: 'Edge & Network', detail: 'Zero-trust ingress, global WAF, private peering, and multi-region failover routing.' },
      { layer: 'Compute & Orchestration', detail: 'Managed Kubernetes, serverless functions, and auto-scaling container workloads.' },
      { layer: 'Governance & Security', detail: 'Policy-as-code compliance, automated secrets rotation, and continuous posture scanning.' },
    ],
    outcomes: [
      'Accelerated workload migration with zero unplanned cutover outages',
      'Standardized infrastructure deployment across dev, staging, and production',
      'Transparent cost attribution mapped directly to business units and products',
    ],
    technologies: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Kubernetes', 'Terraform', 'GitOps'],
  },
  {
    slug: 'it-managed-services',
    title: 'IT Managed Services',
    shortDesc: '24/7 proactive management, incident triage, threat protection, and compliance support.',
    classification: 'Managed Operations & SRE',
    headline: 'Proactive 24/7 operations keeping enterprise systems healthy.',
    description: 'Ensure continuous reliability with follow-the-sun site reliability engineering, automated incident triage, endpoint and cloud threat protection, patching, and ongoing compliance readiness.',
    image: cyberSecurityImg,
    icon: 'ShieldCheck',
    stats: [
      { value: '24/7', label: 'Follow-the-Sun Support' },
      { value: '<15m', label: 'Critical Triage Target' },
      { value: '98%', label: 'Client Retention' },
    ],
    capabilities: [
      { title: '24/7 NOC & Incident Triage', description: 'Round-the-clock alerting, root-cause diagnostics, and automated runbook remediation.' },
      { title: 'Threat Protection & SOC Support', description: 'SIEM correlation, anomaly monitoring, vulnerability management, and rapid containment.' },
      { title: 'Patching & Lifecycle Governance', description: 'Scheduled OS, container, and dependency updates verified in pre-production rings.' },
      { title: 'Compliance & Audit Readiness', description: 'Continuous evidence collection aligned with SOC 2, ISO 27001, and HIPAA controls.' },
    ],
    architecture: [
      { layer: 'Observability Plane', detail: 'Unified logs, metrics, and distributed traces with SLO burn-rate alerts.' },
      { layer: 'Automation Engine', detail: 'Event-driven self-healing runbooks and automated ticket enrichment.' },
      { layer: 'Security Operations', detail: 'Zero-trust policy enforcement, endpoint telemetry, and audit logging.' },
    ],
    outcomes: [
      'Dramatically reduced alert fatigue and faster mean time to resolution',
      'Predictable monthly operational expenditure with SLA-backed coverage',
      'Continuous audit readiness across hybrid cloud and on-premise estates',
    ],
    technologies: ['Prometheus', 'Grafana', 'Datadog', 'ServiceNow', 'SIEM', 'SOC 2'],
  },
  {
    slug: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    shortDesc: 'Deploy autonomous AI agents, machine learning integration, and customer voice automation.',
    classification: 'Agentic AI & ML Practice',
    headline: 'Production AI systems engineered for enterprise reliability.',
    description: 'Move beyond pilots by deploying autonomous AI agents, domain-tuned retrieval pipelines, machine learning integrations, and natural customer voice automation with strict enterprise guardrails.',
    image: aiHealthcareImg,
    icon: 'Bot',
    stats: [
      { value: '4x', label: 'Faster Workflow Execution' },
      { value: '100%', label: 'Auditable AI Guardrails' },
      { value: '24/7', label: 'Autonomous Coverage' },
    ],
    capabilities: [
      { title: 'Autonomous AI Agents', description: 'Multi-step reasoning agents integrated with ERP, CRM, and ITSM APIs with human-in-the-loop approvals.' },
      { title: 'Customer Voice Automation', description: 'Low-latency conversational voice agents handling triage, scheduling, and order inquiries naturally.' },
      { title: 'Enterprise RAG & Knowledge Systems', description: 'Secure semantic indexing across internal documents, policies, and operational databases.' },
      { title: 'MLOps & Model Governance', description: 'Evaluation harnesses, drift monitoring, latency telemetry, and role-based access controls.' },
    ],
    architecture: [
      { layer: 'Ingestion & Indexing', detail: 'Document chunking, PII redaction, and vector/hybrid retrieval stores.' },
      { layer: 'Agent Orchestration', detail: 'Tool-calling routers, deterministic guardrails, and approval workflows.' },
      { layer: 'Evaluation & Observability', detail: 'Groundedness scoring, latency SLAs, and complete prompt/response audit trails.' },
    ],
    outcomes: [
      'Measurable reduction in repetitive manual triage and service desk backlogs',
      'Higher customer satisfaction via instant, accurate multi-channel responses',
      'Enterprise-safe deployment preserving data privacy and regulatory compliance',
    ],
    technologies: ['LLM Orchestration', 'RAG Pipelines', 'Voice AI', 'Python', 'Vector DB', 'MLOps'],
  },
  {
    slug: 'database-solutions',
    title: 'Database Solutions',
    shortDesc: 'Design, modernize, optimize and manage databases for mission-critical performance.',
    classification: 'Database Engineering & DBA',
    headline: 'High-availability databases built for zero-downtime scale.',
    description: 'Design, modernize, optimize, and manage relational and NoSQL database estates for mission-critical enterprise workloads, sub-millisecond performance, and resilient disaster recovery.',
    image: fintechCoreImg,
    icon: 'Database',
    stats: [
      { value: '99.99%', label: 'Data Availability' },
      { value: '0', label: 'Planned Data Loss' },
      { value: '60%', label: 'Query Latency Reduction' },
    ],
    capabilities: [
      { title: 'Database Migration & Replatforming', description: 'Seamless transitions from legacy commercial engines to cloud-native PostgreSQL, Aurora, and managed SQL.' },
      { title: 'Performance Tuning & Indexing', description: 'Execution plan audits, partition design, connection pooling, and caching strategies.' },
      { title: 'High Availability & DR', description: 'Multi-region replication, automated failover testing, and point-in-time recovery guarantees.' },
      { title: 'Managed DBA Services', description: 'Proactive capacity planning, schema governance, security hardening, and 24/7 operational support.' },
    ],
    architecture: [
      { layer: 'Primary Transactional Layer', detail: 'Clustered OLTP engines with automated failover and read replicas.' },
      { layer: 'Replication & Streaming', detail: 'CDC pipelines feeding analytics lakes and downstream event consumers.' },
      { layer: 'Backup & Security', detail: 'Encrypted snapshots, immutable vaults, and fine-grained RBAC auditing.' },
    ],
    outcomes: [
      'Lower licensing overhead through strategic open-source and cloud-native modernization',
      'Predictable peak-traffic responsiveness under heavy concurrent transactions',
      'Verified recovery point and recovery time objectives for business continuity',
    ],
    technologies: ['PostgreSQL', 'Oracle', 'SQL Server', 'Amazon Aurora', 'Snowflake', 'MongoDB'],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    shortDesc: 'Deliver custom web and mobile apps, UI/UX design and application modernization.',
    classification: 'Product Engineering Practice',
    headline: 'Custom enterprise software crafted for speed and clarity.',
    description: 'Design and deliver custom web and mobile applications, intuitive UI/UX design systems, robust API platforms, and phased legacy application modernization tailored to your domain.',
    image: logisticsAppImg,
    icon: 'Code2',
    stats: [
      { value: '25+', label: 'Years Engineering Heritage' },
      { value: '600+', label: 'Client Engagements' },
      { value: '2x', label: 'Faster Release Cadence' },
    ],
    capabilities: [
      { title: 'Custom Web & Mobile Apps', description: 'Responsive React web portals and cross-platform mobile applications engineered for performance.' },
      { title: 'UI/UX Design Systems', description: 'Accessible component libraries, interactive prototypes, and cohesive enterprise product experiences.' },
      { title: 'API & Microservices Engineering', description: 'Scalable domain-driven backend services, GraphQL/REST contracts, and event-driven messaging.' },
      { title: 'Application Modernization', description: 'Incremental monolith decomposition that unlocks faster iteration without disrupting operations.' },
    ],
    architecture: [
      { layer: 'Experience Layer', detail: 'Component-driven web and mobile frontends optimized for responsiveness and accessibility.' },
      { layer: 'Service & API Layer', detail: 'Stateless microservices with automated contract testing and API gateway governance.' },
      { layer: 'Delivery Pipeline', detail: 'CI/CD quality gates, static analysis, automated E2E suites, and canary rollouts.' },
    ],
    outcomes: [
      'Higher user adoption through modern, consistent cross-device interfaces',
      'Maintainable modular codebases with automated regression coverage',
      'Faster time to market for new enterprise capabilities and digital products',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'React Native', 'Docker'],
  },
  {
    slug: 'staff-augmentation',
    title: 'Staff Augmentation',
    shortDesc: 'Scale engineering workforce with rigorously vetted technical professionals.',
    classification: 'Global Talent & Delivery',
    headline: 'Vetted engineering talent embedded seamlessly into your teams.',
    description: 'Scale your engineering capacity on demand with rigorously vetted cloud architects, AI engineers, full-stack developers, DBAs, and SRE specialists aligned to your timezone and delivery standards.',
    image: brandIdentityImg,
    icon: 'Users',
    stats: [
      { value: '2 wks', label: 'Typical Onboarding' },
      { value: '98%', label: 'Client Retention' },
      { value: '600+', label: 'Global Clients Served' },
    ],
    capabilities: [
      { title: 'Cloud & DevOps Specialists', description: 'Certified AWS, Azure, GCP, and Kubernetes engineers ready to accelerate infrastructure programs.' },
      { title: 'AI, Data & ML Engineers', description: 'Hands-on practitioners experienced in RAG, agent orchestration, Snowflake, and streaming pipelines.' },
      { title: 'Full-Stack & Mobile Developers', description: 'Senior React, TypeScript, backend, and mobile engineers aligned with agile sprint rituals.' },
      { title: 'Dedicated Pods & Squads', description: 'Cross-functional engineering pods combining architecture, QA, UI/UX, and delivery leadership.' },
    ],
    architecture: [
      { layer: 'Technical Vetting', detail: 'Live architectural assessments, coding benchmarks, and domain communication reviews.' },
      { layer: 'Seamless Onboarding', detail: 'Immediate integration with your Jira, Git, CI/CD, and security access policies.' },
      { layer: 'Ongoing Governance', detail: 'Dedicated delivery partner tracking velocity, quality metrics, and continuity.' },
    ],
    outcomes: [
      'Eliminate months-long recruiting delays for specialized cloud and AI roles',
      'Flexible ramp-up and ramp-down aligned with evolving roadmap budgets',
      'Consistent engineering quality backed by Zion Logic technical mentorship',
    ],
    technologies: ['Cloud Architects', 'SREs', 'AI Engineers', 'Full-Stack', 'DBAs', 'QA Automation'],
  },
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    slug: 'smart-agent-voice-ai',
    name: 'Smart Agent & Voice AI',
    shortName: 'Smart Agent & Voice AI',
    shortDesc: 'Autonomous voice and chat agents handling real-time customer interactions with natural precision.',
    category: 'AI & Agents',
    headline: 'Human-grade voice and chat automation for 24/7 customer operations.',
    description: 'Automate inbound support, appointment scheduling, order updates, and complex triage with low-latency voice and conversational agents that integrate directly into your CRM, telephony, and backend systems.',
    image: aiHealthcareImg,
    icon: 'Mic',
    stats: [
      { value: '<600ms', label: 'Voice Response Latency' },
      { value: '72%', label: 'First-Call Resolution' },
      { value: '24/7', label: 'Omnichannel Coverage' },
    ],
    modules: [
      { title: 'Real-Time Voice Engine', description: 'Bi-directional streaming speech recognition, interruption handling, and natural tone synthesis.' },
      { title: 'CRM & Ticketing Sync', description: 'Automated call summaries, intent tagging, and live action execution in enterprise systems.' },
      { title: 'Smart Escalation Router', description: 'Instant warm transfers to human specialists with full conversation context attached.' },
    ],
    capabilities: [
      'Natural multi-turn voice and chat comprehension',
      'Authenticated backend lookups for order, billing, and scheduling tasks',
      'Built-in compliance guardrails, redaction, and call transcription logs',
      'Real-time supervisor monitoring and sentiment tracking',
    ],
    outcomes: [
      'Faster customer resolution with zero hold queues during peak spikes',
      'Consistent service quality across languages, channels, and time zones',
      'Full visibility into contact drivers and automated resolution rates',
    ],
    demoType: 'voice',
  },
  {
    slug: 'data-intelligence',
    name: 'Data Intelligence',
    shortName: 'Data Intelligence',
    shortDesc: 'Unified data pipelines, governed lakehouses, and real-time enterprise visibility.',
    category: 'Data',
    headline: 'Turn fragmented enterprise data into trusted, decision-ready intelligence.',
    description: 'Consolidate operational databases, SaaS applications, and streaming telemetry into a governed cloud lakehouse with automated quality checks, lineage tracking, and real-time executive KPIs.',
    image: fintechCoreImg,
    icon: 'Database',
    stats: [
      { value: '10M+', label: 'Events Processed / Hr' },
      { value: '99.6%', label: 'Pipeline Data Quality' },
      { value: '5x', label: 'Faster Reporting Cycles' },
    ],
    modules: [
      { title: 'Unified Ingestion Hub', description: 'Connectors for relational DBs, ERP, CRM, cloud storage, and real-time streaming topics.' },
      { title: 'Data Quality & Lineage', description: 'Automated schema validation, freshness alerts, and end-to-end column lineage views.' },
      { title: 'Executive KPI Layer', description: 'Reusable semantic metrics delivered seamlessly to BI dashboards and AI assistants.' },
    ],
    capabilities: [
      'Automated batch and CDC streaming orchestration',
      'Role-based access controls and PII masking policies',
      'Anomaly detection across revenue, ops, and supply metrics',
      'Cloud-native storage optimization across Snowflake and BigQuery',
    ],
    outcomes: [
      'Single source of truth eliminating conflicting spreadsheet reports',
      'Trusted real-time visibility across finance, ops, and leadership',
      'Foundation for accurate downstream machine learning and AI agents',
    ],
    demoType: 'data',
  },
  {
    slug: 'conversational-analytics',
    name: 'Conversational Analytics',
    shortName: 'Conversational Analytics',
    shortDesc: 'Ask business questions in plain language and receive governed insights instantly.',
    category: 'Data',
    headline: 'Instant answers from enterprise data—just ask in plain English.',
    description: 'Empower business leaders and analysts to query governed cloud data warehouses using natural language, automatically generating verified SQL, interactive charts, and concise executive summaries.',
    image: cyberSecurityImg,
    icon: 'MessageSquareText',
    stats: [
      { value: '3s', label: 'Avg. Query-to-Insight' },
      { value: '100%', label: 'Semantic Layer Grounded' },
      { value: '80%', label: 'Fewer Ad-Hoc BI Tickets' },
    ],
    modules: [
      { title: 'Natural Language to SQL', description: 'Context-aware translation tied strictly to approved business metrics and definitions.' },
      { title: 'Explainable Query Audit', description: 'Inspectable SQL logic, data sources, and confidence markers on every response.' },
      { title: 'Automated Visual Reports', description: 'Instant chart recommendations ready to pin to executive dashboards or export.' },
    ],
    capabilities: [
      'Multi-turn follow-up questions preserving analytical context',
      'Row-level security respecting every user’s enterprise permissions',
      'Scheduled narrative briefings delivered to Slack or email',
      'Direct integration with Snowflake, BigQuery, and PostgreSQL',
    ],
    outcomes: [
      'Self-service analytics for non-technical managers and executives',
      'Consistent metric calculations across every department',
      'Frees data engineering teams to focus on strategic initiatives',
    ],
    demoType: 'analytics',
  },
  {
    slug: 'enterprise-ai-agent',
    name: 'Enterprise AI Agent',
    shortName: 'Enterprise AI Agent',
    shortDesc: 'Autonomous multi-step AI workflows orchestrated securely across enterprise tools.',
    category: 'AI & Agents',
    headline: 'Autonomous workflow execution with enterprise control and visibility.',
    description: 'Deploy coordinated AI agents that inspect incoming requests, gather context across internal systems, execute approved business actions, and maintain full audit logs with human-in-the-loop oversight.',
    image: smartIotImg,
    icon: 'Bot',
    stats: [
      { value: '68%', label: 'Manual Steps Automated' },
      { value: '100%', label: 'Action Audit Coverage' },
      { value: '45+', label: 'Enterprise Connectors' },
    ],
    modules: [
      { title: 'Workflow Orchestrator', description: 'Deterministic state graphs blending LLM reasoning with strict business rules.' },
      { title: 'Human-in-the-Loop Approvals', description: 'Configurable pause points for high-impact financial, legal, or IT changes.' },
      { title: 'Connector Marketplace', description: 'Pre-built integrations for ServiceNow, Jira, Salesforce, SAP, Slack, and REST APIs.' },
    ],
    capabilities: [
      'Multi-agent task delegation and structured tool calling',
      'Policy-bounded execution with automatic rollback handling',
      'Live trace inspection showing every prompt, tool call, and output',
      'Private VPC or hybrid deployment supporting strict data residency',
    ],
    outcomes: [
      'End-to-end resolution across IT ops, procurement, and finance workflows',
      'Zero shadow-AI risk thanks to centralized permissions and audit trails',
      'Faster cross-team cycle times without adding manual coordination',
    ],
    demoType: 'agent',
  },
  {
    slug: 'ai-product-demonstrator',
    name: 'AI Product Demonstrator',
    shortName: 'AI Product Demonstrator',
    shortDesc: 'Interactive guided product walkthroughs tailored dynamically to each buyer use case.',
    category: 'Products',
    headline: 'Interactive AI-guided product experiences built for enterprise sales.',
    description: 'Deliver personalized, always-available interactive product demonstrations that adapt feature flows, industry narratives, and technical Q&A dynamically to every prospect’s goals.',
    image: brandIdentityImg,
    icon: 'Presentation',
    stats: [
      { value: '2.6x', label: 'Demo Engagement Rate' },
      { value: '24/7', label: 'Self-Guided Access' },
      { value: '40%', label: 'Shorter Discovery Cycle' },
    ],
    modules: [
      { title: 'Use-Case Selector Engine', description: 'Tailors walkthrough steps automatically by industry, persona, and priority.' },
      { title: 'Contextual Q&A Companion', description: 'Answers technical integration and security questions grounded in approved product docs.' },
      { title: 'Buyer Intent Signals', description: 'Captures feature engagement analytics synced directly into your CRM pipeline.' },
    ],
    capabilities: [
      'Interactive scenario galleries across cloud, AI, and industry products',
      'Instant switching between executive overview and technical deep-dive views',
      'Shareable self-paced walkthrough links for buying committees',
      'Real-time telemetry highlighting top-explored capabilities',
    ],
    outcomes: [
      'Consistent, high-craft technical storytelling across global sales teams',
      'Faster stakeholder alignment prior to live architecture workshops',
      'Richer discovery calls informed by exact buyer feature interests',
    ],
    demoType: 'demonstrator',
  },
  {
    slug: 'revcognix-retail-intelligence',
    name: 'Revcognix Retail Intelligence',
    shortName: 'Revcognix',
    shortDesc: 'AI-powered retail intelligence for inventory visibility, shelf analytics, and margin growth.',
    category: 'Products',
    headline: 'Real-time store, shelf, and inventory intelligence at retail scale.',
    description: 'Unify store-level POS telemetry, computer-vision shelf analytics, demand forecasting, and replenishment alerts into one retail command platform that protects availability and margin.',
    image: logisticsAppImg,
    icon: 'ShoppingBag',
    stats: [
      { value: '22%', label: 'Fewer Stock-Outs' },
      { value: '97.4%', label: 'Shelf Availability' },
      { value: '14%', label: 'Inventory Margin Lift' },
    ],
    modules: [
      { title: 'Shelf Analytics & Compliance', description: 'Detect out-of-stock SKUs, planogram drift, and promotional display gaps automatically.' },
      { title: 'Inventory Visibility Hub', description: 'Unified real-time stock tracking spanning warehouses, transit, and store aisles.' },
      { title: 'Demand & Margin Forecasting', description: 'Dynamic reorder recommendations factoring seasonality, promotions, and local demand.' },
    ],
    capabilities: [
      'Automated stock-out alerts routed to store associates in real time',
      'SKU velocity and promotional lift benchmarking across regions',
      'Shrinkage anomaly detection and markdown optimization',
      'API-first integration with ERP, POS, and warehouse systems',
    ],
    outcomes: [
      'Higher on-shelf availability driving immediate revenue capture',
      'Reduced working capital locked in slow-moving overstock',
      'Actionable store operations insights delivered cleanly to every manager',
    ],
    demoType: 'revcognix',
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    slug: 'enterprise',
    name: 'Enterprise',
    pageHeading: 'Enterprise Transformation',
    shortDesc: 'Modernizing global core systems, multi-cloud governance, and enterprise AI readiness.',
    headline: 'Connecting cloud, data, and AI across complex global enterprises.',
    description: 'We help large multi-region organizations consolidate legacy silos, establish resilient cloud operating models, and deploy governed AI capabilities that accelerate productivity across every business unit.',
    image: fintechCoreImg,
    icon: 'Building2',
    stats: [
      { value: '600+', label: 'Enterprise Clients' },
      { value: '98%', label: 'Retention Rate' },
      { value: '24/7', label: 'Global Operations' },
    ],
    challenges: [
      { title: 'Fragmented Legacy Estates', description: 'Disconnected ERP, custom app, and database silos slowing strategic initiatives.' },
      { title: 'Cloud Cost & Governance Sprawl', description: 'Inconsistent security postures and rising unmonitored cloud spend across regions.' },
    ],
    solutions: [
      { title: 'Unified Cloud Landing Zones', description: 'Standardized multi-cloud guardrails with automated compliance and FinOps controls.' },
      { title: 'Enterprise AI Enablement', description: 'Private RAG assistants and workflow agents safely connected to internal systems.' },
    ],
    useCases: ['Global Cloud Migration', 'Enterprise Data Lakehouse', 'Cross-Department AI Copilots', '24/7 SRE Operations'],
    benefits: ['Unified governance across business units', 'Predictable cloud expenditure', 'Faster enterprise software delivery'],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    pageHeading: 'Healthcare & Life Sciences',
    shortDesc: 'Secure clinical platforms, interoperability pipelines, and HIPAA-aligned AI workflows.',
    headline: 'Intelligent, compliant digital health systems built for patient outcomes.',
    description: 'Modernize clinical data exchange, streamline patient engagement with conversational voice AI, and run resilient HIPAA-ready cloud infrastructure engineered for continuous care delivery.',
    image: aiHealthcareImg,
    icon: 'HeartPulse',
    stats: [
      { value: '99.99%', label: 'Platform Uptime' },
      { value: 'HIPAA', label: 'Compliance Ready' },
      { value: '42%', label: 'Faster Triage Flow' },
    ],
    challenges: [
      { title: 'Data Interoperability Gaps', description: 'Clinical, billing, and imaging records locked inside isolated legacy systems.' },
      { title: 'Administrative Care Burden', description: 'High manual intake, scheduling, and documentation overhead for staff.' },
    ],
    solutions: [
      { title: 'Clinical Data Platforms', description: 'Encrypted FHIR-ready data pipelines unifying operational and care analytics.' },
      { title: 'Patient Voice & Intake AI', description: 'Automated scheduling, reminders, and intelligent routing with strict privacy controls.' },
    ],
    useCases: ['Patient Scheduling Voice AI', 'HIPAA Cloud Landing Zones', 'Clinical Analytics Dashboards', 'Document Summarization'],
    benefits: ['Reduced staff administrative workload', 'Faster, reliable access to patient insights', 'Continuous security and audit compliance'],
  },
  {
    slug: 'financial-services',
    name: 'Financial Services',
    pageHeading: 'Financial Services & FinTech',
    shortDesc: 'Resilient core banking clouds, real-time risk analytics, and zero-trust security.',
    headline: 'Mission-critical financial engineering at enterprise speed and compliance.',
    description: 'Build high-availability payment platforms, modernize regulated database workloads, and embed real-time fraud and risk intelligence backed by zero-trust cloud security and 24/7 monitoring.',
    image: cyberSecurityImg,
    icon: 'Landmark',
    stats: [
      { value: '<50ms', label: 'Transaction Latency' },
      { value: '99.99%', label: 'System Availability' },
      { value: 'Zero', label: 'Unplanned Data Loss' },
    ],
    challenges: [
      { title: 'Strict Regulatory Scrutiny', description: 'Continuous audit obligations across data residency, encryption, and access logs.' },
      { title: 'Legacy Core Bottlenecks', description: 'Monolithic databases limiting real-time analytics and digital product launches.' },
    ],
    solutions: [
      { title: 'Zero-Trust Cloud Architecture', description: 'Segmented regulated environments with automated policy-as-code enforcement.' },
      { title: 'Real-Time Risk & Data Intelligence', description: 'Streaming transaction pipelines powering anomaly detection and executive reporting.' },
    ],
    useCases: ['Core Database Modernization', 'Real-Time Fraud Monitoring', 'Conversational Finance BI', 'Automated Compliance Evidence'],
    benefits: ['Faster digital product innovation', 'Verified resilience and audit readiness', 'Lower infrastructure licensing overhead'],
  },
  {
    slug: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    pageHeading: 'Retail & E-commerce Hub',
    shortDesc: 'Omnichannel commerce, Revcognix shelf intelligence, and real-time inventory visibility.',
    headline: 'Unified retail intelligence from supply chain to checkout.',
    description: 'Power seamless omnichannel experiences, eliminate costly stock-outs with Revcognix Retail Intelligence, and forecast customer demand dynamically across physical stores and digital storefronts.',
    image: brandIdentityImg,
    icon: 'ShoppingCart',
    stats: [
      { value: '22%', label: 'Stock-Out Reduction' },
      { value: '97.4%', label: 'On-Shelf Availability' },
      { value: '3.1x', label: 'Peak Traffic Scaling' },
    ],
    challenges: [
      { title: 'Inventory Blind Spots', description: 'Delayed sync between warehouse, transit, store shelves, and online channels.' },
      { title: 'Peak Seasonal Volatility', description: 'Traffic surges straining checkout APIs and fulfillment orchestration.' },
    ],
    solutions: [
      { title: 'Revcognix Retail Intelligence', description: 'Real-time shelf analytics, automated replenishment alerts, and SKU margin tracking.' },
      { title: 'Elastic Commerce Cloud', description: 'Auto-scaling storefront architectures backed by 24/7 peak-season SRE readiness.' },
    ],
    useCases: ['Shelf Availability Monitoring', 'Demand Forecasting', 'AI Shopping & Support Agents', 'Omnichannel Data Hub'],
    benefits: ['Higher revenue capture from fewer stock-outs', 'Streamlined store replenishment workflows', 'Dependable performance during peak retail events'],
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    pageHeading: 'Smart Factory & Manufacturing',
    shortDesc: 'Industrial IoT telemetry, predictive maintenance, and connected factory operations.',
    headline: 'Connected factory intelligence engineered for uptime and throughput.',
    description: 'Transform shop-floor operations by unifying OT/IT telemetry, predicting equipment anomalies before downtime strikes, and optimizing supply chain visibility across global manufacturing facilities.',
    image: smartIotImg,
    icon: 'Factory',
    stats: [
      { value: '31%', label: 'Less Unplanned Downtime' },
      { value: '1.4M+', label: 'Connected Telemetry Nodes' },
      { value: '24/7', label: 'Plant Ops Visibility' },
    ],
    challenges: [
      { title: 'Disconnected Plant Silos', description: 'Legacy machine telemetry isolated from enterprise ERP and quality analytics.' },
      { title: 'Reactive Maintenance Cycles', description: 'Unplanned equipment failures disrupting production schedules and SLAs.' },
    ],
    solutions: [
      { title: 'Industrial IoT Data Fabric', description: 'High-throughput ingestion linking edge sensors with governed cloud analytics.' },
      { title: 'Predictive Maintenance AI', description: 'Early anomaly alerts surfacing vibration, thermal, and output drift automatically.' },
    ],
    useCases: ['Real-Time OEE Dashboards', 'Edge-to-Cloud Telemetry', 'Quality Vision Automation', 'Supplier Risk Analytics'],
    benefits: ['Increased equipment availability across lines', 'Unified visibility across multi-plant operations', 'Faster root-cause resolution for quality issues'],
  },
  {
    slug: 'transportation-logistics',
    name: 'Transportation & Logistics',
    pageHeading: 'Transportation & Logistics',
    shortDesc: 'Predictive fleet routing, real-time tracking, and resilient supply chain platforms.',
    headline: 'Real-time visibility and intelligent routing across global networks.',
    description: 'Optimize fleet utilization, anticipate shipment disruptions, and deliver live tracking experiences backed by scalable cloud APIs, geospatial telemetry, and automated customer notifications.',
    image: logisticsAppImg,
    icon: 'Truck',
    stats: [
      { value: '18%', label: 'Route Cost Reduction' },
      { value: '99.2%', label: 'Tracking Event Accuracy' },
      { value: '24/7', label: 'Carrier Dispatch Support' },
    ],
    challenges: [
      { title: 'Opaque Multi-Carrier Visibility', description: 'Delayed shipment status updates across regional hubs and third-party carriers.' },
      { title: 'High Exception Volume', description: 'Manual dispatch intervention needed for weather, customs, and hub delays.' },
    ],
    solutions: [
      { title: 'Predictive Routing & Tracking', description: 'Unified mobile and cloud dispatch interfaces powered by real-time ETA signals.' },
      { title: 'Automated Exception Agents', description: 'Proactive carrier checks and instant customer status updates via Voice & Chat AI.' },
    ],
    useCases: ['Fleet Dispatch Mobile Apps', 'Live Hub Telemetry', 'Automated ETA Notifications', 'Warehouse Throughput BI'],
    benefits: ['Lower fuel and empty-mile expenditure', 'Higher on-time delivery reliability', 'Proactive customer communication during delays'],
  },
  {
    slug: 'public-sector-education',
    name: 'Public Sector & Education',
    pageHeading: 'Public Sector & Education',
    shortDesc: 'Accessible digital services, compliant cloud infrastructure, and institutional analytics.',
    headline: 'Modern, secure digital foundations serving communities and campuses.',
    description: 'Support government agencies and educational institutions with accessible web portals, compliant cloud hosting, modernized legacy records, and intelligent student or citizen service automation.',
    image: fintechCoreImg,
    icon: 'GraduationCap',
    stats: [
      { value: '99.95%', label: 'Service Availability' },
      { value: 'WCAG', label: 'Accessibility Aligned' },
      { value: '24/7', label: 'Managed Operations' },
    ],
    challenges: [
      { title: 'Aging Service Portals', description: 'Outdated forms and systems creating friction for citizens, faculty, and students.' },
      { title: 'Budget & Compliance Constraints', description: 'Need to modernize securely within predictable public funding frameworks.' },
    ],
    solutions: [
      { title: 'Compliant Cloud Modernization', description: 'Cost-optimized cloud migrations with strict privacy and accessibility baselines.' },
      { title: 'Self-Service Digital Portals', description: 'Intuitive multi-language web portals backed by conversational inquiry assistants.' },
    ],
    useCases: ['Citizen & Student Portals', 'Legacy Record Migration', 'Campus Data Intelligence', '24/7 Service Desk AI'],
    benefits: ['Improved access to vital community services', 'Predictable operational costs with full governance', 'Enhanced institutional reporting and transparency'],
  },
];

export const BLOG_CATEGORIES = [
  { name: 'Engineering Articles', slug: 'engineering-articles', description: 'Deep technical perspectives on cloud, AI systems, APIs, and modern software craft.' },
  { name: 'Case Studies', slug: 'case-studies', description: 'Real-world enterprise transformation outcomes across industries.' },
  { name: 'Architecture Guides', slug: 'architecture-guides', description: 'Proven multi-cloud, data lakehouse, and agentic AI reference blueprints.' },
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'building-governed-agentic-ai-workflows',
    title: 'Building Governed Agentic AI Workflows for Enterprise Operations',
    category: 'Engineering Articles',
    categorySlug: 'engineering-articles',
    date: 'February 2026',
    readTime: '6 min read',
    excerpt: 'How to move from fragile LLM prototypes to reliable, auditable multi-agent workflows with deterministic guardrails and human-in-the-loop approvals.',
    image: aiHealthcareImg,
    author: 'Zion Logic AI Engineering Team',
    tags: ['Agentic AI', 'MLOps', 'Enterprise'],
    sections: [
      {
        heading: 'Why Governance Comes First',
        body: 'Enterprise AI pilots stall when autonomous actions lack clear permission boundaries, deterministic validation, and auditability. Production workflows pair flexible reasoning with explicit policy gates.',
      },
      {
        heading: 'Key Architectural Controls',
        body: 'Across production deployments at Zion Logic Global Systems, three controls consistently unlock executive confidence:',
        bullets: [
          'Role-scoped tool connectors enforcing least-privilege API access',
          'Human-in-the-loop approval checkpoints before state-changing actions',
          'Full trace logging covering inputs, tool calls, latency, and groundedness scores',
        ],
      },
    ],
  },
  {
    slug: 'zero-downtime-database-modernization-patterns',
    title: 'Zero-Downtime Database Modernization Patterns at Scale',
    category: 'Engineering Articles',
    categorySlug: 'engineering-articles',
    date: 'January 2026',
    readTime: '7 min read',
    excerpt: 'A practical breakdown of change-data-capture replication, dual-write verification, and phased cutovers for mission-critical enterprise databases.',
    image: fintechCoreImg,
    author: 'Zion Logic Database Practice',
    tags: ['Databases', 'PostgreSQL', 'Migration'],
    sections: [
      {
        heading: 'Eliminating Big-Bang Cutover Risk',
        body: 'High-volume transactional databases cannot tolerate multi-hour maintenance windows. Using continuous CDC replication allows teams to validate production traffic patterns before shifting writes.',
      },
      {
        heading: 'Verification Checklist',
        body: 'Every cutover phase is gated by automated parity checks across row counts, checksums, query latency budgets, and instant rollback triggers.',
      },
    ],
  },
  {
    slug: 'retail-shelf-intelligence-case-study',
    title: 'Reducing Stock-Outs by 22% with Revcognix Retail Intelligence',
    category: 'Case Studies',
    categorySlug: 'case-studies',
    date: 'February 2026',
    readTime: '5 min read',
    excerpt: 'How a multi-region retail enterprise unified inventory telemetry and automated shelf alerts to lift on-shelf availability to 97.4%.',
    image: logisticsAppImg,
    author: 'Zion Logic Retail Practice',
    tags: ['Revcognix', 'Retail', 'Analytics'],
    sections: [
      {
        heading: 'The Operational Challenge',
        body: 'Store teams were discovering empty high-velocity shelves hours after missed sales occurred because warehouse feeds only synced overnight.',
      },
      {
        heading: 'Measured Outcomes',
        body: 'Deploying Revcognix unified POS telemetry with real-time replenishment workflows across stores:',
        bullets: [
          '22% reduction in recurring stock-outs on top-selling SKUs',
          '97.4% sustained on-shelf availability during peak promotional cycles',
          '14% lift in regional inventory margin through smarter reorder timing',
        ],
      },
    ],
  },
  {
    slug: 'multi-cloud-resilience-financial-services',
    title: 'Achieving 99.99% Availability for a Regulated Financial Platform',
    category: 'Case Studies',
    categorySlug: 'case-studies',
    date: 'December 2025',
    readTime: '6 min read',
    excerpt: 'Modernizing core infrastructure with automated landing zones, zero-trust networking, and 24/7 SRE coverage across hybrid cloud regions.',
    image: cyberSecurityImg,
    author: 'Zion Logic Cloud & SRE Team',
    tags: ['FinTech', 'Cloud', 'SRE'],
    sections: [
      {
        heading: 'Balancing Speed and Compliance',
        body: 'The platform team needed faster feature releases while strengthening audit evidence across encryption, network segmentation, and access governance.',
      },
      {
        heading: 'Resulting Architecture',
        body: 'Automated Terraform landing zones and continuous policy scanning cut environment provisioning time from weeks to hours while delivering 99.99% uptime.',
      },
    ],
  },
  {
    slug: 'multi-cloud-landing-zone-reference-guide',
    title: 'Multi-Cloud Landing Zone Reference Architecture Guide',
    category: 'Architecture Guides',
    categorySlug: 'architecture-guides',
    date: 'January 2026',
    readTime: '9 min read',
    excerpt: 'Blueprint covering identity federation, hub-and-spoke networking, policy-as-code guardrails, and FinOps tagging across AWS, Azure, and GCP.',
    image: smartIotImg,
    author: 'Zion Logic Solutions Architecture',
    tags: ['AWS', 'Azure', 'GCP'],
    sections: [
      {
        heading: 'Core Design Principles',
        body: 'A durable landing zone isolates blast radius by environment and business unit, automates security baselines from day one, and surfaces cost ownership transparently.',
      },
      {
        heading: 'Recommended Layering',
        body: 'Standardize five reusable layers before migrating application workloads:',
        bullets: [
          'Centralized identity & SSO federation with short-lived credentials',
          'Hub-and-spoke network topology with private endpoints only',
          'Automated logging archive and immutable security telemetry',
          'Policy-as-code guardrails blocking misconfigurations in CI/CD',
          'Mandatory FinOps tags driving real-time unit economics',
        ],
      },
    ],
  },
  {
    slug: 'snowflake-conversational-analytics-blueprint',
    title: 'Reference Guide: Governed Conversational Analytics on Snowflake',
    category: 'Architecture Guides',
    categorySlug: 'architecture-guides',
    date: 'November 2025',
    readTime: '8 min read',
    excerpt: 'Design a semantic metrics layer that enables plain-English executive analytics without sacrificing SQL accuracy or row-level security.',
    image: brandIdentityImg,
    author: 'Zion Logic Data Practice',
    tags: ['Snowflake', 'Data Intelligence', 'BI'],
    sections: [
      {
        heading: 'Grounding Natural Language Queries',
        body: 'Unconstrained text-to-SQL breaks when business definitions vary across tables. Anchoring every query to a governed semantic layer ensures repeatable, auditable metrics.',
      },
      {
        heading: 'Security & Performance Controls',
        body: 'Enforce warehouse-level concurrency limits, inherited role-based masking, and query explainability panels so analysts can verify every chart instantly.',
      },
    ],
  },
];

export const FAQS_DATA = [
  {
    question: 'What cloud platforms does Zion Logic Global Systems support?',
    answer: 'Zion Logic Global Systems designs, migrates, and manages enterprise workloads across Amazon Web Services (AWS), Microsoft Azure, Google Cloud Platform (GCP), and Snowflake Data Cloud, including hybrid and multi-cloud architectures.',
  },
  {
    question: 'How does Zion Logic integrate AI agents safely into enterprise workflows?',
    answer: 'Our Agentic AI systems pair retrieval-augmented grounding with role-scoped API connectors, human-in-the-loop approval checkpoints, data redaction, and full observability trace logs to meet strict enterprise governance standards.',
  },
  {
    question: 'Do you provide 24/7 managed operations after project launch?',
    answer: 'Yes. Through our 24/7 Managed Operations and SRE practice, Zion Logic provides proactive monitoring, sub-15-minute critical incident triage, automated patching, threat protection, FinOps governance, and ongoing compliance readiness.',
  },
  {
    question: 'Can we embed Zion Logic engineers directly into our internal teams?',
    answer: 'Absolutely. Our Staff Augmentation practice supplies rigorously vetted cloud architects, AI engineers, full-stack developers, DBAs, and SREs who onboard directly into your agile rituals, tools, and security workflows.',
  },
];

export const SEARCHABLE_INDEX = [
  ...COMPANY_MENU.map((item) => ({
    title: item.name,
    category: 'Company',
    description: item.description,
    path: item.path,
  })),
  ...SERVICES_DATA.map((item) => ({
    title: item.title,
    category: 'Services',
    description: item.shortDesc,
    path: `/services/${item.slug}`,
  })),
  ...PRODUCTS_DATA.map((item) => ({
    title: item.name,
    category: 'Products',
    description: item.shortDesc,
    path: `/products/${item.slug}`,
  })),
  ...INDUSTRIES_DATA.map((item) => ({
    title: item.name,
    category: 'Industries',
    description: item.shortDesc,
    path: `/industries/${item.slug}`,
  })),
  {
    title: 'HopCred — Make Every Credit Count',
    category: 'Projects',
    description: 'College Transfer Credit Intelligence platform for structured academic records, potential course matching, and human-led advisor review.',
    path: '/#hopcred-project',
  },
];
