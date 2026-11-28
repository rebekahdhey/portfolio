import { useRef, useState } from "react"
import { experience } from "../data/experience"
import { gsap, ScrollTrigger, useGSAP, useMotionGSAP } from "../lib/gsap"
import { scrollToTarget } from "../lib/scroll"

function Experience() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  // Which role is being read? (state, so it works with or without motion)
  useGSAP(
    () => {
      const entries = gsap.utils.selector(root)("[data-entry]")

      entries.forEach((entry, index) => {
        ScrollTrigger.create({
          trigger: entry,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) setActive(index)
          },
        })
      })
    },
    { scope: root },
  )

  // Entrance: each role fades up piece by piece
  useMotionGSAP(() => {
    const entries = gsap.utils.selector(root)("[data-entry]")

    entries.forEach((entry) => {
      gsap.from(gsap.utils.selector(entry)("[data-fade]"), {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "hop",
        stagger: 0.08,
        scrollTrigger: {
          trigger: entry,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })
    })
  }, root)

  return (
    <section id="experience" ref={root} className="bg-night text-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <h2 className="text-center font-display text-3xl font-medium uppercase tracking-[0.02em]">
          Experience
        </h2>

        <div className="mt-16 flex items-start gap-16">
          {/* Sticky timeline (large screens) */}
          <nav
            aria-label="Experience timeline"
            className="sticky top-28 hidden w-56 shrink-0 lg:block"
          >
            <ol className="flex flex-col">
              {experience.map((item, index) => {
                const isActive = index === active

                return (
                  <li
                    key={item.id}
                    className="border-t border-white/15 last:border-b"
                  >
                    <button
                      type="button"
                      onClick={() => scrollToTarget(`#entry-${item.id}`, -100)}
                      aria-current={isActive ? "true" : undefined}
                      style={{ color: item.accent }}
                      className={`relative block w-full py-5 text-left transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
                        isActive
                          ? "pl-7 opacity-100"
                          : "pl-5 opacity-50 hover:opacity-80"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-0.5 origin-top bg-current transition-transform duration-500 ${
                          isActive ? "scale-y-100" : "scale-y-0"
                        }`}
                      />
                      <span className="block font-display text-[0.8rem] uppercase tracking-[0.03em] text-paper">
                        {item.company}
                      </span>
                      <span className="mt-1.5 block text-xs text-mute">
                        {item.period}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>

          {/* Roles */}
          <div className="min-w-0 flex-1">
            {experience.map((item) => {
              const isCurrent = item.period.endsWith("Present")

              return (
                <article
                  key={item.id}
                  id={`entry-${item.id}`}
                  data-entry
                  className="mb-28 last:mb-24"
                >
                  <header
                    data-fade
                    className="mb-10 flex flex-col gap-3 border-b border-white/15 pb-6 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3
                          className="font-display text-[1.375rem] font-light"
                          style={{ color: item.accent }}
                        >
                          {item.company}
                        </h3>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[0.68rem] uppercase tracking-[0.08em] text-paper/70">
                            <span
                              aria-hidden="true"
                              className="size-1.5 rounded-full bg-emerald-400"
                            />
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs font-normal uppercase tracking-[0.04em] text-mute">
                        {item.role}
                      </p>
                    </div>

                    <div className="text-sm text-mute sm:text-right">
                      <p>{item.period}</p>
                      <p className="mt-0.5 text-xs">{item.location}</p>
                    </div>
                  </header>

                  <p
                    data-fade
                    className="font-display text-[clamp(1.35rem,2.4vw,2rem)] font-light leading-[1.45] text-paper"
                  >
                    {item.summary}
                  </p>

                  <ul data-fade className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border px-3.5 py-1.5 text-[0.68rem] uppercase tracking-[0.04em]"
                        style={{ borderColor: item.accent, color: item.accent }}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience