import type { Metadata } from "next"
import { SITE_URL, site } from "@/lib/site"
import type { Language } from "@/lib/i18n"
import { languageAlternates, pagePath, type PageKey } from "@/lib/routes"
import { HIDE_LOCATIONS, isHiddenPage, ogAltWithoutPlaces, seoWithoutPlaces } from "@/lib/hideLocations"

// `absolute` titles already contain the name and skip the root
// "%s | Dr. Luca Mottaran" template; the others get it appended.
const pages: Record<Language, Record<PageKey, { title: string; absolute?: boolean; description: string }>> = {
  it: {
    home: {
      title: "Dr. Luca Mottaran | Fisioterapista e Chinesiologo a Imola",
      absolute: true,
      description: "Dr. Luca Mottaran, fisioterapista e chinesiologo a Imola e Portomaggiore. Riabilitazione sportiva e post operatoria, terapia manuale e onde d'urto.",
    },
    about: {
      title: "Chi è il Dott. Luca Mottaran | Fisioterapista",
      absolute: true,
      description: "Il Dott. Luca Mottaran, fisioterapista, chinesiologo ed ex nuotatore agonista. Collabora con Imola Nuoto, International Imola e team di motorsport endurance.",
    },
    services: {
      title: "Fisioterapia a Imola e Portomaggiore | Dr. Luca Mottaran",
      absolute: true,
      description: "Riabilitazione ortopedica, terapia manuale, massaggio sportivo, rieducazione posturale, tecarterapia, laser Yag e onde d'urto a Imola e Portomaggiore.",
    },
    approach: {
      title: "Come lavoro: dalla valutazione al recupero",
      description: "Dalla prima visita al recupero: valutazione completa, trattamento personalizzato e monitoraggio dei progressi con il Dott. Luca Mottaran.",
    },
    privacy: {
      title: "Informativa privacy",
      description: "Come tratto i dati personali su drlucamottaran.it: nessun cookie, statistiche delle visite anonime, contatti solo tramite WhatsApp, email e telefono.",
    },
    imola: {
      title: "Fisioterapista a Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Fisioterapista e chinesiologo a Imola: fisioterapia sportiva, riabilitazione dopo un intervento, terapia manuale e onde d'urto. Prenota su WhatsApp o al telefono.",
    },
    portomaggiore: {
      title: "Fisioterapista a Portomaggiore e Gambulaga | Dr. Mottaran",
      absolute: true,
      description: "Fisioterapista a Portomaggiore, studio a Gambulaga: mal di schiena, cervicale, infortuni, riabilitazione dopo un intervento. Prenota su WhatsApp o al telefono.",
    },
    argenta: {
      title: "Fisioterapista vicino ad Argenta | Dr. Luca Mottaran",
      absolute: true,
      description: "Fisioterapista vicino ad Argenta: studio a Gambulaga di Portomaggiore (FE), Via Gambulaga Masi 104. Riabilitazione, terapia manuale e fisioterapia sportiva su appuntamento.",
    },
    ferrara: {
      title: "Fisioterapista vicino a Ferrara | Dr. Luca Mottaran",
      absolute: true,
      description: "Fisioterapista in provincia di Ferrara: studio a Gambulaga di Portomaggiore, Via Gambulaga Masi 104. Riabilitazione, terapia manuale e fisioterapia sportiva su appuntamento.",
    },
    sports: {
      title: "Fisioterapia sportiva a Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Fisioterapia sportiva a Imola e Portomaggiore: recupero dagli infortuni, ritorno allo sport, prevenzione e massaggio sportivo con il Dott. Luca Mottaran.",
    },
    postop: {
      title: "Riabilitazione post operatoria a Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Riabilitazione dopo protesi di anca, ginocchio e spalla, ricostruzione del crociato e della cuffia dei rotatori, a Imola e Portomaggiore.",
    },
    manual: {
      title: "Terapia manuale e ATM a Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Terapia manuale e manipolazione miofasciale per mal di schiena, cervicale, dolore alla mandibola (ATM) e mal di testa, a Imola e Portomaggiore.",
    },
    instrumental: {
      title: "Onde d'urto, tecarterapia e laser a Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Onde d'urto, tecarterapia, laser Yag ad alta potenza, ultrasuoni ed ecografia a Imola e Portomaggiore, sempre dentro un percorso di fisioterapia.",
    },
    kinesiology: {
      title: "Chinesiologo: postura ed esercizio terapeutico | Dr. Luca Mottaran",
      absolute: true,
      description: "Il Dott. Luca Mottaran è fisioterapista e chinesiologo: programmi di esercizi per postura, forza e controllo del movimento, durante la riabilitazione e dopo.",
    },
    massage: {
      title: "Massoterapia e massaggio sportivo | Dr. Luca Mottaran",
      absolute: true,
      description: "Massoterapia e massaggio sportivo prima e dopo la gara, per contratture e trigger point, con il Dott. Luca Mottaran, fisioterapista e massaggiatore di una società di nuoto agonistico.",
    },
  },
  en: {
    home: {
      title: "Dr. Luca Mottaran | Physiotherapist in Imola, Italy",
      absolute: true,
      description: "Dr. Luca Mottaran, physiotherapist in Imola, Italy. Sports and post surgical rehab, manual therapy and physio support for motorsport teams at the Imola circuit.",
    },
    about: {
      title: "About Dr. Luca Mottaran | Sports Physiotherapist",
      absolute: true,
      description: "Dr. Luca Mottaran, physiotherapist, kinesiologist and former competitive swimmer, working with Imola Nuoto, International Imola and endurance racing teams.",
    },
    services: {
      title: "Physiotherapy services in Imola",
      description: "Orthopedic rehabilitation, manual therapy, sports massage, postural rehabilitation, Tecar therapy, Yag laser and shockwave therapy in Imola, Italy.",
    },
    approach: {
      title: "How I work: from assessment to recovery",
      description: "From first visit to full recovery: thorough assessment, tailored treatment and ongoing progress checks with Dr. Luca Mottaran.",
    },
    privacy: {
      title: "Privacy policy",
      description: "How personal data is handled on drlucamottaran.it: no cookies, anonymous visit statistics, contact only through WhatsApp, email and phone.",
    },
    imola: {
      title: "Physiotherapist in Imola, Italy | Dr. Luca Mottaran",
      absolute: true,
      description: "Physiotherapist and kinesiologist in Imola, Italy: sports physiotherapy, rehab after surgery, manual therapy and shockwave therapy. Book on WhatsApp or by phone.",
    },
    portomaggiore: {
      title: "Physiotherapist in Portomaggiore and Gambulaga | Dr. Mottaran",
      absolute: true,
      description: "Physiotherapist in Portomaggiore, at the Gambulaga studio: back and neck pain, sports injuries and rehab after surgery. Book on WhatsApp or by phone.",
    },
    argenta: {
      title: "Physiotherapist near Argenta | Dr. Luca Mottaran",
      absolute: true,
      description: "Physiotherapist near Argenta: studio in Gambulaga, Portomaggiore (Ferrara), at Via Gambulaga Masi 104. Rehabilitation, manual therapy and sports physiotherapy by appointment.",
    },
    ferrara: {
      title: "Physiotherapist near Ferrara | Dr. Luca Mottaran",
      absolute: true,
      description: "Physiotherapist in the province of Ferrara: studio in Gambulaga, Portomaggiore, at Via Gambulaga Masi 104. Rehabilitation, manual therapy and sports physiotherapy by appointment.",
    },
    sports: {
      title: "Sports physiotherapy in Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Sports physiotherapy in Imola: injury recovery, return to sport, injury prevention and sports massage, including support for teams at the Imola circuit.",
    },
    postop: {
      title: "Rehabilitation after surgery in Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Rehabilitation after hip, knee and shoulder replacement, ACL reconstruction and rotator cuff repair, in Imola and Portomaggiore, Italy.",
    },
    manual: {
      title: "Manual therapy and TMJ treatment in Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Manual therapy and myofascial manipulation for back and neck pain, jaw pain (TMJ) and headaches, in Imola and Portomaggiore, Italy.",
    },
    instrumental: {
      title: "Shockwave, Tecar and laser therapy in Imola | Dr. Luca Mottaran",
      absolute: true,
      description: "Shockwave therapy, Tecar therapy, high power Yag laser and ultrasound in Imola and Portomaggiore, always as part of a physiotherapy plan.",
    },
    kinesiology: {
      title: "Kinesiologist: posture and exercise therapy | Dr. Luca Mottaran",
      absolute: true,
      description: "Dr. Luca Mottaran is a physiotherapist and kinesiologist: exercise programmes for posture, strength and movement control, during rehabilitation and afterwards.",
    },
    massage: {
      title: "Massage therapy and sports massage | Dr. Luca Mottaran",
      absolute: true,
      description: "Massage therapy and sports massage before and after competition, for muscle knots and trigger points, with Dr. Luca Mottaran, physiotherapist and massage therapist for a competitive swimming club.",
    },
  },
}

