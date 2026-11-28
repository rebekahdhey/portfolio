
import { useState } from "react"
import { navLinks } from "../data/navLinks"
import { ScrollTrigger, useGSAP } from "../lib/gsap"
import { scrollToTarget } from "../lib/scroll"

type Theme = "light" | "dark"

const themeStyles: Record<
  Theme,
  { pill: string; link: string; active: string; logo: string }
> = {
  light: {
    pill: "border-black/10 bg-black/5 shadow-[0_4px_24px_rgba(0,0,0,0.06)]",
    link: "text-ink/60 hover:text-ink",
    active: "bg-black/8 text-ink",
    logo: "",
  },
  dark: {
    pill: "border-white/15 bg-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.25)]",
    link: "text-paper/60 hover:text-paper",
    active: "bg-white/15 text-paper",
    logo: "invert",
  },
}

function Nav() {
  const [activeId, setActiveId] = useState("home")
  const [theme, setTheme] = useState<Theme>("light")

  useGSAP(() => {
    navLinks.forEach((link) => {
      const section = document.getElementById(link.id)
      if (!section) return

      // Which section am I reading? (the one crossing 40% down the screen)
      ScrollTrigger.create({
        trigger: section,
        start: "top 40%",
        end: "bottom 40%",
        onToggle: (self) => {
          if (self.isActive) setActiveId(link.id)
        },
      })

      // What is behind the nav? (the section crossing the top edge)
      ScrollTrigger.create({
        trigger: section,
        start: "top 48px",
        end: "bottom 48px",
        onToggle: (self) => {
          if (self.isActive) setTheme(link.theme)
        },
      })
    })
  }, [])

  const styles = themeStyles[theme]

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault()
    scrollToTarget(`#${id}`)
  }

  return (
    <header data-nav className="fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center px-4 py-4 sm:px-8 sm:py-6">
      {/* Logo */}
      <a
        href="#home"
        onClick={(e) => handleClick(e, "home")}
        className="justify-self-start"
      >
        <img
          src="/assets/red-logo.png"
          alt="Rebekah Tañag, back to top"
          className={`h-10 w-auto transition-[filter] duration-500 ${styles.logo}`}
        />
      </a>

      {/* Navigation pill */}
      <nav
        aria-label="Primary"
        className={`col-start-2 flex max-w-[72vw] items-center gap-1 overflow-x-auto rounded-full border p-1 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 [scrollbar-width:none] ${styles.pill}`}
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => handleClick(e, link.id)}
            aria-current={
              activeId === link.id ? "location" : undefined
            }
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[0.72rem] font-normal uppercase tracking-[0.08em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
              activeId === link.id ? styles.active : styles.link
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Nav
