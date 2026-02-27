"use client";

export interface ExperienceItem {
  id: string;
  start: string; // e.g. "2023-07"
  end: string; // e.g. "2023-12" or "Present"
  yearLabel: string; // e.g. "2023"
  title: string; // role
  org: string; // company/school
  location?: string;
  summary: string; // 1-liner
  bullets: string[];
  stack: string[];
  coursework?: string[]; 
  links?: { label: string; href: string }[];
}

export const EDUCATION: ExperienceItem[] = [
    {
        id: "ncsu-mcs",
        start: "2025-08",
        end: "2027-05",
        yearLabel: "2027",
        title: "Master of Computer Science",
        org: "North Carolina State University",
        location: "Raleigh, NC",
        summary:
          "Focused on systems, distributed computing, and software engineering toward infrastructure roles.",
        bullets: [
          "Built projects around backend services, data pipelines, and scalable systems.",
          "Collaborated in team settings with clear design communication and maintainability in mind.",
        ],
        stack: ["Software Engineering", "Problem solving", "Teamwork"],
        coursework: [
          "Design & Analysis of Algorithms (CSC 505)",
          "Software Engineering (CSC 510)",
          "Automated Learning & Data Mining (CSC 522)",
          "Computer Networks (CSC 570)",
          "Neural Networks and Deep Learning (CSC 525)",
          "Architecture Of Parallel Computers (CSC 506)",
        ],
        // links: [{ label: "Coursework", href: "/coursework" }],
      },
      {
        id: "nycu-ie",
        start: "2020-09",
        end: "2024-06",
        yearLabel: "2024",
        title: "B.S. in Industrial Engineering & Management",
        org: "National Yang Ming Chiao Tung University",
        location: "Taiwan",
        summary:
          "Built a strong foundation in structured problem solving, data thinking, and system-level analysis.",
        bullets: [
          "Developed analytical thinking through operations research and data-driven decision making.",
          "Strengthened collaboration and communication through team projects and presentations.",
        ],
        stack: ["Data Analysis", "Optimization", "Systems Thinking", "Teamwork", "Problem Solving"],
        coursework: [
          "OOP",
          "Data Structure",
          "Algorithms",
          "Operating Systems",
          "Cloud Computing",
          "Deep Learning"
        ],
      },
];


export const EXPERIENCES: ExperienceItem[] = [
    {
      id: "freedom-systems",
      start: "2024-07",
      end: "2025-02",
      yearLabel: "2025",
      title: "Low-Code Engineer Intern",
      org: "Freedom Systems",
      location: "Taipei, Taiwan",
      summary: "Delivered internal tools and automation flows to improve operational efficiency.",
      bullets: [
        "Built internal approval workflows and notifications using Power Apps / Power Automate / SharePoint.",
        "Deployed and operated cloud services (Azure VM) while improving reliability of business processes.",
      ],
      stack: ["Power Apps", "JavaScript", "Node.js", "MySQL", "Azure VM"],
    },
    {
      id: "supergeo-intern",
      start: "2024-01",
      end: "2024-06",
      yearLabel: "2024",
      title: "Project Intern",
      org: "SuperGeo",
      location: "Taiwan",
      summary: "Built and optimized data processing workflows for large-scale updates and privacy tasks.",
      bullets: [
        "Processed and cleaned 100k+ records using Python + PostgreSQL to support reliable downstream usage.",
        "Designed multithreaded update pipelines to improve throughput for large batch operations.",
        "Implemented OCR-based ID masking workflow to meet data privacy requirements and reduce manual effort.",
      ],
      stack: ["Python", "PostgreSQL", "Multithreading", "OCR", "Data Cleaning"],
    },
];