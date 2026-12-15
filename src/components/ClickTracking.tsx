'use client'

import { useEffect } from "react"
import type { TrackData } from "@/lib/track"

// Sends a click on any element with data-track (see src/lib/track.ts) to
// Umami as an event. Listens on the document, so it also covers links
// rendered by server components, and it never cancels or delays the click.
export function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest("[data-track]") : null
      const event = el?.getAttribute("data-track")
      if (!el || !event || !window.umami) return
      const data: TrackData = {}
      for (const { name, value } of Array.from(el.attributes)) {
        if (name.startsWith("data-track-")) data[name.slice("data-track-".length)] = value
      }
      window.umami.track(event, data)
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  return null
}
