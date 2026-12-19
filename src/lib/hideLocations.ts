import type { Language } from "@/lib/i18n"
import type { LandingKey } from "@/lib/routes"

// TEMPORARY SWITCH (December 2026): hides every studio, town and street
// address from the site, including the page source and the JavaScript the
// browser downloads. The switch itself is one line in next.config.js:
//   NEXT_PUBLIC_HIDE_LOCATIONS: "true"
// It is a build setting (not a constant here) so the build can drop the
// hidden data completely instead of only not showing it.
//
// While it is on:
// - the "Dove ricevo" blocks (home, location sidebars, footer, privacy
//   policy) and the Google Maps and Doctolib links are not shown;
// - /imola/, /portomaggiore/, /argenta/ and /ferrara/ send visitors to the
//   home page, are left out of the sitemap and of the footer links;
// - the structured data carries no studios or addresses;
// - the texts and page titles below replace the ones that name a place or a
//   club with a town in its name (the originals stay untouched in
//   placeTranslations.ts and seo.ts);
// - the Doctolib profile (its URL names the town) is left out.
//
// - the share images (public/og.jpg, og-en.jpg) are copies without the
//   "Imola · Portomaggiore" line; the originals are kept, not published, in
//   hidden-locations/.
//
// To bring everything back:
// 1. set NEXT_PUBLIC_HIDE_LOCATIONS to "false" in next.config.js;
// 2. copy hidden-locations/og.jpg and og-en.jpg back over public/;
// 3. release. Nothing else needs to change.
export const HIDE_LOCATIONS = process.env.NEXT_PUBLIC_HIDE_LOCATIONS === "true"

// Pages about a town. Hidden while the switch is on.
export const placePages: LandingKey[] = ["imola", "portomaggiore", "argenta", "ferrara"]

export const isHiddenPage = (page: string) => HIDE_LOCATIONS && (placePages as string[]).includes(page)

