import { useRef } from "react"
import { gsap, useMotionGSAP } from "../lib/gsap"

type Variant = "wide" | "tall"

interface MockupGridProps {
  images: string[]
  variant?: Variant
  className?: string
}

const variants: Record<Variant, { grid: string; tile: string }> = {
  wide: {
    grid: "grid-cols-2",
    tile: "aspect-16/10 bg-white/5",
  },
  tall: {
    grid: "grid-cols-2 md:grid-cols-4",
    tile: "aspect-6/10 bg-ink/5",
  },
}

function MockupGrid({
  images,
  variant = "wide",
  className = "",
}: MockupGridProps) {
  const root = useRef<HTMLDivElement>(null)

  useMotionGSAP(() => {
    const tiles = gsap.utils.selector(root)("[data-tile]") as HTMLElement[]

    // Entrance: tiles rise in one after another
    gsap.from(tiles, {
      opacity: 0,
      y: 60,
      duration: 1,
      ease: "hop",
      stagger: 0.12,
      scrollTrigger: {
        trigger: root.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    })

    // Interactive tilt: only for real mice, never touch screens
    const hasMouse = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches
    if (!hasMouse) return

    const cleanups = tiles.map((tile) => {
      gsap.set(tile, { transformPerspective: 900 })

      const rotateX = gsap.quickTo(tile, "rotationX", {
        duration: 0.5,
        ease: "power3.out",
      })
      const rotateY = gsap.quickTo(tile, "rotationY", {
        duration: 0.5,
        ease: "power3.out",
      })

      const onMove = (e: PointerEvent) => {
        const box = tile.getBoundingClientRect()
        const px = (e.clientX - box.left) / box.width
        const py = (e.clientY - box.top) / box.height

        rotateY((px - 0.5) * 10)
        rotateX((0.5 - py) * 10)
        tile.style.setProperty("--mx", `${px * 100}%`)
        tile.style.setProperty("--my", `${py * 100}%`)
      }

      const onLeave = () => {
        rotateX(0)
        rotateY(0)
      }

      tile.addEventListener("pointermove", onMove)
      tile.addEventListener("pointerleave", onLeave)

      return () => {
        tile.removeEventListener("pointermove", onMove)
        tile.removeEventListener("pointerleave", onLeave)
      }
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, root)

  const styles = variants[variant]

  return (
    <div
      ref={root}
      className={`mx-auto grid gap-3 px-5 sm:gap-6 sm:px-8 ${styles.grid} ${className}`}
    >
      {images.map((src) => (
        <div
          key={src}
          data-tile
          className={`group relative overflow-hidden rounded-2xl will-change-transform sm:rounded-3xl ${styles.tile}`}
        >
          <img
            src={src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,0.22),transparent_55%)]"
          />
        </div>
      ))}
    </div>
  )
}

export default MockupGrid