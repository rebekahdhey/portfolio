import type Lenis from "lenis"
import { gsap } from "./gsap"

let instance: Lenis | null = null

export function setLenis(lenis: Lenis | null) {
  instance = lenis
}

export function scrollToTarget(target: string | HTMLElement | number) {
  if (instance) {
    instance.scrollTo(target, {
      duration: 1.2,
      easing: gsap.parseEase("hop"),
    })
    return
  }

  // No Lenis (reduced motion): fall back to a normal jump
  if (typeof target === "number") {
    window.scrollTo({ top: target })
  } else {
    const el =
      typeof target === "string" ? document.querySelector(target) : target
    el?.scrollIntoView()
  }
}