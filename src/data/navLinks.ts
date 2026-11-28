export type NavLink = {
  id: string
  label: string
  theme: "light" | "dark"
}

export const navLinks: NavLink[] = [
  { id: "home", label: "Home", theme: "light" },
  { id: "about", label: "About", theme: "dark" },
  { id: "experience", label: "Experience", theme: "dark" },
  { id: "projects", label: "Projects", theme: "light" },
  { id: "skills", label: "Skills", theme: "light" },
  { id: "contact", label: "Contact", theme: "dark" },
]