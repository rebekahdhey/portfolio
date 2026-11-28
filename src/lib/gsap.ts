import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { CustomEase } from "gsap/CustomEase"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"
import type { RefObject } from "react"

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, CustomEase, SplitText)

CustomEase.create("hop", "0.85, 0, 0.15, 1")

const NO_REDUCED_MOTION = "(prefers-reduced-motion: no-preference)"

function useMotionGSAP(
  setup: () => void | (() => void),
  scope: RefObject<HTMLElement | null>,
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, setup)
      return () => mm.revert()
    },
    { scope },
  )
}

export { gsap, ScrollTrigger, SplitText, useGSAP, useMotionGSAP }