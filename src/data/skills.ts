export type Skill = {
  id: string
  lead: string
  tail: string
  image: string
}

export const skills: Skill[] = [
  { id: "frontend", lead: "Front-End", tail: "Development", image: "/assets/nextjs.png" },
  { id: "web", lead: "Web", tail: "Development", image: "/assets/tailwindcss.png" },
  { id: "backend", lead: "Back-End", tail: "Development", image: "/assets/nodejs.png" },
  { id: "database", lead: "Database", tail: "Management", image: "/assets/mongodb.png" },
  { id: "uiux", lead: "UI/UX", tail: "Design", image: "/assets/figma.png" },
  { id: "api", lead: "API Development", tail: "& Integration", image: "/assets/postman.png" },
  { id: "ai", lead: "AI", tail: "Development", image: "/assets/python.png" },
  { id: "devops", lead: "DevOps &", tail: "Version Control", image: "/assets/github.png" },
]