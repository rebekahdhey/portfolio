import type Lenis from "lenis"
import { gsap, ScrollTrigger } from "./gsap"

let instance: Lenis | null = null
let locked = false

export function setLenis(lenis: Lenis | null) {
  instance = lenis
  if (lenis && locked) lenis.stop()
}

export function lockScroll() {
  locked = true
  document.documentElement.classList.add("loading")
  instance?.stop()
}

export function unlockScroll() {
  locked = false
  document.documentElement.classList.remove("loading")
  instance?.start()
  ScrollTrigger.refresh()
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