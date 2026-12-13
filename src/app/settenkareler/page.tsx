"use client";

import { motion } from 'framer-motion';
import { useState } from 'react';
import Header from '../components/Header';
import CreativeFlowSection from '../components/CreativeFlowSection';
import Footer from '../components/Footer';
import Link from 'next/link';

const gallerySlogans = [
  "Sinema Filmi",
  "Dizi",
  "Yapımcılık",
  "Ortak Yapım",
  "Uygulayıcı Yapımcılık",
  "Prodüksiyon Hizmetleri",
  "Reklam Filmi",
  "Post-Prodüksiyon"
];

const SettenKarelerPage = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Yalnızca çalışan Bunny CDN (villaqrmenu.b-cdn.net) set kareleri (1-63)
  const setImages = Array.from({ length: 63 }, (_, i) => ({
    src: `https://villaqrmenu.b-cdn.net/nora/norasettenkareler/nora_yap%C4%B1m_settenkareler-${i + 1}.webp`,
    title: `Set Karesi #${i + 1}`,
    alt: `Yeni Prodüksiyon kamera arkası set karesi ${i + 1}`
  }));

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === 0 ? setImages.length - 1 : selectedIndex - 1);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === setImages.length - 1 ? 0 : selectedIndex + 1);
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Header />

      <div className="relative z-10">
        {/* Hero Bölümü */}
        <section className="relative pt-24 pb-16 lg:pt-44 lg:pb-28 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-212.webp"
              alt="Yeni Prodüksiyon kamera arkası set görüntüsü, İstanbul"
              className="w-full h-full object-cover filter grayscale"
            />
            <div className="absolute inset-0 bg-black/80" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl pt-8 lg:pt-16 mx-0 lg:mx-auto"
            >
              <div className="flex items-center gap-6 mb-6">
                <span className="uppercase tracking-[0.22em] text-sm text-white/80">KAMERA ARKASI</span>
                <span className="h-px w-28 bg-white/40" />
              </div>

              <h1 className="font-extrabold text-white leading-[1.03] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-poppins">
                Hazırlıktan çekime, setlerimizden kareler.
              </h1>

              <p className="mt-8 max-w-3xl text-white/80 text-base md:text-lg lg:text-xl leading-relaxed font-light">
                Sinema filmi, dizi ve reklam projelerimizin ön prodüksiyon, set kurulumu ve çekim süreçlerinden seçili kamera arkası görüntüleri.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="px-7 py-3.5 rounded-md border border-white/30 text-white hover:bg-white hover:text-black transition-colors font-medium"
                >
                  Neler Yapıyoruz
                </Link>
                <Link
                  href="/contact"
                  className="px-7 py-3.5 rounded-md bg-white text-black font-semibold hover:bg-white/90 transition-colors"
                >
                  Proje Başlat
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Kayan Şerit */}
        <div className="pb-2 lg:pb-3 bg-black">
          <CreativeFlowSection
            duration={45}
            className="py-0"
            noBg={true}
            slogans={gallerySlogans}
          />
        </div>

        {/* Galeri Bölümü */}
        <section className="relative py-16 lg:py-24 overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
            <div className="text-left lg:text-center mb-14 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Setten Kareler
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-white/75 max-w-3xl lg:mx-auto leading-relaxed font-light">
                Projelerimizin hazırlık ve çekim aşamalarından seçili fotoğraflar.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {setImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="group relative overflow-hidden rounded-xl bg-zinc-900 aspect-[4/3] border border-white/10 hover:border-white/30 transition-all duration-300 text-left"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-sm font-medium">{image.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Büyütme Modalı */}
        {selectedIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Kapat"
                onClick={() => setSelectedIndex(null)}
                className="absolute -top-12 right-0 text-white text-2xl hover:text-white/70 transition-colors w-10 h-10 bg-white/10 rounded-full flex items-center justify-center"
              >
                ×
              </button>

              <button
                type="button"
                aria-label="Önceki kare"
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/70 border border-white/25 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                aria-label="Sonraki kare"
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/70 border border-white/25 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <div className="relative overflow-hidden rounded-2xl bg-zinc-950 border border-white/15">
                <img
                  src={setImages[selectedIndex].src}
                  alt={setImages[selectedIndex].alt}
                  className="w-full max-h-[78vh] object-contain bg-black"
                />
                <div className="px-6 py-4 bg-black/80 border-t border-white/10 flex items-center justify-between">
                  <span className="text-white font-semibold">{setImages[selectedIndex].title}</span>
                  <span className="text-white/55 text-sm">
                    {selectedIndex + 1} / {setImages.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default SettenKarelerPage;
