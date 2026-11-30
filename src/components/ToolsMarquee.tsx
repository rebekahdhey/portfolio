import { useRef } from "react"
import { tools } from "../data/tools"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { gsap, ScrollTrigger, useMotionGSAP } from "../lib/gsap"

const BASE_SPEED = 70 // pixels per second
const COPIES = 3

function Track({ items }: { items: string[] }) {
  return (
    <ul data-track className="flex w-max items-center will-change-transform">
      {Array.from({ length: COPIES }, () => items)
        .flat()
        .map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= items.length}
            className="flex items-center"
          >
            <span className="px-6 font-display text-[clamp(2.5rem,7vw,6rem)] font-extralight leading-tight tracking-tight text-ink/20 transition-colors duration-300 hover:text-ink sm:px-10">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-ink/15"
            />
          </li>
        ))}
    </ul>
  )
}

function ToolsMarquee() {
  const root = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useMotionGSAP(() => {
    const rootEl = root.current
    if (!rootEl) return

    const rows = gsap.utils.selector(root)("[data-row]") as HTMLElement[]

    const lines = rows.map((row, index) => {
      const track = row.querySelector("[data-track]") as HTMLElement
      return {
        track,
        dir: index % 2 === 0 ? -1 : 1,
        x: 0,
        period: 0,
        setX: gsap.quickSetter(track, "x", "px") as (value: number) => void,
        setSkew: gsap.quickSetter(row, "skewX", "deg") as (
          value: number,
        ) => void,
      }
    })

    // One "period" is the width of a single copy of the words
    const measure = () => {
      lines.forEach((line) => {
        line.period = line.track.scrollWidth / COPIES
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    lines.forEach((line) => observer.observe(line.track))

    // Scroll speed feeds the marquee
    let velocity = 0
    let boost = 0
    let slow = 1
    let slowTarget = 1

    const trigger = ScrollTrigger.create({
      trigger: rootEl,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        velocity = self.getVelocity()
      },
    })

    const tick = (_time: number, deltaTime: number) => {
      const dt = deltaTime / 1000

      velocity *= 0.9
      boost += (gsap.utils.clamp(-6, 6, velocity / 350) - boost) * 0.12
      slow += (slowTarget - slow) * 0.1

      lines.forEach((line) => {
        if (!line.period) return

        const step = line.dir * BASE_SPEED * (1 + boost) * slow * dt
        line.x = gsap.utils.wrap(-line.period, 0, line.x + step)
        line.setX(line.x)
        line.setSkew(gsap.utils.clamp(-8, 8, -boost * 1.2))
      })
    }
    gsap.ticker.add(tick)

    // Hover (mouse only): slow down to a gentle drift
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") slowTarget = 0.12
    }
    const onLeave = () => {
      slowTarget = 1
    }
    rootEl.addEventListener("pointerenter", onEnter)
    rootEl.addEventListener("pointerleave", onLeave)

    return () => {
      gsap.ticker.remove(tick)
      trigger.kill()
      observer.disconnect()
      rootEl.removeEventListener("pointerenter", onEnter)
      rootEl.removeEventListener("pointerleave", onLeave)
    }
  }, root)

  return (
    <section
      ref={root}
      aria-label="Tools"
      className="overflow-hidden bg-paper py-14 text-ink sm:py-20"
    >
      <h2 className="mb-8 text-center text-[0.7rem] font-normal uppercase tracking-[0.25em] text-mute">
        Tools I reach for
      </h2>

      {reduced ? (
        <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2 px-6">
          {tools.flat().map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-ink/15 px-4 py-1.5 text-sm"
            >
              {tool}
            </li>
          ))}
        </ul>
      ) : (
        <>
          <div className="flex flex-col gap-2 sm:gap-4">
            {tools.map((items, index) => (
              <div key={index} data-row className="overflow-hidden">
                <Track items={items} />
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-[0.7rem] uppercase tracking-[0.2em] text-mute/80">
            Scroll to speed up · Hover to slow down
          </p>
        </>
      )}
    </section>
  )
}

export default ToolsMarquee