// Replacement copy for the keys in placeTranslations.ts that are still shown.
export const textWithoutPlaces: Record<Language, Record<string, string>> = {
  it: {
    "hero.title": "Fisioterapista e Chinesiologo",
    "services.sports.description":
      "Programmi di recupero specializzati per atleti per tornare in sicurezza allo sport, prevenire ricadute e migliorare le prestazioni atletiche. Disponibile anche per team e piloti di motorsport.",
    "footer.description":
      "Fisioterapista e Chinesiologo. Seguo atleti, persone in fase di recupero da un infortunio e pazienti di ogni età.",
    "aboutPage.experience.motorsports.description":
      "Fisioterapista per team di motorsport di endurance, incluso lavoro con piloti in gara alla prestigiosa 24 Ore di Le Mans. Specializzato nella gestione delle esigenze fisiche uniche delle gare di lunga distanza. Disponibile per team e piloti in pista.",
    "servicesPage.subtitle":
      "Fisioterapia e chinesiologia per atleti e persone in fase di recupero da un infortunio.",
    "landing.sports.intro":
      "Recupero dagli infortuni, ritorno allo sport e prevenzione. Per chi gareggia e per chi si allena per passione.",
    "landing.sports.experience.p2":
      "Seguo anche team di motorsport di endurance, compresi i piloti in gara alla 24 Ore di Le Mans del Mondiale Endurance FIM. Sono disponibile per team e piloti in pista.",
    "landing.postop.intro":
      "Un percorso guidato per recuperare movimento, forza e autonomia dopo un intervento o un trauma, per pazienti di ogni età.",
    "landing.manual.intro":
      "Tecniche manuali per ridurre il dolore e ritrovare il movimento, dalla schiena e dal collo fino alla mandibola.",
    "landing.instrumental.intro":
      "Terapie strumentali che uso quando possono aiutare, sempre insieme alla terapia manuale e all'esercizio, mai al loro posto.",
    "privacy.external.p1":
      "Nel sito trovi link a Instagram e a LinkedIn. Nessuno di questi servizi viene caricato nelle pagine: non ci sono mappe incorporate, pulsanti social o contenuti di terzi. Se clicchi uno di questi link lasci il sito, e da quel momento vale l'informativa del servizio che apri.",
    "images.portrait": "Ritratto del Dott. Luca Mottaran, fisioterapista",
    "aboutPage.experience.swimming.title": "Nuoto agonistico",
    "aboutPage.experience.swimming.description":
      "Massaggiatore e fisioterapista ufficiale di una società di nuoto agonistico, lavorando direttamente con gli atleti olimpici Federico Poggio e Simone Cerasuolo.",
    "aboutPage.experience.basketball.title": "Basket",
    "aboutPage.experience.basketball.description":
      "Fisioterapista di una squadra di basket, con prevenzione degli infortuni, riabilitazione e ottimizzazione delle prestazioni.",
    "aboutPage.collaborations.swimming": "Nuoto agonistico",
    "aboutPage.collaborations.swimteam": "Basket",
    "landing.sports.experience.p1":
      "Sono stato nuotatore agonista specializzato nel dorso, quindi conosco dall'interno allenamenti, carichi e gare. Oggi sono massaggiatore e fisioterapista di una società di nuoto agonistico, dove lavoro con gli atleti olimpici Federico Poggio e Simone Cerasuolo, e fisioterapista di una squadra di basket.",
  },
  en: {
    "hero.title": "Physiotherapist and Kinesiologist",
    "services.sports.description":
      "Specialized recovery programs for athletes to safely return to sport, avoid new injuries, and enhance athletic performance. Also available for motorsport teams and drivers.",
    "footer.description":
      "Physiotherapist and Kinesiologist. I work with athletes, people recovering from an injury, and patients of every age.",
    "aboutPage.experience.motorsports.description":
      "Physiotherapist for endurance motorsports teams, including work with drivers competing at the prestigious 24 Hours of Le Mans. Specialized in managing the unique physical demands of long distance racing. Available for teams and drivers on track.",
    "servicesPage.subtitle": "Physiotherapy and kinesiology for athletes and people recovering from an injury.",
    "landing.sports.intro":
      "Injury recovery, return to sport and injury prevention, for competitive athletes and for people who train for the love of it.",
    "landing.sports.experience.p2":
      "I also work with endurance motorsport teams, including riders racing at the 24 Hours of Le Mans in the FIM Endurance World Championship. I am available for teams and drivers on track.",
    "landing.postop.intro":
      "A guided plan to recover movement, strength and independence after surgery or an injury, for patients of every age.",
    "landing.manual.intro":
      "Hands on techniques to reduce pain and restore movement, from the back and neck to the jaw.",
    "landing.instrumental.intro":
      "Instrumental therapies I use when they can help, always together with manual therapy and exercise, never instead of them.",
    "privacy.external.p1":
      "The site links to Instagram and to LinkedIn. None of these services is loaded inside the site's pages: there are no embedded maps, social buttons or third party content. If you click one of these links you leave the site, and the privacy policy of the service you open applies from then on.",
    "images.portrait": "Portrait of Dr. Luca Mottaran, physiotherapist",
    "aboutPage.experience.swimming.title": "Competitive swimming",
    "aboutPage.experience.swimming.description":
      "Official masseur and physiotherapist for a competitive swimming club, working directly with Olympic athletes Federico Poggio and Simone Cerasuolo.",
    "aboutPage.experience.basketball.title": "Basketball",
    "aboutPage.experience.basketball.description":
      "Team physiotherapist for a basketball team, providing injury prevention, rehabilitation, and performance optimization services.",
    "aboutPage.collaborations.swimming": "Competitive swimming",
    "aboutPage.collaborations.swimteam": "Basketball",
    "landing.sports.experience.p1":
      "I was a competitive backstroke swimmer, so I know training loads and race days from the inside. Today I am the masseur and physiotherapist for a competitive swimming club, where I work with Olympic athletes Federico Poggio and Simone Cerasuolo, and the team physiotherapist for a basketball team.",
  },
}

// Replacement page titles and descriptions for seo.ts entries that name a town.
type SeoText = { title: string; absolute?: boolean; description: string }

