import { useRef } from "react"
import { gsap, useGSAP } from "../lib/gsap"

interface ServicesRevealProps {
  image: string
}

function ServicesReveal({ image }: ServicesRevealProps) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const strips = gsap.utils.selector(root)("[data-strip]")
      const [top, middle, bottom] = strips
      const mm = gsap.matchMedia()

      mm.add(
        {
          compact: "(max-width: 1000px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { compact, reduce } = ctx.conditions as Record<string, boolean>

          if (reduce) {
            gsap.set([top, bottom], { display: "none" })
            return
          }

          const minScale = compact ? 0.3 : 0.1

          gsap.fromTo(
            [top, bottom],
            { xPercent: 100 },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "top top",
                scrub: 1,
              },
            },
          )
          gsap.fromTo(
            middle,
            { xPercent: -100 },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "top top",
                scrub: 1,
              },
            },
          )

          // 2. Pinned: converge, then shrink away
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: root.current,
                start: "top top",
                end: () => `+=${window.innerHeight * 2}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            })
            .to(top, { yPercent: 100, duration: 1 }, 0)
            .to(bottom, { yPercent: -100, duration: 1 }, 0)
            .to(strips, { scale: minScale, duration: 1 }, 1)
        },
      )

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="relative flex h-svh flex-col items-center justify-center overflow-hidden bg-night"
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          data-strip
          aria-hidden={i !== 1}
          className={`flex h-[33.334svh] w-full items-center justify-center bg-night px-8 will-change-transform ${
            i === 1 ? "relative z-10" : ""
          }`}
        >
          <img
            src={image}
            alt={i === 1 ? "What I do" : ""}
            className="h-full w-auto max-w-full object-contain"
          />
        </div>
      ))}
    </div>
  )
}

export default ServicesReveal