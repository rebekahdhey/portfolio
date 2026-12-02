import { useEffect, useState } from "react"

function formatTime(timeZone: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(new Date())
}

export function useLocalTime(timeZone: string) {
  const [time, setTime] = useState(() => formatTime(timeZone))

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatTime(timeZone)), 15_000)
    return () => window.clearInterval(id)
  }, [timeZone])

  return time
}