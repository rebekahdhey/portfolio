
import { useState } from "react"
import { navLinks } from "../data/navLinks"
import { gsap, useGSAP } from "../lib/gsap"
import { scrollToTarget } from "../lib/scroll"

type Theme = "light" | "dark"

const themeStyles: Record<
  Theme,
  { pill: string; link: string; active: string; logo: string }
> = {
  light: {
    pill: "border-ink/15 bg-paper/95 shadow-[0_4px_24px_rgba(29,29,31,0.12)]",
    link: "text-ink/70 hover:text-ink",
    active: "bg-ink/10 text-ink",
    logo: "",
  },
  dark: {
    pill: "border-white/20 bg-night/85 shadow-[0_4px_24px_rgba(0,0,0,0.35)]",
    link: "text-paper/75 hover:text-paper",
    active: "bg-white/15 text-paper",
    logo: "invert",
  },
}

function Nav() {
  const [activeId, setActiveId] = useState("home")
  const [theme, setTheme] = useState<Theme>("light")

  useGSAP(() => {
    const sections = navLinks
      .map((link) => ({
        ...link,
        element: document.getElementById(link.id),
      }))
      .filter((link) => link.element)

    const update = () => {
      const activePoint = window.innerHeight * 0.4
      const navPoint = 48

      const activeSection =
        sections.find(({ element }) => {
          if (!element) return false
          const rect = element.getBoundingClientRect()
          return rect.top <= activePoint && rect.bottom >= activePoint
        }) ?? sections[0]

      const navSection =
        sections.find(({ element }) => {
          if (!element) return false
          const rect = element.getBoundingClientRect()
          return rect.top <= navPoint && rect.bottom >= navPoint
        }) ?? activeSection

      if (activeSection) setActiveId(activeSection.id)
      if (navSection) setTheme(navSection.theme)
    }

    update()
    gsap.ticker.add(update)
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)

    return () => {
      gsap.ticker.remove(update)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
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
