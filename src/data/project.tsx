export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string; // 短描述（卡片用）
  details: {
    start: string,
    end: string,
    overview: string;
    tech: string[];
    highlights: string[];
    links?: { label: string; href: string }[];
  };
};

const PROJECTS: Project[] = [
{
  id: "chatbot",
  title: "AI Chatbot",
  subtitle: "Service 24/7",
  description:
    "An AI-powered chatbot that provides instant, automated responses using NLP and LLM-based reasoning.",
  details: {
    overview:
      "Designed and built an AI chatbot capable of handling user queries 24/7 with consistent and context-aware responses. Focused on reliability, response quality, and smooth user interaction for real-world usage scenarios.",
    tech: ["Python", "LLM API", "FastAPI", "REST API"],
    highlights: [
      "Integrated large language models to generate natural and context-aware responses",
      "Designed prompt and response handling logic to improve answer consistency",
      "Implemented a lightweight backend service to support real-time chat interactions",
    ],
    start: "2024-11",
    end: "2025-01"
  },
},
  {
  id: "pettycash",
  title: "Petty Cash",
  subtitle: "Internal Workflow Automation",
  description:
    "An internal petty cash management system built with Microsoft Power Platform to automate expense submission and approval workflows.",
  details: {
    overview:
      "Designed and implemented a petty cash management application using Power Apps, Power Automate, and SharePoint. The system streamlines expense submission, approval, and record management, reducing manual effort and improving data consistency in internal workflows.",
    tech: ["Power Apps", "Power Automate", "SharePoint"],
    highlights: [
      "Built a Power Apps interface for submitting and tracking petty cash requests",
      "Automated approval workflows and notifications using Power Automate",
      "Designed SharePoint lists as the backend data store for expense records and status tracking",
    ],
    start: "2024-07",
    end: "2024-10"
  },
},
  {
    id: "ocr",
    title: "OCR ID Masking Tool",
    subtitle: "Privacy automation",
    description:
      "Automated masking of sensitive fields on ID documents using OCR + CV.",
    details: {
      start:"",
      end:"",
      overview:
        "Detects text regions and masks sensitive fields for privacy compliance. Emphasized accuracy, speed, and reliable preprocessing for noisy scans.",
      tech: ["Python", "OpenCV", "Tesseract", "NumPy"],
      highlights: [
        "Built preprocessing to improve OCR accuracy on low-quality images",
        "Implemented masking rules for common sensitive fields",
        "Packaged as a script/tool for batch processing",
      ],
    },
  },
];