const ogLocale: Record<Language, string> = { it: "it_IT", en: "en_US" }

const ogAlt: Record<Language, string> = {
  it: "Dr. Luca Mottaran, fisioterapista e chinesiologo a Imola e Portomaggiore",
  en: "Dr. Luca Mottaran, physiotherapist and kinesiologist in Imola and Portomaggiore",
}

export function ogImage(lang: Language) {
  return { url: site.ogImage[lang], width: 1200, height: 630, alt: HIDE_LOCATIONS ? ogAltWithoutPlaces[lang] : ogAlt[lang] }
}

// Shared by both root layouts ("/" Italian, "/en" English).
// Temporary: titles without towns while locations are hidden (src/lib/hideLocations.ts)
const pageText = (lang: Language, page: PageKey) => (HIDE_LOCATIONS && seoWithoutPlaces[lang][page]) || pages[lang][page]

export function rootMetadata(lang: Language): Metadata {
  const { title, description } = pageText(lang, "home")
  return {
    metadataBase: new URL(SITE_URL),
    // Pages set their own title/description via pageMetadata(); these
    // defaults only apply to routes without one (e.g. the 404 page).
    title: { default: title, template: "%s | Dr. Luca Mottaran" },
    description,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[lang],
      images: [ogImage(lang)],
    },
  }
}

export function pageMetadata(lang: Language, page: PageKey): Metadata {
  // Hidden town pages only redirect to the home page: keep them out of search.
  if (isHiddenPage(page)) return { title: site.name, robots: { index: false, follow: true } }

  const { title, absolute, description } = pageText(lang, page)
  const path = pagePath(lang, page)

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path, languages: languageAlternates(page) },
    // Next replaces (does not merge) the parent's openGraph object, so the
    // shared fields are repeated here rather than relying on the root layout.
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: ogLocale[lang],
      url: path,
      title,
      description,
      images: [ogImage(lang)],
    },
  }
}
