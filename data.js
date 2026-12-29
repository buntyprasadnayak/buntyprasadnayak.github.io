// ============================================================
//  All portfolio content lives here. Edit this file to update
//  the site — index.html + script.js render everything from it.
//  Text fields may contain simple HTML like <b>bold</b>.
// ============================================================
const PORTFOLIO = {
  name: "Bunty Prasad Nayak",
  shortName: "Bunty",
  title: "AI Engineer · Core R&D",
  company: "Bharat Electronics Limited",
  location: "Bengaluru, India",
  headline: "I build AI that works <em>where the cloud can't.</em>",
  roles: ["Agentic AI systems", "RAG & GraphRAG pipelines", "offline LLM assistants", "on-prem GenAI platforms"],
  intro:
    "AI Engineer in core R&D at Bharat Electronics. I design agents, retrieval systems and LLM tools that run on private servers — no internet, no cloud, still useful from day one.",
  nowBuilding: "Offline desktop AI assistant",
  photo: "images/profile.jpg",
  resume: "images/Bunty_Resume.pdf",
  email: "buntyprasadnayak60@gmail.com",
  phone: "+91 9546621629",
  socials: [
    { icon: "fab fa-github", label: "GitHub", url: "https://github.com/buntyprasadnayak" },
    { icon: "fab fa-linkedin-in", label: "LinkedIn", url: "https://www.linkedin.com/in/buntyprasadnayak/" },
    { icon: "fas fa-envelope", label: "Email", url: "mailto:buntyprasadnayak60@gmail.com" },
  ],

  about: [
    "I'm an AI engineer who likes taking an idea all the way to a tool people actually use. At BEL, my <b>Database Assistant</b> went from a prototype to a live internal tool that lets teams query network databases in plain language.",
    "Most of my work lives in places that can't send data to the cloud — so I build <b>retrieval pipelines, PydanticAI agents and FastAPI services</b> that run on locally deployed GPUs like the NVIDIA H100.",
    "I care as much about how a tool <b>feels</b> as how it works: simple enough that a non-technical user gets value in the first minute.",
  ],

  focus: [
    { icon: "fas fa-diagram-project", title: "Agentic AI", text: "Tool-calling agents with validated outputs that automate real workflows — databases, documents, presentations." },
    { icon: "fas fa-magnifying-glass-chart", title: "RAG & GraphRAG", text: "Retrieval over enterprise documents with vector stores, metadata and knowledge graphs — grounded, cited answers." },
    { icon: "fas fa-server", title: "Offline & On-prem AI", text: "Local LLM inference on private GPUs for air-gapped environments where cloud APIs aren't an option." },
  ],

  stats: [
    { value: 2, suffix: "+", label: "Years building AI" },
    { value: 6, suffix: "+", label: "AI systems shipped" },
    { value: 150, suffix: "+", label: "DSA problems solved" },
    { value: 99, suffix: "%", label: "Accuracy · published CNN paper" },
  ],

  experience: [
    {
      company: "Bharat Electronics",
      short: "BEL",
      role: "Engineer-I · Core R&D",
      period: "Dec 2025 – Present",
      location: "Bengaluru",
      points: [
        "Developed an enterprise <b>Generative AI assistant using RAG</b> for natural-language querying of corporate documents, leveraging Milvus, MinIO, PostgreSQL and Docker.",
        "Built scalable AI services using <b>Python, PydanticAI and FastAPI</b>, integrating LLMs with retrieval and tool-based workflows for enterprise automation.",
        "Developed an <b>AI-powered PPT Builder</b> that generates structured, organization-specific presentations from a single natural-language prompt.",
        "Built a <b>Database Assistant</b> using PydanticAI agents for conversational querying of network databases with downloadable results, on a locally deployed <b>NVIDIA H100</b> server.",
        "Currently building an <b>offline desktop AI assistant</b> — locally deployed and fully functional without internet access.",
      ],
      tags: ["RAG", "PydanticAI", "FastAPI", "Milvus", "MinIO", "PostgreSQL", "Docker", "H100"],
    },
    {
      company: "Coderoofs IT Solutions",
      short: "Coderoofs",
      role: "AI ML Engineer",
      period: "Jan 2025 – Nov 2025",
      location: "",
      points: [
        "Developed a <b>GenAI comic book generation pipeline</b> using Stable Diffusion, ControlNet and IP-Adapter via ComfyUI — reducing manual design effort by <b>70%</b> and improving character consistency by <b>40%</b> across story panels.",
        "Deployed and optimized the system on <b>Runpod</b>, improving image generation throughput by <b>55%</b> and enabling scalable workloads of <b>100+ comic pages per session</b>.",
      ],
      tags: ["Stable Diffusion", "ControlNet", "IP-Adapter", "ComfyUI", "Runpod"],
    },
    {
      company: "Central Coalfields Limited",
      short: "CCL",
      role: "Intern · Systems Department",
      period: "May 2022 – Jun 2022",
      location: "",
      points: ["Summer internship with the Systems department, working on internal IT systems and infrastructure."],
      tags: ["Internship", "IT Systems"],
    },
  ],

  // badge: optional label on the card ("In progress" pulses)
  // link: repo URL — leave "" to hide the code button
  projects: [
    {
      title: "Offline AI Desktop Assistant",
      category: "Agentic AI",
      badge: "In progress",
      icon: "fas fa-desktop",
      summary: "A desktop AI assistant that runs entirely on-device — no internet required.",
      points: [
        "On-device LLM inference so data never leaves the machine.",
        "Private chat over local documents with retrieval-augmented generation.",
        "Agent tool calling to automate everyday desktop tasks.",
      ],
      tech: ["Python", "Local LLMs", "PydanticAI", "RAG", "Desktop"],
      link: "",
      featured: true,
    },
    {
      title: "Financial Operations AI Agent",
      category: "Agentic AI",
      icon: "fas fa-file-invoice-dollar",
      summary: "An ERP-agnostic finance platform with a Gemma-powered agent for natural-language analysis.",
      points: [
        "Normalizes <b>CSV, Excel and ERP data</b> into a canonical financial model.",
        "Deterministic <b>invoice reconciliation</b> and analytics: two/three-way matching, exceptions, payments, vendor risk and DPO.",
        "<b>Gemma-powered AI agent</b> with validated tool calling and a Next.js dashboard.",
      ],
      tech: ["Python", "FastAPI", "PostgreSQL", "Next.js", "OpenRouter", "Gemma"],
      link: "https://github.com/buntyprasadnayak",
      featured: true,
    },
    {
      title: "Quantitative Research & Strategy Discovery",
      category: "Data Science",
      icon: "fas fa-chart-line",
      summary: "A research platform for systematic trading hypotheses, factor engineering and robust backtesting.",
      points: [
        "Hypothesis generation, <b>factor engineering</b>, statistical analysis and backtesting in one platform.",
        "Modular <b>backtesting engine</b> with portfolio construction, transaction costs, slippage, Sharpe, Sortino and max drawdown.",
        "<b>Walk-forward and out-of-sample validation</b> to catch overfitting and look-ahead bias, plus an AI research assistant that critiques hypotheses.",
      ],
      tech: ["Python", "Pandas", "NumPy", "SciPy", "Statsmodels"],
      link: "https://github.com/buntyprasadnayak",
    },
    {
      title: "Enterprise RAG Assistant",
      category: "RAG",
      badge: "Work · BEL",
      icon: "fas fa-robot",
      summary: "Natural-language Q&A over corporate documents, deployed fully on-prem.",
      points: [
        "<b>Milvus</b> vector search with <b>MinIO</b> object storage and <b>PostgreSQL</b> metadata.",
        "Served through <b>FastAPI</b> and containerized with <b>Docker</b> on on-prem GPUs.",
        "Grounded answers for enterprise users without any cloud dependency.",
      ],
      tech: ["RAG", "Milvus", "MinIO", "FastAPI", "Docker"],
      link: "",
    },
    {
      title: "GenAI Comic Book Generator",
      category: "Gen AI",
      badge: "Work · Coderoofs",
      icon: "fas fa-book-open",
      summary: "A diffusion pipeline that keeps characters consistent across story panels.",
      points: [
        "<b>Stable Diffusion + ControlNet + IP-Adapter</b> orchestrated in ComfyUI.",
        "Cut manual design effort by <b>70%</b>, improved character consistency by <b>40%</b>.",
        "Scaled on <b>Runpod</b> with 55% higher throughput — 100+ pages per session.",
      ],
      tech: ["Stable Diffusion", "ControlNet", "IP-Adapter", "ComfyUI", "Runpod"],
      link: "",
    },
  ],

  roadmap: [
    { stage: "Now", title: "Offline desktop AI assistant", text: "Local LLMs, private document chat and desktop automation — no internet needed." },
    { stage: "Next", title: "Infrastructure monitoring platform", text: "One place to manage VMs, physical and cloud servers — health, inventory and telemetry with OpenTelemetry and Prometheus." },
    { stage: "Exploring", title: "GraphRAG · MCP · agent evals", text: "Knowledge-graph retrieval, Model Context Protocol tools and measurable agent reliability." },
  ],

  skills: [
    { group: "AI & ML", icon: "fas fa-brain", items: ["Gen AI", "Agentic AI", "RAG", "LLMs", "Machine Learning", "LangChain", "PydanticAI", "Pydantic"] },
    { group: "Backend & Data", icon: "fas fa-database", items: ["Python", "FastAPI", "SQL", "PostgreSQL", "Milvus", "MinIO", "C++"] },
    { group: "Infra & Tools", icon: "fas fa-cubes", items: ["Docker", "Git", "NVIDIA H100", "Runpod", "Tableau"] },
    { group: "Vision & Diffusion", icon: "fas fa-wand-magic-sparkles", items: ["Stable Diffusion", "ControlNet", "IP-Adapter", "ComfyUI", "CNNs"] },
    { group: "Interpersonal", icon: "fas fa-people-group", items: ["Problem Solving", "Communication", "Team Player", "Active Listening", "Decision Making"] },
  ],

  achievements: [
    { icon: "fas fa-scroll", kind: "Publication", title: "Plant disease detection with CNNs", text: "99%+ accuracy across 38 plant categories. Accepted in the International Journal of Scientific Research in Engineering Management (IJSREM)." },
    { icon: "fab fa-microsoft", kind: "Certification", title: "Azure Data Scientist Associate (DP-100)", text: "Training, developing and deploying ML applications on Microsoft Azure." },
    { icon: "fas fa-code", kind: "Problem solving", title: "150+ DSA problems on LeetCode", text: "Consistent practice in data structures and algorithms." },
    { icon: "fas fa-scroll", kind: "Publication", title: "Text sentiment analysis on Twitter data", text: "B. P. Nayak, D. Tiwari, Dr. R. Chadha — 5th AI and Machine Learning Workshop, 2022." },
  ],

  education: [
    { degree: "B.E. Computer Science & Engineering", school: "Chandigarh University", period: "2020 – 2024" },
    { degree: "Intermediate (Class XII)", school: "DAV Public School, Dhori", period: "2018 – 2020", score: "91.4%" },
    { degree: "Matriculation (Class X)", school: "Bharat Singh Public School", period: "2018", score: "89.4%" },
  ],
};
