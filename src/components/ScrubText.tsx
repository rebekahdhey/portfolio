import { useRef } from "react"
import type { ReactNode } from "react"
import { gsap, useMotionGSAP } from "../lib/gsap"

interface ScrubTextProps {
  children: ReactNode
  className?: string
}

function ScrubText({ children, className = "" }: ScrubTextProps) {
  const root = useRef<HTMLParagraphElement>(null)

  useMotionGSAP(() => {
    const reveal = gsap.utils.selector(root)("[data-reveal]")

    gsap.fromTo(
      reveal,
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top 75%",
          end: "bottom 50%",
          scrub: 1,
        },
      },
    )
  }, root)

  return (
    <p 
      ref={root}
      className={`relative ${className}`}
    >
      <span className="block text-paper/25">{children}</span>
      <span
        data-reveal
        aria-hidden="true"
        className="absolute inset-0 block text-paper"
      >
        {children}
      </span>
    </p>
  )
} 

export default ScrubText