import { useRef } from "react"
import Button from "./Button"
import { heroContent } from "../data/hero"
import { gsap, useGSAP } from "../lib/gsap"
import { lockScroll, scrollToTarget, unlockScroll } from "../lib/scroll"

const FULL = "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
const COLLAPSED = "polygon(0 0, 100% 0, 100% 0%, 0% 0%)"

const fanBase =
  "aspect-5/7 w-[20vw] overflow-hidden rounded-[1.75rem] min-[1001px]:w-[10vw]"

function Hero() {
  const root = useRef<HTMLElement>(null)
  const slot = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        lockScroll()

        const rootEl = root.current!
        const slotEl = slot.current!
        const fanRow = q("[data-fan-row]")
        const overlay = q("[data-overlay]")
        const overlayWords = q("[data-overlay-words]")
        const counterEl = q("[data-counter]")[0]
        const fan = q("[data-fan]")
        const sideFan = q("[data-fan-side]")
        const heroFan = q("[data-fan-hero]")
        const mockup = q("[data-mockup]")
        const portrait = q("[data-portrait]")
        const nameWords = q("[data-word]")
        const profession = q("[data-profession]")
        const tagline = q("[data-tagline]")
        const cta = q("[data-cta]")

        // Starting states
        gsap.set(fan, { yPercent: 50, scale: 0.5, opacity: 0 })
        gsap.set([...overlay, ...sideFan], { clipPath: FULL })
        gsap.set(overlayWords, { y: "2rem" })
        gsap.set(nameWords, { yPercent: 110 })
        gsap.set([...profession, ...tagline, ...cta], { opacity: 0, y: 16 })
        gsap.set(portrait, { opacity: 0 })

        // Where is the portrait slot right now? (measured when needed)
        const slotBox = () => {
          const s = slotEl.getBoundingClientRect()
          const r = rootEl.getBoundingClientRect()
          return {
            x: s.left + s.width / 2 - r.left,
            y: s.top + s.height / 2 - r.top,
            w: s.width,
          }
        }

        // Swap the animated image for the real portrait in the layout
        const handoff = () => {
          gsap.set(portrait, { opacity: 1 })
          gsap.set(fanRow, { display: "none" })
        }

        // 1. Counter
        const counter = { value: 0 }
        gsap.timeline({ delay: 0.5 }).to(counter, {
          value: 100,
          duration: 3.6,
          ease: "power2.out",
          onUpdate: () => {
            counterEl.textContent = String(Math.floor(counter.value))
          },
        })

        // 2. Rotating words, top left
        gsap
          .timeline({ delay: 0.75, defaults: { ease: "hop" } })
          .to(overlayWords, { y: 0, duration: 0.75 })
          .to(overlayWords, { y: "-2rem", duration: 0.75, delay: 0.75 })
          .to(overlayWords, { y: "-4rem", duration: 0.75, delay: 0.75 })

        // 3. The reveal
        gsap
          .timeline({
            delay: 0.5,
            defaults: { ease: "hop" },
            onComplete: unlockScroll,
          })
          .to(fan, { yPercent: 0, opacity: 1, stagger: 0.05, duration: 1 })
          .to(fanRow, { gap: "0.75vw", duration: 1, delay: 0.5 })
          .to(fan, { scale: 1, duration: 1 }, "<")
          .to(sideFan, { clipPath: COLLAPSED, duration: 1, stagger: 0.1 })
          .to(overlay, { clipPath: COLLAPSED, duration: 1 }, "-=0.5")
          .to(
            fanRow,
            {
              left: () => slotBox().x,
              top: () => slotBox().y,
              gap: 0,
              duration: 1,
            },
            "-=0.5",
          )
          .to(sideFan, { width: 0, duration: 1 }, "<")
          .to(heroFan, { width: () => slotBox().w, duration: 1 }, "<")
          .to(mockup, { yPercent: -100, duration: 1 }, "-=0.2")
          .call(handoff)
          .to(
            nameWords,
            { yPercent: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" },
            "-=0.5",
          )
          .to(profession, { opacity: 1, y: 0, duration: 0.75 }, "-=0.25")
          .to(tagline, { opacity: 1, y: 0, duration: 0.75 }, "-=0.45")
          .to(cta, { opacity: 1, y: 0, duration: 0.75, stagger: 0.1 }, "-=0.45")
      })

      // Reduced motion: skip the show, go straight to the finished page
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-overlay], [data-fan-row]"), { display: "none" })
        unlockScroll()
      })

      return () => {
        mm.revert()
        unlockScroll()
      }
    },
    { scope: root },
  )

  const nameWords = heroContent.name.split(" ")
  const [leftA, leftB, rightA, rightB] = heroContent.sideImages

  return (
    <section
      id="home"
      ref={root}
      className="relative isolate flex min-h-svh flex-col items-center justify-center gap-10 overflow-hidden bg-paper px-7 pb-16 pt-28 text-center min-[901px]:grid min-[901px]:h-svh min-[901px]:grid-cols-[45vw_1fr] min-[901px]:gap-0 min-[901px]:p-0 min-[901px]:text-left"
    >
      {/* Loader overlay */}
      <div data-overlay aria-hidden="true" className="absolute inset-0 z-10 bg-night">
        <div className="absolute left-6 top-6 h-8 overflow-hidden sm:left-8 sm:top-8">
          <div data-overlay-words className="flex flex-col">
            {heroContent.overlayWords.map((word) => (
              <p
                key={word}
                className="flex h-8 items-center text-[0.8rem] uppercase tracking-[0.08em] text-paper"
              >
                {word}
              </p>
            ))}
          </div>
        </div>

        <span
          data-counter
          className="absolute bottom-6 right-6 font-display text-6xl font-extralight leading-none text-paper sm:bottom-8 sm:right-8"
        >
          0
        </span>
      </div>

      {/* The fan of images that glides onto the slot */}
      <div
        data-fan-row
        aria-hidden="true"
        className="absolute left-1/2 top-[50svh] z-20 flex w-max -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-[2.5vw] min-[1001px]:gap-[10vw]"
      >
        {[leftA, leftB].map((src) => (
          <div key={src} data-fan data-fan-side className={fanBase}>
            <img src={src} alt="" className="h-full w-full object-cover" />
          </div>
        ))}

        <div data-fan data-fan-hero className={`relative ${fanBase}`}>
          <img
            src={heroContent.portrait}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <img
            data-mockup
            src={heroContent.mockup}
            alt=""
            className="absolute inset-0 z-10 h-full w-full object-cover"
          />
        </div>

        {[rightA, rightB].map((src) => (
          <div key={src} data-fan data-fan-side className={fanBase}>
            <img src={src} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      {/* Final layout: portrait slot */}
      <div className="flex items-center justify-center">
        <div
          ref={slot}
          className="relative aspect-5/7 w-[58vw] max-w-[280px] min-[901px]:w-[22vw] min-[901px]:max-w-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,29,31,0.16)_0%,rgba(29,29,31,0.06)_55%,transparent_72%)] blur-3xl"
          />
          <div
            data-portrait
            className="h-full w-full overflow-hidden rounded-[1.75rem]"
          >
            <img
              src={heroContent.portrait}
              alt="Portrait of Rebekah Tañag"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Final layout: text */}
      <div className="flex flex-col items-center min-[901px]:items-start min-[901px]:pr-[5vw]">
        <h1
          aria-label={heroContent.name}
          className="flex flex-wrap justify-center gap-x-[0.28em] font-display text-[8vw] font-light uppercase leading-[0.95] tracking-[0.01em] sm:text-[6vw] min-[901px]:justify-start min-[901px]:text-[4.2vw]"
        >
          {nameWords.map((word) => (
            <span
              key={word}
              aria-hidden="true"
              className="-mt-[0.12em] -mb-[0.12em] inline-block overflow-hidden py-[0.12em]"
            >
              <span data-word className="inline-block">
                {word}
              </span>
            </span>
          ))}
        </h1>

        <p
          data-profession
          className="mt-4 text-sm font-normal uppercase tracking-[0.08em] min-[901px]:mt-5 min-[901px]:text-base"
        >
          {heroContent.profession}
        </p>

        <p
          data-tagline
          className="mt-6 max-w-md text-lg leading-snug text-ink/60 min-[901px]:mt-7 min-[901px]:text-xl"
        >
          {heroContent.tagline}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 min-[901px]:justify-start">
          <div data-cta>
            <Button
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget("#projects")
              }}
            >
              View my projects
            </Button>
          </div>
          <div data-cta>
            <Button
              href="#contact"
              variant="link"
              onClick={(e) => {
                e.preventDefault()
                scrollToTarget("#contact")
              }}
            >
              Get in touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero