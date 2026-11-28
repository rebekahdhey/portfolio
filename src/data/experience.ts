export type Experience = {
  id: string
  company: string
  role: string
  location: string
  period: string
  summary: string
  tags: string[]
  accent: string
}

export const experience: Experience[] = [
  {
    id: "hc-global",
    company: "HC Global Fund Services, LLC",
    role: "Frontend Developer",
    location: "Makati, Metro Manila · Hybrid · Full-time",
    period: "Oct 2026 – Present",
    summary:
      "I build and enhance responsive, accessible web applications using React and TypeScript. My role focuses on UI/UX implementation, API integration, and developing scalable front-end solutions.",
    tags: [
      "React",
      "TypeScript",
      "Front-End Design",
      "Full-Stack Development",
      "API Integration",
      "UI/UX Implementation",
    ],
    accent: "#b9a9cf",
  },
  {
    id: "digiteer",
    company: "Digiteer Software Studio",
    role: "Jr. Systems Engineer",
    location: "Philippines · Hybrid · Full-time",
    period: "Nov 2024 – Oct 2026",
    summary:
      "Design, develop, and maintain software solutions — coding, debugging, and supporting system integrations while building responsive pages. Work closely with UX designers to turn wireframes and prototypes into pixel-perfect interfaces across devices, using Git and code reviews to keep quality consistent.",
    tags: [
      "Ruby on Rails",
      "Javascript",
      "GSAP",
      "NextJS",
      "Git",
      "UI/UX Collaboration",
    ],
    accent: "#cfa9a9",
  },
  {
    id: "befied",
    company: "BEfied (fka Edufied)",
    role: "Frontend Developer Intern",
    location: "Singapore, Singapore (remote)",
    period: "Aug 2024 – Oct 2024",
    summary:
      "Worked closely with lead developers to design products and solutions to user and infrastructure problems, communicating ideas through user flows, process flows, site maps, and wireframes. Optimized reusable components and applied best practices for scalability and maintainability within an Agile/Scrum environment.",
    tags: [
      "Tailwind CSS",
      "ReactJS",
      "Figma",
      "Bitbucket",
      "Agile / Scrum",
      "Reusable Components",
    ],
    accent: "#a9c2cf",
  },
  {
    id: "blastasia",
    company: "BlastAsia, Inc.",
    role: "Frontend Developer Intern",
    location: "Pasig, Metro Manila",
    period: "May 2024 – Jul 2024",
    summary:
      "Worked with the web development team to design and implement user interfaces for web applications, collaborating with developers and designers to enhance user experience and maintain seamless functionality throughout the application lifecycle.",
    tags: ["UI Development", "Cross-functional Collaboration"],
    accent: "#c2cfa9",
  },
  {
    id: "cloudswyft",
    company: "CloudSwyft Global Systems, Inc.",
    role: "Web Developer Intern",
    location: "Makati City, Metro Manila",
    period: "Feb 2024 – May 2024",
    summary:
      "UI/UX designing with the development team, plus platform support — troubleshooting issues and assisting with system configurations.",
    tags: ["UI/UX Design", "Troubleshooting", "System Configuration"],
    accent: "#cfcaa9",
  },
]