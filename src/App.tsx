import { useRef } from "react"
import About from "./components/About"
import Experience from "./components/Experience"
import Hero from "./components/Hero"
import Nav from "./components/Nav"
import Projects from "./components/Projects"
import SmoothScroll from "./components/SmoothScroll"
import ToolsMarquee from "./components/ToolsMarquee"
import { navLinks } from "./data/navLinks"
import { gsap, useGSAP } from "./lib/gsap"

type PlaceholderProps = {
  id: string
  label: string
  dark: boolean
}

function Placeholder({ id, label, dark }: PlaceholderProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from("h2", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "hop",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      })
    },
    { scope: ref },
  )

  return (
    <section
      id={id}
      ref={ref}
      className={`flex min-h-svh items-center justify-center ${
        dark ? "bg-night text-paper" : "bg-paper text-ink"
      }`}
    >
      <h2 className="font-display text-5xl font-light tracking-tight sm:text-7xl">
        {label}
      </h2>
    </section>
  )
}

// Sections that are already real components (everything else is a placeholder)
const built = ["home", "about", "experience", "projects"]

function App() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <ToolsMarquee />

        {navLinks
          .filter((link) => !built.includes(link.id))
          .map((link) => (
            <Placeholder
              key={link.id}
              id={link.id}
              label={link.label}
              dark={link.theme === "dark"}
            />
          ))}
      </main>
    </>
  )
}

export default App