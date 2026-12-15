'use client'

import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "@/contexts/LanguageContext"
import { getTranslation } from "@/lib/translations"
import { localizedHref } from "@/lib/i18n"
import { Nav } from "@/components/Nav"
import { Footer } from "@/components/Footer"
import { withBasePath } from "@/lib/basePath"
import { whatsappUrl } from "@/lib/whatsapp"
import { trackProps } from "@/lib/track"

export function AboutContent() {
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  return (
    <div className="min-h-screen">
      <Nav active="about" />

      <main>

      {/* Hero Section with background image */}
      <section
        className="relative overflow-hidden pt-32 pb-12"
        style={{ minHeight: '32vh' }}
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={withBasePath("/images/dorso2.webp")}
            alt=""
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40 z-10" />
        </div>

        <div className="relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-white mb-4">{t('aboutPage.title')}</h1>
              <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto">
                {t('aboutPage.subtitle')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">{t('aboutPage.journey.title')}</h2>
              <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
                <p>{t('aboutPage.journey.p1')}</p>
                <p>{t('aboutPage.journey.p2')}</p>
                <p>{t('aboutPage.journey.p3')}</p>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-md">
                <Image
                  src={withBasePath("/images/luca-mottaran-fisioterapista.jpg")}
                  alt={t('images.portrait')}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Athletic Background */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-6">{t('aboutPage.athletic.title')}</h2>
            <h3 className="text-xl font-semibold text-foreground mb-3">{t('aboutPage.athletic.heading')}</h3>
            <p className="text-lg text-foreground/80 leading-relaxed mb-4">{t('aboutPage.athletic.p1')}</p>
            <p className="text-lg text-foreground/80 leading-relaxed">{t('aboutPage.athletic.p2')}</p>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="py-12 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-8 max-w-2xl">{t('aboutPage.experience.title')}</h2>

          <div className="grid md:grid-cols-3 gap-8 md:divide-x md:divide-white/15">
            <div className="md:pr-8">
              <h3 className="text-lg font-semibold mb-2 text-white">{t('aboutPage.experience.motorsports.title')}</h3>
              <p className="text-white/90 text-sm leading-relaxed">{t('aboutPage.experience.motorsports.description')}</p>
            </div>

            <div className="md:px-8">
              <h3 className="text-lg font-semibold mb-2 text-white">{t('aboutPage.experience.swimming.title')}</h3>
              <p className="text-white/90 text-sm leading-relaxed">{t('aboutPage.experience.swimming.description')}</p>
            </div>

            <div className="md:pl-8">
              <h3 className="text-lg font-semibold mb-2 text-white">{t('aboutPage.experience.basketball.title')}</h3>
              <p className="text-white/90 text-sm leading-relaxed">{t('aboutPage.experience.basketball.description')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Holistic Approach */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-4">{t('aboutPage.holistic.title')}</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">{t('aboutPage.holistic.description')}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-10">
            <div className="border-t border-border pt-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">{t('aboutPage.holistic.assessment.title')}</h3>
              <p className="text-foreground/75 leading-relaxed mb-4 text-sm">{t('aboutPage.holistic.assessment.description')}</p>
              <ul className="space-y-2 text-foreground/70 text-sm list-disc list-inside marker:text-primary/50">
                <li>{t('aboutPage.holistic.assessment.item1')}</li>
                <li>{t('aboutPage.holistic.assessment.item2')}</li>
                <li>{t('aboutPage.holistic.assessment.item3')}</li>
              </ul>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">{t('aboutPage.holistic.treatment.title')}</h3>
              <p className="text-foreground/75 leading-relaxed mb-4 text-sm">{t('aboutPage.holistic.treatment.description')}</p>
              <ul className="space-y-2 text-foreground/70 text-sm list-disc list-inside marker:text-primary/50">
                <li>{t('aboutPage.holistic.treatment.item1')}</li>
                <li>{t('aboutPage.holistic.treatment.item2')}</li>
                <li>{t('aboutPage.holistic.treatment.item3')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Collaborations Gallery */}
      <section className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-8">{t('aboutPage.collaborations.title')}</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Photo 1 - Le Mans / Motorsport */}
            <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group">
              <Image
                src={withBasePath("/images/Calia_Derapata.jpg")}
                alt={t('aboutPage.collaborations.lemans')}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-lg">{t('aboutPage.collaborations.lemans')}</h3>
                <p className="text-white/90 text-sm">{t('aboutPage.collaborations.lemans.subtitle')}</p>
              </div>
            </div>

            {/* Photo 2 - Swimming / Imola Nuoto */}
            <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group">
              <Image
                src={withBasePath("/images/Poggio Podio.jpeg")}
                alt={t('aboutPage.collaborations.swimming')}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-lg">{t('aboutPage.collaborations.swimming')}</h3>
                <p className="text-white/90 text-sm">{t('aboutPage.collaborations.swimming.subtitle')}</p>
              </div>
            </div>

            {/* Photo 3 - International Basket Imola */}
            <div className="relative h-64 rounded-xl overflow-hidden shadow-lg group" style={{ containerType: 'inline-size' }}>
              {/* Portrait photo (399x501): hair top sits at 30.33% of the rendered width,
                  so this keeps the head ~5mm below the card top at any card width,
                  clamped so the image never leaves a gap at the top or bottom. */}
              <Image
                src={withBasePath("/images/luca-mottaran-international.jpg")}
                alt={t('aboutPage.collaborations.swimteam')}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: 'center min(0px, max(calc(5mm - 30.33cqw), calc(16rem - 125.56cqw)))' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-bold text-lg">{t('aboutPage.collaborations.swimteam')}</h3>
                <p className="text-white/90 text-sm">{t('aboutPage.collaborations.swimteam.subtitle')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

  {/* CTA Section */}
  <section className="py-12 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-medium mb-6 text-foreground">{t('aboutPage.cta.title')}</h2>
          <p className="text-lg text-foreground/75 mb-8">{t('aboutPage.cta.subtitle')}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              {...trackProps("whatsapp", { place: "cta" })}
              className="inline-flex items-center justify-center gap-3 bg-[#188741] hover:brightness-95 text-white px-8 py-3 rounded-md font-medium transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              {t('aboutPage.cta.whatsapp')}
            </a>
            <Link
              href={localizedHref(language, "/#contact")}
              className="inline-flex items-center justify-center gap-3 bg-transparent hover:bg-primary/5 text-primary px-8 py-3 rounded-md font-medium border border-primary transition-colors"
            >
              {t('aboutPage.cta.book')}
            </Link>
          </div>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  )
}