export const seoWithoutPlaces: Record<Language, Partial<Record<string, SeoText>>> = {
  it: {
    home: {
      title: "Dr. Luca Mottaran | Fisioterapista e Chinesiologo",
      absolute: true,
      description: "Dr. Luca Mottaran, fisioterapista e chinesiologo. Riabilitazione sportiva e post operatoria, terapia manuale e onde d'urto.",
    },
    about: {
      title: "Chi è il Dott. Luca Mottaran | Fisioterapista",
      absolute: true,
      description: "Il Dott. Luca Mottaran, fisioterapista, chinesiologo ed ex nuotatore agonista. Collabora con società sportive e team di motorsport endurance.",
    },
    services: {
      title: "Fisioterapia | Dr. Luca Mottaran",
      absolute: true,
      description: "Riabilitazione ortopedica, terapia manuale, massaggio sportivo, rieducazione posturale, tecarterapia, laser Yag e onde d'urto.",
    },
    sports: {
      title: "Fisioterapia sportiva | Dr. Luca Mottaran",
      absolute: true,
      description: "Fisioterapia sportiva: recupero dagli infortuni, ritorno allo sport, prevenzione e massaggio sportivo con il Dott. Luca Mottaran.",
    },
    postop: {
      title: "Riabilitazione post operatoria | Dr. Luca Mottaran",
      absolute: true,
      description: "Riabilitazione dopo protesi di anca, ginocchio e spalla, ricostruzione del crociato e della cuffia dei rotatori.",
    },
    manual: {
      title: "Terapia manuale e ATM | Dr. Luca Mottaran",
      absolute: true,
      description: "Terapia manuale e manipolazione miofasciale per mal di schiena, cervicale, dolore alla mandibola (ATM) e mal di testa.",
    },
    instrumental: {
      title: "Onde d'urto, tecarterapia e laser | Dr. Luca Mottaran",
      absolute: true,
      description: "Onde d'urto, tecarterapia, laser Yag ad alta potenza, ultrasuoni ed ecografia, sempre dentro un percorso di fisioterapia.",
    },
  },
  en: {
    home: {
      title: "Dr. Luca Mottaran | Physiotherapist and Kinesiologist",
      absolute: true,
      description: "Dr. Luca Mottaran, physiotherapist and kinesiologist. Sports and post surgical rehab, manual therapy and physio support for motorsport teams.",
    },
    about: {
      title: "About Dr. Luca Mottaran | Sports Physiotherapist",
      absolute: true,
      description: "Dr. Luca Mottaran, physiotherapist, kinesiologist and former competitive swimmer, working with sports clubs and endurance racing teams.",
    },
    services: {
      title: "Physiotherapy services",
      description: "Orthopedic rehabilitation, manual therapy, sports massage, postural rehabilitation, Tecar therapy, Yag laser and shockwave therapy.",
    },
    sports: {
      title: "Sports physiotherapy | Dr. Luca Mottaran",
      absolute: true,
      description: "Sports physiotherapy: injury recovery, return to sport, injury prevention and sports massage, including support for motorsport teams.",
    },
    postop: {
      title: "Rehabilitation after surgery | Dr. Luca Mottaran",
      absolute: true,
      description: "Rehabilitation after hip, knee and shoulder replacement, ACL reconstruction and rotator cuff repair.",
    },
    manual: {
      title: "Manual therapy and TMJ treatment | Dr. Luca Mottaran",
      absolute: true,
      description: "Manual therapy and myofascial manipulation for back and neck pain, jaw pain (TMJ) and headaches.",
    },
    instrumental: {
      title: "Shockwave, Tecar and laser therapy | Dr. Luca Mottaran",
      absolute: true,
      description: "Shockwave therapy, Tecar therapy, high power Yag laser and ultrasound, always as part of a physiotherapy plan.",
    },
  },
}

export const ogAltWithoutPlaces: Record<Language, string> = {
  it: "Dr. Luca Mottaran, fisioterapista e chinesiologo",
  en: "Dr. Luca Mottaran, physiotherapist and kinesiologist",
}
