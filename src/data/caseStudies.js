export const caseStudies = [
  {
    id: "applysharp",
    title: "ApplySharp: AI-Powered Career Accelerator",
    description: "An AI-powered resume compiler designed to tailor resumes to job descriptions in seconds using native .docx templates.",
    thumbnail: "/vault/applysharp_thumb.png",
    siteUrl: "https://applysharp.vercel.app/",
    pdfUrl: "/vault/ApplySharp_Masterclass_Portfolio.pdf",
    tags: ["Product Strategy", "Growth", "AI Engineering"],
    year: "2024",
    workflow: [
      { id: '1', label: 'Market Gap', description: 'Identified friction in the manual resume tailoring process.' },
      { id: '2', label: 'AI Pipeline', description: 'Built an LLM-driven engine for context-aware resume modification.' },
      { id: '3', label: 'Product Fit', description: 'Zero-friction .docx generation with native styling.' }
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true },
      { id: 'e2-3', source: '2', target: '3', animated: true }
    ]
  },
  {
    id: "aura-ai",
    title: "Aura: The Intelligent AI Companion",
    description: "A multimodal AI companion for emotional support and interactive conversation, featuring real-time voice and vision capabilities.",
    thumbnail: "/vault/aura_ai_thumb.png",
    siteUrl: "https://ai-companion-app-vert.vercel.app/",
    pdfUrl: "/vault/Aura_AI_Companion_Case_Study.pdf",
    tags: ["AI Agents", "Product Design", "Multimodal AI"],
    year: "2024",
    workflow: [
      { id: '1', label: 'Concept', description: 'Visualizing a personal AI that feels like a best friend.' },
      { id: '2', label: 'Multimodal Layer', description: 'Integrating real-time speech and camera-based vision.' },
      { id: '3', label: 'Engagement', description: 'Developed a social feed for ongoing human-AI interaction.' }
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true },
      { id: 'e2-3', source: '2', target: '3', animated: true }
    ]
  }
];
