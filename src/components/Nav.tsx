'use client'

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/LanguageContext"
import { getTranslation } from "@/lib/translations"
import { localizedHref } from "@/lib/i18n"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import { getWhatsAppMessage, whatsappUrl } from "@/lib/whatsapp"
import { trackProps } from "@/lib/track"

type NavLink = "about" | "services" | "approach"

const NAV_HEIGHT = 80 // px, matches the h-20 bar height

const links: { key: NavLink; href: string; label: string }[] = [
  { key: "about", href: "/about", label: "nav.about" },
  { key: "services", href: "/services", label: "nav.services" },
  { key: "approach", href: "/approach", label: "nav.approach" },
]

export function Nav({ active }: { active?: NavLink }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const [hoverReveal, setHoverReveal] = useState(false)
  const [focusReveal, setFocusReveal] = useState(false)
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)
  // Keep the bar visible while the mobile dropdown is open so its links
  // don't vanish mid-tap, and while it holds keyboard focus so tabbing into
  // it never lands on an off-screen link; otherwise it hides on scroll,
  // leaving just the floating "Prenota Appuntamento" button reachable.
  const navVisible = atTop || hoverReveal || focusReveal || mobileMenuOpen

  useEffect(() => {
    const handleScroll = () => setAtTop(window.scrollY <= 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const inZone = e.clientY <= NAV_HEIGHT
      setHoverReveal((prev) => (prev === inZone ? prev : inZone))
    }
    const handleMouseLeaveWindow = () => setHoverReveal(false)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeaveWindow)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeaveWindow)
    }
  }, [])

  const linkClass = (key: NavLink) =>
    active === key
      ? "text-primary font-semibold"
      : "text-foreground hover:text-primary transition-colors"

  const whatsappHref = whatsappUrl(getWhatsAppMessage(t))

  return (
    <>
      <nav
        className={`fixed top-0 w-full bg-background/95 backdrop-blur-sm shadow-sm z-50 transition-transform duration-300 ${
          navVisible ? "translate-y-0" : "-translate-y-full"
        }`}
        onFocus={() => setFocusReveal(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusReveal(false)
        }}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="flex justify-between items-center h-20">
            {/* Brand, not a heading: each page has its own single H1 */}
            <Link href={localizedHref(language, "/")} className="flex items-center font-serif text-2xl font-medium text-primary">
              Dr. Luca Mottaran
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              {links.map(({ key, href, label }) => (
                <Link key={key} href={localizedHref(language, href)} className={linkClass(key)}>{t(label)}</Link>
              ))}
              <Link href={localizedHref(language, "/#contact")} className="text-foreground hover:text-primary transition-colors">{t('nav.contact')}</Link>
              <LanguageSwitcher />
              <Button asChild className="bg-primary text-primary-foreground hover:brightness-95">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" {...trackProps("whatsapp", { place: "nav" })}>{t('nav.book')}</a>
              </Button>
            </div>
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={t('nav.menu')}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          {mobileMenuOpen && (
            <div id="mobile-menu" className="md:hidden pb-4 space-y-3">
              {links.map(({ key, href, label }) => (
                <Link
                  key={key}
                  href={localizedHref(language, href)}
                  className={`block ${linkClass(key)}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(label)}
                </Link>
              ))}
              <Link
                href={localizedHref(language, "/#contact")}
                className="block text-foreground hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.contact')}
              </Link>
              <div className="pt-2">
                <LanguageSwitcher />
              </div>
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" {...trackProps("whatsapp", { place: "nav" })}>{t('nav.book')}</a>
              </Button>
            </div>
          )}
        </div>
      </nav>
      {/* While the bar is visible this duplicate is hidden, so it also leaves the tab order */}
      <Button
        asChild
        className={`fixed top-4 right-4 z-50 bg-primary text-primary-foreground hover:brightness-95 shadow-lg transition-opacity duration-300 ${
          navVisible ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
        }`}
      >
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          {...trackProps("whatsapp", { place: "nav" })}
          tabIndex={navVisible ? -1 : undefined}
          aria-hidden={navVisible ? true : undefined}
        >
          {t('nav.book')}
        </a>
      </Button>
    </>
  )
}
