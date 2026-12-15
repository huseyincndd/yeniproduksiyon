'use client'

import HeroSection from './components/HeroSection'
import IconGridSection from './components/IconGridSection'
import AboutSection from './components/AboutSection'
// import ServicesSectionNew from './components/ServicesSectionNew' // Geçici olarak gizlendi
import CreativeFlowSection from './components/CreativeFlowSection'
import StatsSection from './components/StatsSection'
// import ImageSliderSection from './components/ImageSliderSection' // Geçici olarak gizlendi
import ChannelLogoSlider from './components/ChannelLogoSlider'
import SettenKareler2Section from './components/SettenKareler2Section'
import Footer from './components/Footer'

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "name": "YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ",
    "alternateName": "Yeni Prodüksiyon",
    "url": "https://yeniproduksiyon.com.tr",
    "logo": "https://yeniproduksiyon.com.tr/images/yeni-produksiyon-logo.png",
    "image": "https://yeniproduksiyon.com.tr/images/og-image.png",
    "description": "Yeni Prodüksiyon, İstanbul merkezli film, dizi, reklam ve dijital içerik yapım şirketi.",
    "foundingDate": "2019",
    "areaServed": ["TR", "İstanbul"],
    "knowsAbout": [
      "Sinema Filmi Yapımcılığı",
      "Dizi Yapımcılığı",
      "Uygulayıcı Yapımcılık",
      "Line Production Turkey",
      "Reklam Filmi Yapımı",
      "Post-Prodüksiyon Koordinasyonu",
      "Ortak Yapım"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "MERDİVENKÖY MAH. DİKYOL SK. B BLOK NO:2 İÇ KAPI NO:179",
      "addressLocality": "KADIKÖY",
      "addressRegion": "İSTANBUL",
      "addressCountry": "TR"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "info@yeniproduksiyon.com.tr",
      "availableLanguage": "Turkish"
    },
    "services": [
      {
        "@type": "Service",
        "name": "Sinema",
        "description": "Uzun metraj film geliştirme ve yapımı."
      },
      {
        "@type": "Service",
        "name": "Dizi",
        "description": "Televizyon ve dijital platform dizileri."
      },
      {
        "@type": "Service",
        "name": "Reklam",
        "description": "Markalar ve ajanslar için reklam filmi prodüksiyonu."
      },
      {
        "@type": "Service",
        "name": "Dijital",
        "description": "Markalı içerik ve dijital mecralar için yapımlar."
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <main className="relative">
        <HeroSection />

        {/* Main Content Sections */}
        <section className="relative bg-black">
          <div className="relative z-10">
            <IconGridSection noBg />
          </div>
          <div className="relative z-10">
            <AboutSection noBg />
          </div>
          {/* Seçili Projeler — geçici olarak gizlendi
          <div className="relative z-10" id="secili-projeler">
            <ServicesSectionNew noBg />
          </div>
          */}
          <div className="relative z-10">
            <CreativeFlowSection noBg />
          </div>
          <div className="relative z-10">
            <StatsSection noBg />
          </div>
          {/* Kayan Reklam Görselleri — geçici olarak gizlendi
          <div className="relative z-10">
            <ImageSliderSection noBg />
          </div>
          */}
          <div className="relative z-10">
            <ChannelLogoSlider noBg />
          </div>
        </section>

        {/* Behind the Scenes Section */}
        <section id="kamera-arkasi" className="relative bg-black">
          <div className="relative z-10">
            <SettenKareler2Section noBg />
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
