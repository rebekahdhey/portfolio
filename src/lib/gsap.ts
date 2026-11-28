import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { CustomEase } from "gsap/CustomEase"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, CustomEase, SplitText)

CustomEase.create("hop", "0.85, 0, 0.15, 1")

export { gsap, ScrollTrigger, SplitText, useGSAP }