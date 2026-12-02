import { useRef } from "react"
import { skills } from "../data/skills"
import { gsap, useMotionGSAP } from "../lib/gsap"

interface WordProps {
  text: string
  align: "left" | "right"
}

// Splits a word into letters so each one can lift with its own delay
function Word({ text, align }: WordProps) {
  return (
    <span
      className={`block min-w-0 text-center ${
        align === "right" ? "sm:text-right" : "sm:text-left"
      }`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((char, index) => (
          <span
            key={index}
            style={{ transitionDelay: `${index * 18}ms` }}
            className="inline-block transition-[transform,text-shadow] duration-500 ease-hop group-hover:-translate-y-1.5 group-hover:[text-shadow:0.4px_0_0_currentColor,-0.4px_0_0_currentColor] motion-reduce:transition-none"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
    </span>
  )
}

const iconBox =
  "mx-auto h-14 w-14 shrink-0 overflow-hidden opacity-100 transition-[width,margin,opacity] duration-700 ease-hop motion-reduce:transition-none sm:mx-0 sm:h-[clamp(2.75rem,6vw,5rem)] sm:w-0 sm:opacity-0 sm:group-hover:mx-4 sm:group-hover:w-[clamp(4rem,9vw,8rem)] sm:group-hover:opacity-100 [@media(hover:none)]:sm:mx-4 [@media(hover:none)]:sm:w-[clamp(4rem,9vw,8rem)] [@media(hover:none)]:sm:opacity-100"

function Skills() {
  const root = useRef<HTMLElement>(null)

  // Entrance: header and rows rise in, and the hairlines draw themselves.
  // Rows animate their inner wrapper so GSAP's opacity never fights the
  // <li>'s CSS opacity transition used for dimming.
  useMotionGSAP(() => {
    const q = gsap.utils.selector(root)
    const list = q("[data-list]")[0]

    const scrollTrigger = {
      trigger: list,
      start: "top 80%",
      toggleActions: "play none none reverse",
    }

    gsap.from(q("[data-head]"), {
      opacity: 0,
      y: 16,
      duration: 0.8,
      ease: "hop",
      stagger: 0.08,
      clearProps: "opacity,transform",
      scrollTrigger: { ...scrollTrigger, start: "top 90%" },
    })

    gsap.from(q("[data-inner]"), {
      opacity: 0,
      y: 32,
      duration: 0.9,
      ease: "hop",
      stagger: 0.08,
      clearProps: "opacity,transform",
      scrollTrigger,
    })

    gsap.from(q("[data-line]"), {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.1,
      ease: "hop",
      stagger: 0.08,
      scrollTrigger,
    })
  }, root)

  return (
    <section
      id="skills"
      ref={root}
      className="bg-paper px-6 py-24 text-ink sm:py-32"
    >
      <header className="mx-auto flex max-w-5xl flex-col items-center gap-3 text-center">
        <p
          data-head
          className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50"
        >
          What I do
        </p>
        <h2
          data-head
          className="font-display text-3xl font-medium uppercase tracking-[0.02em] sm:text-4xl"
        >
          Skills
        </h2>
        <span
          data-head
          aria-hidden="true"
          className="mt-1 h-px w-10 bg-ink/40"
        />
      </header>

      <ul
        data-list
        // Dims every row except the hovered one, in CSS only and mouse only
        className="mx-auto mt-14 max-w-5xl border-t border-ink/15 [@media(hover:hover)]:[&:hover_li:not(:hover)]:opacity-30"
      >
        {skills.map((skill) => (
          <li
            key={skill.id}
            className="group relative transition-opacity duration-500 motion-reduce:transition-none"
          >
            <div
              data-inner
              className="flex flex-col items-center justify-center gap-2 px-2 py-5 text-center font-display text-[clamp(1.35rem,5vw,2.25rem)] font-light leading-[1.05] tracking-tight sm:grid sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center sm:gap-x-[0.15em] sm:px-0 sm:py-6 sm:text-[clamp(1.75rem,4.6vw,3.5rem)]"
            >
              <Word text={skill.lead} align="right" />

              <span className={iconBox}>
                <img
                  src={skill.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full -rotate-6 scale-90 object-contain transition-transform duration-700 ease-hop group-hover:rotate-0 group-hover:scale-100 motion-reduce:transition-none"
                />
              </span>

              <Word text={skill.tail} align="left" />
            </div>

            {/* Base hairline (drawn in by GSAP) */}
            <span
              data-line
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px bg-ink/15"
            />
            {/* Hover hairline, sweeps across in full ink */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-700 ease-hop group-hover:scale-x-100 motion-reduce:transition-none"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Skills