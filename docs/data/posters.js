// GRAIL Workshop #1 - poster list.
//
// ADD a poster:     copy any entry below, paste it at the end, edit the fields.
// DISABLE a poster: set  enabled: false  (it vanishes from the site, stays in this file).
// PRESENTER:        first author by default; set  presenter: "Name"  to override.
// TOPIC (one of the 5 below) drives the filter on the posters page:
//   "Language models & NLP", "Trustworthy AI: evaluation, explainability & watermarking",
//   "AI for software engineering & agents", "Computer vision & 3D", "Foundations & reinforcement learning"
// STATUS: "confirmed" or "pending" (shown as a badge on the card).
// Optional fields:  award ("Highlight" / "Spotlight"), link, note.
window.POSTERS = [
  {
    id: "cov2pose", enabled: true, status: "pending", topic: "Computer vision & 3D", group: "CVI2", venue: "CVPR 2026", award: "Highlight",
    title: "Cov2Pose: Leveraging Spatial Covariance for Direct Manifold-aware 6-DoF Object Pose Estimation",
    authors: ["Nassim Ali Ousalah", "Peyman Rostami", "Vincent Gaudillière", "Emmanuel Koumandakis", "Anis Kacem", "Enjie Ghorbel", "Djamila Aouada"],
    presenter: "",
    link: "https://cvpr.thecvf.com/virtual/2026/poster/38768"
  },
  {
    id: "dense-associative-memory", enabled: true, status: "pending", topic: "Foundations & reinforcement learning", group: "SEDAN", venue: "ICML 2026",
    title: "Geometric Entropy and Retrieval Phase Transitions in Continuous Dense Associative Memory",
    authors: ["Tatiana Petrova", "Evgeny Polyachenko", "Radu State"],
    presenter: "",
    link: "https://icml.cc/virtual/2026/poster/64298"
  },
  {
    id: "halluguard", enabled: true, status: "pending", topic: "Language models & NLP", group: "SEDAN", venue: "Findings of ACL 2026",
    title: "HalluGuard: Evidence-Grounded Small Reasoning Models to Mitigate Hallucinations in RAG",
    authors: ["Loris Bergeron", "Ioana Buhnila", "Jerome Francois", "Radu State"],
    presenter: "",
    link: "https://aclanthology.org/2026.findings-acl.835/"
  },
  {
    id: "s2st-omni", enabled: true, status: "confirmed", topic: "Language models & NLP", group: "SerVal", venue: "Findings of ACL 2026",
    title: "S2ST-Omni: Hierarchical Language-Aware SpeechLLM Adaptation for Multilingual Speech-to-Speech Translation",
    authors: ["Yu Pan", "Xiongfei Wu", "Yang Yuguang", "Jixun Yao", "Maxime Cordy", "Lei Ma", "Jianjun Zhao"],
    presenter: "",
    link: "https://aclanthology.org/2026.findings-acl.1004/"
  },
  {
    id: "capability-estimation", enabled: true, status: "confirmed", topic: "Trustworthy AI: evaluation, explainability & watermarking", group: "SerVal", venue: "AAAI 2026",
    title: "On the Evaluation of Capability Estimation Methods for Large Language Models",
    authors: ["Qiang Hu", "Jin Wen", "Yao Zhang", "Maxime Cordy", "Yongqiang Lyu"],
    presenter: "",
    link: "https://ojs.aaai.org/index.php/AAAI/article/view/40368"
  },
  {
    id: "cross-modal-synergy", enabled: true, status: "confirmed", topic: "Trustworthy AI: evaluation, explainability & watermarking", group: "SerVal", venue: "NeurIPS 2026",
    title: "Measuring Cross-Modal Synergy: A Benchmark for VLM Explainability",
    authors: ["Joël Roman Ky", "Salah Ghamizi", "Maxime Cordy"],
    presenter: "",
    link: "https://lnkd.in/diejJAUb"
  },
  {
    id: "predictive-geometry", enabled: true, status: "pending", topic: "Foundations & reinforcement learning", group: "SEDAN", venue: "NeurIPS 2026",
    title: "Predictive Geometry of Hidden Trajectories in Transformers",
    authors: ["Timur Mudarisov", "Mikhail Burtsev", "Tatiana Petrova", "Radu State"],
    presenter: "",
    link: "https://arxiv.org/pdf/2609.37717"
  },
  {
    id: "scaling-paradox-mcp", enabled: true, status: "pending", topic: "AI for software engineering & agents", group: "SEDAN", venue: "NeurIPS 2026",
    title: "The Scaling Paradox of Tool-Calling LLM Agents Under Realistic MCP Faults",
    authors: ["Antonio Ken Iannillo", "Joshua S Owotogbe", "Roberto Natella", "Francesco Avallone", "Kristina Kudryavtseva", "Indika Kumara"],
    presenter: "",
    link: "https://openreview.net/forum?id=ZfMdoPBhn0"
  },
  {
    id: "cadtests", enabled: true, status: "pending", topic: "Computer vision & 3D", group: "CVI2", venue: "NeurIPS 2026",
    title: "Text-to-CAD Evaluation with CADTests",
    authors: ["Dimitrios Mallis", "Marco Wang", "Ahmet Serdar Karadeniz", "Elisa Ricci", "Anis Kacem", "Djamila Aouada"],
    presenter: "",
    link: "https://arxiv.org/abs/2605.07807"
  },
  {
    id: "eclipse", enabled: true, status: "pending", topic: "Computer vision & 3D", group: "CVI2", venue: "NeurIPS 2026",
    title: "ECLIPSE: A Spacecraft Rendezvous Trajectories Dataset with Controlled In-Orbit Lighting Conditions",
    authors: ["Nidhal Eddine Chenni", "Arunkumar Rathinam", "Abid Ali", "Djamila Aouada"],
    presenter: "",
    link: ""
  },
  {
    id: "feature-context-consistency", enabled: true, status: "confirmed", topic: "Trustworthy AI: evaluation, explainability & watermarking", group: "SerVal", venue: "NeurIPS 2026",
    title: "Feature-Context Consistency: Unsupervised Adversarial Detection with Drift Stability on Attributed Graphs",
    authors: ["Firas Bayram", "Maxime Cordy"],
    presenter: "",
    link: "",
    note: "Paper not yet publicly available."
  },
  {
    id: "confetti", enabled: true, status: "confirmed", topic: "Trustworthy AI: evaluation, explainability & watermarking", group: "SerVal", venue: "AAAI 2026",
    title: "Counterfactual eXplainable AI (XAI) Method for Deep Learning-Based Multivariate Time Series Classification (CONFETTI)",
    authors: ["Alan Gabriel Paredes Cetina", "Kaouther Benguessoum", "Raoni Lourenço", "Sylvain Kubler"],
    presenter: "",
    link: "https://ojs.aaai.org/index.php/AAAI/article/view/38792"
  },
  {
    id: "swyb", enabled: true, status: "confirmed", topic: "Language models & NLP", group: "SerVal", venue: "EMNLP 2026",
    title: "Stay Within Your Bounds: Distance-Guided Decoding for Guaranteed Context-Free Grammar Compliance (SWYB)",
    authors: ["Vincenzo Collura", "Karim Tit", "Eleonora Giunchiglia", "Mike Papadakis", "Maxime Cordy"],
    presenter: "",
    link: "https://arxiv.org/abs/2608.28229"
  },
  {
    id: "synthetic-semantic-supervision", enabled: true, status: "confirmed", topic: "AI for software engineering & agents", group: "SerVal", venue: "EMNLP 2026",
    title: "Synthetic Semantic Supervision for Contrastive Code Representation Learning in Small Transformers: An Empirical Study",
    authors: ["Kenneth Paulsen", "Florian Tambon", "Mike Papadakis", "Shin Yoo"],
    presenter: "",
    link: "https://arxiv.org/abs/2609.03702"
  },
  {
    id: "specvalidator", enabled: true, status: "confirmed", topic: "AI for software engineering & agents", group: "SerVal", venue: "EMNLP 2026",
    title: "Language Defects in Code Generation Prompts: Empirical Impact and Lightweight Detection (SpecValidator)",
    authors: ["Amal Akli", "Mike Papadakis", "Maxime Cordy", "Yves Le Traon"],
    presenter: "",
    link: "https://arxiv.org/abs/2604.24703"
  },
  {
    id: "cspo", enabled: true, status: "confirmed", topic: "Foundations & reinforcement learning", group: "SerVal", venue: "ICML 2026", award: "Spotlight",
    title: "CSPO: Constraint-Sensitive Policy Optimization for Safe Reinforcement Learning",
    authors: ["Ayoub Belouadah", "Sylvain Kubler", "Yves Le Traon"],
    presenter: "",
    link: "https://icml.cc/virtual/2026/poster/66410"
  },
  {
    id: "scocat", enabled: true, status: "pending", topic: "Foundations & reinforcement learning", group: "SpaceR", venue: "CoRL",
    title: "SCoCaT: Success Conditioned Constrained Reinforcement Learning for Spacecraft Docking",
    authors: ["Aman Arora", "Ricard Marsal I Castan", "Matteo El-Hariry", "Miguel Olivares-Mendez"],
    presenter: "",
    link: "https://arxiv.org/abs/2609.06061"
  },
  {
    id: "linguistics-aware-watermarking", enabled: true, status: "pending", topic: "Trustworthy AI: evaluation, explainability & watermarking", group: "SVV", venue: "EMNLP 2026",
    title: "Linguistics-Aware Non-Distortionary LLM Watermarking",
    authors: ["Shinwoo Park", "Hyejin Park", "Hyeseon An", "Yo-Sub Han"],
    presenter: "",
    link: "https://aclanthology.org/2026.emnlp-main.1203.pdf"
  },
  {
    id: "steering-before-speaking", enabled: true, status: "pending", topic: "Language models & NLP", group: "SVV", venue: "EMNLP 2026",
    title: "Steering Language Models Before They Speak: Logit-Level Interventions",
    authors: ["Hyeseon Ahn", "Shinwoo Park", "Hyundong Jin", "Yo-Sub Han"],
    presenter: "",
    link: "https://aclanthology.org/2026.emnlp-main.2159.pdf"
  },
  {
    id: "sequential-behavioral-watermarking", enabled: true, status: "pending", topic: "Trustworthy AI: evaluation, explainability & watermarking", group: "SVV", venue: "NeurIPS 2026",
    title: "Sequential Behavioral Watermarking for LLM Agents",
    authors: ["Hyeseon Ahn", "Shinwoo Park", "Dongsu Kim", "Yo-Sub Han"],
    presenter: "",
    link: "https://orbilu.uni.lu/handle/10993/69362"
  },
  {
    id: "cover", enabled: true, status: "pending", topic: "Language models & NLP", group: "IRISC", venue: "EMNLP 2026",
    title: "CoVer: Conflict-Aware Claim Verification",
    authors: ["Yuwei Chuai"],
    presenter: "",
    link: "https://aclanthology.org/2026.emnlp-main.829/"
  }
];



