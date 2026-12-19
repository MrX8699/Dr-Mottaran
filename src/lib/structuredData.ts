import { SITE_URL, site, mapsUrl } from "@/lib/site"
import { localizedHref, type Language } from "@/lib/i18n"
import { pagePath } from "@/lib/routes"
import { HIDE_LOCATIONS } from "@/lib/hideLocations"

// Every value here must match something visible on the site (Google's
// structured data guidelines). No ratings, reviews or awards.
export const ids = {
  website: `${SITE_URL}/#website`,
  person: `${SITE_URL}/#luca-mottaran`,
  location: (id: string) => `${SITE_URL}/#studio-${id}`,
}

const jobTitle: Record<Language, string> = {
  it: "Fisioterapista e Chinesiologo",
  en: "Physiotherapist and Kinesiologist",
}

const knowsAbout: Record<Language, string[]> = {
  it: ["Fisioterapia sportiva", "Riabilitazione ortopedica e post operatoria", "Terapia manuale", "Massaggio sportivo", "Rieducazione posturale", "Chinesiologia"],
  en: ["Sports physiotherapy", "Orthopedic and post surgical rehabilitation", "Manual therapy", "Sports massage", "Postural rehabilitation", "Kinesiology"],
}

const byAppointment: Record<Language, string> = {
  it: "Solo su appuntamento.",
  en: "By appointment only.",
}

const inLanguage: Record<Language, string> = { it: "it-IT", en: "en" }

export function siteGraph(lang: Language) {
  const website = {
    "@type": "WebSite",
    "@id": ids.website,
    url: `${SITE_URL}/`,
    name: site.name,
    alternateName: ["Dott. Luca Mottaran", "Luca Mottaran Fisioterapista"],
    inLanguage: [inLanguage.it, inLanguage.en],
    publisher: { "@id": ids.person },
  }

  const person = {
    "@type": "Person",
    "@id": ids.person,
    name: site.personName,
    honorificPrefix: "Dott.",
    alternateName: site.alternateNames,
    jobTitle: jobTitle[lang],
    url: `${SITE_URL}/about/`,
    image: `${SITE_URL}${site.portrait}`,
    telephone: site.phone,
    email: site.email,
    knowsAbout: knowsAbout[lang],
    // Temporary: no studios, and no Doctolib profile (its URL names the town)
    // while locations are hidden (src/lib/hideLocations.ts).
    sameAs: HIDE_LOCATIONS ? site.sameAs.filter((url) => !url.includes("doctolib")) : site.sameAs,
    ...(HIDE_LOCATIONS ? {} : { worksFor: site.locations.map((location) => ({ "@id": ids.location(location.id) })) }),
  }

  const locations = (HIDE_LOCATIONS ? [] : site.locations).map((location) => ({
    "@type": "Physiotherapy",
    "@id": ids.location(location.id),
    name: `${site.name} (${location.label})`,
    description: `${jobTitle[lang]}. ${byAppointment[lang]}`,
    // The town's page (/imola/, /portomaggiore/)
    url: `${SITE_URL}${pagePath(lang, location.page)}`,
    image: `${SITE_URL}${site.portrait}`,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.venue ? `${location.venue}, ${location.streetAddress}` : location.streetAddress,
      postalCode: location.postalCode,
      addressLocality: location.locality,
      addressRegion: location.region,
      addressCountry: location.country,
    },
    hasMap: mapsUrl(location),
    areaServed: (location.areaServed as readonly string[]).map((name) => ({ "@type": "City", name })),
    // Only where site.hours is Luca's own schedule, not a host centre's.
    ...(location.ownHours && {
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    }),
    employee: { "@id": ids.person },
    // The studio's Google Maps listing, when it has one, tells Google that
    // the listing and this page are the same practice.
    sameAs: location.googleMaps ? [...site.sameAs, location.googleMaps.url] : site.sameAs,
  }))

  return {
    "@context": "https://schema.org",
    "@graph": [website, person, ...locations],
  }
}

// Matches the visible breadcrumb on the landing pages. Paths are site
// relative, as returned by pagePath() and localizedHref().
export function breadcrumbGraph(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

// Marks the about page as the page that is about Luca Mottaran.
export function profilePageGraph(lang: Language, title: string) {
  const url = `${SITE_URL}${localizedHref(lang, "/about/")}`
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name: title,
    inLanguage: inLanguage[lang],
    isPartOf: { "@id": ids.website },
    mainEntity: { "@id": ids.person },
  }
}
