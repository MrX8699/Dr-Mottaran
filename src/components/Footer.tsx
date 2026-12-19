'use client'

import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"
import { getTranslation } from "@/lib/translations"
import { localizedHref } from "@/lib/i18n"
import { areaKeys, locationKeys, pagePath } from "@/lib/routes"
import { site, formatAddress, mapsUrl } from "@/lib/site"
import { trackProps } from "@/lib/track"
import { HIDE_LOCATIONS } from "@/lib/hideLocations"

export function Footer() {
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  return (
    <footer className="bg-secondary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-2xl font-medium mb-4">{t('footer.name')}</h3>
            <p className="text-white/90">
              {t('footer.description')}
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li><Link href={localizedHref(language, "/about")} className="text-white/90 hover:text-white transition-colors">{t('nav.about')}</Link></li>
              <li><Link href={localizedHref(language, "/services")} className="text-white/90 hover:text-white transition-colors">{t('nav.services')}</Link></li>
              <li><Link href={localizedHref(language, "/approach")} className="text-white/90 hover:text-white transition-colors">{t('nav.approach')}</Link></li>
              <li><Link href={localizedHref(language, "/#contact")} className="text-white/90 hover:text-white transition-colors">{t('nav.contact')}</Link></li>
              {!HIDE_LOCATIONS && locationKeys.map((key) => (
                <li key={key}>
                  <Link href={pagePath(language, key)} className="text-white/90 hover:text-white transition-colors">{t(`landing.${key}.name`)}</Link>
                </li>
              ))}
              {!HIDE_LOCATIONS && areaKeys.map((key) => (
                <li key={key}>
                  <Link href={pagePath(language, key)} className="text-white/90 hover:text-white transition-colors">{t(`landing.${key}.name`)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.contact')}</h4>
            <address className="not-italic space-y-3 text-white/90">
              {!HIDE_LOCATIONS && site.locations.map((location) => (
                <p key={location.id}>
                  <a href={mapsUrl(location)} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" {...trackProps("directions", { place: "footer", studio: location.id })}>
                    {formatAddress(location)}
                  </a>
                </p>
              ))}
              <p>
                <a href={`tel:${site.phone}`} className="hover:text-white transition-colors" {...trackProps("phone", { place: "footer" })}>{site.phoneDisplay}</a>
              </p>
              {HIDE_LOCATIONS && (
                <p>
                  <a href={`mailto:${site.email}`} className="hover:text-white transition-colors break-words" {...trackProps("email", { place: "footer" })}>{site.email}</a>
                </p>
              )}
              <p>{t('contact.hours')}</p>
            </address>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.connect')}</h4>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/cn_motta_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/luca-mottaran-428050293/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/20 pt-8 flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-2 text-center text-white/90">
          <p>&copy; {new Date().getFullYear()} {t('footer.copyright')}</p>
          <Link href={pagePath(language, "privacy")} className="hover:text-white transition-colors">{t('footer.privacy')}</Link>
        </div>
      </div>
    </footer>
  )
}
