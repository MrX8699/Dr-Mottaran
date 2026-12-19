// Single source of truth for the practice's identity, contact details and
// the public site URL. Metadata, sitemap, structured data and contact blocks
// should read from here so name, address and phone never drift apart.
//
// The URL comes from NEXT_PUBLIC_SITE_URL so moving to another domain
// (see public/CNAME) is a one-line change. No trailing slash.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://drlucamottaran.it").replace(/\/+$/, "")

// Every place where Luca sees patients. `page` is the location page that
// describes it (/imola/ covers both Imola addresses). Keep name, address
// and hours identical to the Google Business Profile and Doctolib, or
// Google trusts the listing less.
const studios = [
  {
    id: "imola",
    page: "imola",
    label: "Imola, Via Banfi",
    // A named centre that hosts the studio, shown before the street.
    venue: null,
    streetAddress: "Via Banfi 42",
    postalCode: "40026",
    locality: "Imola",
    region: "BO",
    country: "IT",
    // Towns named on the studio's pages (structured data areaServed).
    areaServed: ["Imola"],
    // Whether site.hours (every day, by appointment) applies here.
    ownHours: true,
    // No Google Business Profile for this studio yet.
    googleMaps: null,
    // Online booking page for this address, if there is one.
    booking: null,
  },
  {
    // Poliambulatorio Selice 102, where Luca's Doctolib profile takes
    // bookings. The centre has its own opening hours, not Luca's, so no
    // hours are published for this address.
    id: "imola-selice",
    page: "imola",
    label: "Imola, Via Saragat",
    venue: "Poliambulatorio Selice 102",
    streetAddress: "Via G. Saragat 1",
    postalCode: "40026",
    locality: "Imola",
    region: "BO",
    country: "IT",
    areaServed: ["Imola"],
    ownHours: false,
    googleMaps: null,
    booking: { name: "Doctolib", url: "https://www.doctolib.it/fisioterapista/imola/luca-mottaran" },
  },
  {
    id: "portomaggiore",
    page: "portomaggiore",
    label: "Gambulaga, Portomaggiore",
    venue: null,
    streetAddress: "Via Gambulaga Masi 104",
    postalCode: "44015",
    locality: "Portomaggiore",
    region: "FE",
    country: "IT",
    areaServed: ["Portomaggiore", "Argenta", "Ostellato", "Ferrara"],
    ownHours: true,
    // Luca's Google Business Profile for this studio. `url` is the stable
    // listing link (cid = the listing's place id); directions links and
    // structured data point at it. `reviewUrl` opens Google's "write a
    // review" form for the listing.
    googleMaps: {
      url: "https://www.google.com/maps?cid=2640465595987840174",
      reviewUrl: "https://g.page/r/Ca7MfkJ40aQkEBE/review",
    },
    booking: null,
  },
] as const

export const site = {
  name: "Dr. Luca Mottaran",
  personName: "Luca Mottaran",
  alternateNames: ["Dott. Luca Mottaran", "Dottor Luca Mottaran", "Dr. Luca Mottaran"],
  phone: "+393661459269",
  phoneDisplay: "+39 366 145 9269",
  email: "lucamottaran99@gmail.com",
  portrait: "/images/luca-mottaran-fisioterapista.jpg",
  // 1200x630 share cards, generated from the portrait.
  ogImage: { it: "/og.jpg", en: "/og-en.jpg" },
  // The Doctolib profile is left out while locations are hidden (its URL
  // names the town; see src/lib/hideLocations.ts).
  sameAs: [
    "https://www.instagram.com/cn_motta_/",
    "https://www.linkedin.com/in/luca-mottaran-428050293/",
    ...(process.env.NEXT_PUBLIC_HIDE_LOCATIONS === "true" ? [] : ["https://www.doctolib.it/fisioterapista/imola/luca-mottaran"]),
  ],
  // Every place where Luca sees patients (studios, below). Empty while
  // locations are hidden: the check is written out in full so the build
  // leaves the addresses out of the site entirely (src/lib/hideLocations.ts).
  locations: (process.env.NEXT_PUBLIC_HIDE_LOCATIONS === "true" ? [] : studios) as typeof studios,
  // Every day, by appointment only.
  hours: { opens: "08:00", closes: "18:00" },
  // Cookieless visit statistics (Umami Cloud, EU data region). The script is
  // only added to the pages when websiteId is set, and it only counts visits
  // on the domains listed, so `npm run dev` on localhost is never counted.
  // The privacy policy describes this ("privacy.analytics." in
  // translations.ts): keep the two in step.
  analytics: {
    scriptSrc: "https://cloud.umami.is/script.js",
    websiteId: "8aa61fa5-a22a-49c4-8c62-97cbbf65aa3c",
    domains: "drlucamottaran.it",
  },
} as const

export type Location = (typeof site.locations)[number]

// "Via Banfi 42, 40026 Imola (BO)", or with the centre first:
// "Poliambulatorio Selice 102, Via G. Saragat 1, 40026 Imola (BO)"
export function formatAddress(location: Location) {
  const street = `${location.streetAddress}, ${location.postalCode} ${location.locality} (${location.region})`
  return location.venue ? `${location.venue}, ${street}` : street
}

// The studio's Google Maps listing when it has one (reviews, hours, photos),
// otherwise a search for the exact street address rather than just the town.
export function mapsUrl(location: Location) {
  if (location.googleMaps) return location.googleMaps.url
  const query = `${location.venue ? `${location.venue}, ` : ""}${location.streetAddress}, ${location.postalCode} ${location.locality} ${location.region}, Italia`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
