import { useRef, useState } from "react"
import { projects } from "../data/projects"
import { gsap, ScrollTrigger, useGSAP, useMotionGSAP } from "../lib/gsap"
import { scrollToTarget } from "../lib/scroll"

const pad = (n: number) => String(n).padStart(2, "0")

function ProjectSpotlight() {
  const root = useRef<HTMLElement>(null)
  const column = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const pill = useRef<HTMLDivElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const [active, setActive] = useState(0)

  const total = projects.length

  // The pinned scene: one tween moves the whole column of screenshots
  useGSAP(
    () => {
      const images = gsap.utils.selector(column)(
        "[data-project-img]",
      ) as HTMLElement[]
      if (!images.length) return

      const first = images[0]
      const last = images[images.length - 1]
      const centerOf = (el: HTMLElement) => el.offsetTop + el.offsetHeight / 2
      const travel = () => centerOf(last) - centerOf(first)

      const tween = gsap.fromTo(
        column.current,
        { y: () => window.innerHeight / 2 - centerOf(first) },
        {
          y: () => window.innerHeight / 2 - centerOf(last),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${travel() * 1.25}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setActive(Math.round(self.progress * (total - 1)))
            },
          },
        },
      )

      trigger.current = tween.scrollTrigger ?? null
    },
    { scope: root },
  )

  // The counter number rolls in whenever the project changes
  useGSAP(
    () => {
      gsap.fromTo(
        counter.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "hop" },
      )
    },
    { dependencies: [active], scope: root },
  )

  // Interactive: a "Visit" pill follows the cursor over screenshots
  useMotionGSAP(() => {
    const hasMouse = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches
    if (!hasMouse || !pill.current || !root.current) return

    const pillEl = pill.current
    const rootEl = root.current
    const links = gsap.utils.selector(column)(
      "[data-project-img]",
    ) as HTMLElement[]

    gsap.set(pillEl, { xPercent: -50, yPercent: -50, scale: 0.6 })

    const xTo = gsap.quickTo(pillEl, "x", { duration: 0.4, ease: "power3.out" })
    const yTo = gsap.quickTo(pillEl, "y", { duration: 0.4, ease: "power3.out" })

    const onMove = (e: PointerEvent) => {
      const box = rootEl.getBoundingClientRect()
      xTo(e.clientX - box.left)
      yTo(e.clientY - box.top)
    }
    const show = () =>
      gsap.to(pillEl, {
        opacity: 1,
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      })
    const hide = () =>
      gsap.to(pillEl, {
        opacity: 0,
        scale: 0.6,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      })

    rootEl.addEventListener("pointermove", onMove)
    links.forEach((link) => {
      link.addEventListener("pointerenter", show)
      link.addEventListener("pointerleave", hide)
    })

    return () => {
      rootEl.removeEventListener("pointermove", onMove)
      links.forEach((link) => {
        link.removeEventListener("pointerenter", show)
        link.removeEventListener("pointerleave", hide)
      })
    }
  }, root)

  // Clicking a name glides to that project inside the pinned scene
  const goTo = (index: number) => {
    const st = trigger.current
    if (!st) return
    scrollToTarget(st.start + (index / (total - 1)) * (st.end - st.start))
  }

  return (
    <section
      ref={root}
      aria-label="Selected projects"
      className="relative h-svh overflow-hidden bg-paper"
    >
      {/* Column of screenshots */}
      <div
        ref={column}
        className="absolute inset-x-0 top-0 mx-auto flex w-[min(88vw,760px)] flex-col gap-3 lg:w-[min(54vw,980px)]"
      >
        {projects.map((project, index) => (
          <a
            key={project.id}
            data-project-img
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`block aspect-video overflow-hidden rounded-2xl bg-ink/5 shadow-sm ring-1 ring-black/5 transition duration-500 ${
              active === index
                ? "scale-100 opacity-100"
                : "scale-[0.96] opacity-45"
            }`}
          >
            <img
              src={project.image}
              alt={project.name}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </a>
        ))}
      </div>

      {/* Soft fade at the top and bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-linear-to-b from-paper via-paper/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-linear-to-t from-paper to-transparent"
      />

      {/* Title + counter */}
      <h2 className="absolute inset-x-0 top-24 z-20 pt-2 text-center font-display text-[0.8rem] font-medium uppercase tracking-[0.25em]">
        Projects
      </h2>

      <div className="absolute left-6 top-24 z-20 font-display text-3xl font-light leading-none tabular-nums sm:left-8">
        <span ref={counter} className="inline-block text-ink">
          {pad(active + 1)}
        </span>
        <span className="text-mute"> / {pad(total)}</span>
      </div>

      {/* Project names (large screens) */}
      <ol className="absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2 lg:flex">
        {projects.map((project, index) => (
          <li key={project.id}>
            <button
              type="button"
              onClick={() => goTo(index)}
              aria-current={active === index ? "true" : undefined}
              className={`text-right text-lg font-medium transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${
                active === index
                  ? "translate-x-0 text-ink"
                  : "translate-x-2 text-mute/70 hover:text-ink/70"
              }`}
            >
              {project.name}
            </button>
          </li>
        ))}
      </ol>

      {/* Current name (small screens) */}
      <p className="absolute inset-x-0 bottom-8 z-20 px-6 text-center text-lg font-medium lg:hidden">
        {projects[active].name}
      </p>

      {/* Cursor pill */}
      <div
        ref={pill}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-30 flex size-20 items-center justify-center rounded-full bg-ink text-xs font-normal text-paper opacity-0"
      >
        Visit ↗
      </div>
    </section>
  )
}

export default ProjectSpotlight