// Contact actions counted as Umami events, so the statistics show how many
// visits turn into a WhatsApp message, a call or a request for directions.
//
// Links carry `data-track="<event>"` and `data-track-<key>="<value>"`
// attributes (built by trackProps) and ClickTracking in Analytics.tsx sends
// them to Umami on click. Our own attribute names, not Umami's
// data-umami-event: Umami's handler cancels the click on same tab links and
// navigates after sending, which breaks the desktop "show the number" call
// button and the client side language switch. Nothing typed by the visitor is
// ever sent, only the event name and these fixed values.
//
// Events, as they appear in Umami (Events page):
//   whatsapp      a WhatsApp link (place: nav, hero, landing, cta)
//   contact-form  the contact form sent (it opens WhatsApp)
//   phone         the phone number tapped (place: hero, landing, contact, footer, privacy)
//   email         the email address tapped (place: contact, privacy)
//   directions    a Google Maps link (place, studio: a site.locations id)
//   booking       an online booking link such as Doctolib (place, studio)
//   language      the language switch (to: it or en)
export type TrackEvent = "whatsapp" | "contact-form" | "phone" | "email" | "directions" | "booking" | "language"

export type TrackData = Record<string, string>

declare global {
  interface Window {
    umami?: { track: (event: string, data?: TrackData) => void }
  }
}

export function trackProps(event: TrackEvent, data: TrackData = {}) {
  const props: Record<`data-${string}`, string> = { "data-track": event }
  for (const [key, value] of Object.entries(data)) props[`data-track-${key}`] = value
  return props
}

// For actions that are not a link click (the contact form). Does nothing when
// the Umami script is not loaded (local preview, blocked by the browser).
export function track(event: TrackEvent, data: TrackData = {}) {
  window.umami?.track(event, data)
}
