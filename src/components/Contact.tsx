import { useEffect, useRef, useState } from "react"
import { contact } from "../data/contact"
import { useLocalTime } from "../hooks/useLocalTime"
import { gsap, useMotionGSAP } from "../lib/gsap"
import { scrollToTarget } from "../lib/scroll"

function Contact() {
  const root = useRef<HTMLElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const [copied, setCopied] = useState(false)
  const time = useLocalTime(contact.timeZone)

  useEffect(() => {
    return () => window.clearTimeout(timer.current)
  }, [])

  // Entrance: the email rises letter by letter, the rest fades up
  useMotionGSAP(() => {
    const q = gsap.utils.selector(root)

    gsap.from(q("[data-char]"), {
      yPercent: 110,
      duration: 0.9,
      ease: "hop",
      stagger: 0.025,
      scrollTrigger: {
        trigger: q("[data-email]")[0],
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    })

    gsap.from(q("[data-fade]"), {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: "hop",
      stagger: 0.1,
      scrollTrigger: {
        trigger: root.current,
        start: "top 55%",
        toggleActions: "play none none reverse",
      },
    })
  }, root)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard not available (e.g. insecure context): open the mail app instead
      window.location.href = `mailto:${contact.email}`
    }
  }

  const linkClass =
    "group inline-flex items-center gap-1 text-sm text-mute transition-colors duration-300 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"

  return (
    <section
      id="contact"
      ref={root}
      className="flex min-h-[85svh] flex-col bg-night px-6 pb-8 pt-28 text-paper sm:pt-40"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center">
        <div className="flex flex-col items-center border-b border-white/15 pb-16 text-center sm:pb-20">
          <p
            data-fade
            className="text-[0.8rem] font-normal uppercase tracking-[0.08em] text-mute"
          >
            {contact.label}
          </p>

          <a
            data-email
            href={`mailto:${contact.email}`}
            aria-label={`Email ${contact.email}`}
            className="relative mt-6 inline-block whitespace-nowrap font-display text-[clamp(1.2rem,6vw,4.5rem)] font-light tracking-[-0.01em] transition-colors duration-500 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:text-[#a9c2cf] hover:after:origin-left hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-paper"
          >
            <span
              aria-hidden="true"
              className="-mt-[0.12em] -mb-[0.12em] block overflow-hidden py-[0.12em]"
            >
              {Array.from(contact.email).map((char, index) => (
                <span key={index} data-char className="inline-block">
                  {char}
                </span>
              ))}
            </span>
          </a>

          <div data-fade className="mt-9">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full border border-white/20 px-5 py-2 text-sm text-paper/80 transition duration-300 hover:border-white/50 hover:text-paper active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
            >
              <span aria-live="polite">
                {copied ? "Copied ✓" : "Copy email"}
              </span>
            </button>
          </div>

          <div
            data-fade
            className="mt-16 flex w-full flex-col items-center justify-between gap-8 sm:flex-row"
          >
            <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3">
              {contact.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {social.label}
                    <span
                      aria-hidden="true"
                      className="text-xs opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="text-center text-xs font-light leading-relaxed text-mute sm:text-right">
              <p>
                Based in {contact.location} · {time}
              </p>
              <p className="mt-1 inline-flex items-center gap-2">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                {contact.availability}
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-3 pt-6 text-[0.7rem] font-light text-mute sm:flex-row">
        <p>
          © {new Date().getFullYear()} {contact.name}. All rights reserved.
        </p>
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="group inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
        >
          Back to top
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
          >
            ↑
          </span>
        </button>
      </footer>
    </section>
  )
}

export default Contact