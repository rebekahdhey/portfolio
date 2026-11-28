import type { MouseEvent, ReactNode } from "react"

interface ButtonProps {
  href: string
  variant?: "primary" | "link"
  external?: boolean
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void
  children: ReactNode
}

const variants = {
  primary:
    "rounded-full bg-ink px-6 py-3 text-sm font-normal text-paper transition duration-300 hover:bg-ink/80 active:scale-95",
  link: "group gap-1.5 text-sm font-normal text-ink transition-colors duration-300 hover:text-ink/60",
}

function Button({
  href,
  variant = "primary",
  external = false,
  onClick,
  children,
}: ButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${variants[variant]}`}
    >
      {children}
      {variant === "link" && (
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          ›
        </span>
      )}
    </a>
  )
}

export default Button