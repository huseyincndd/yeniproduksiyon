"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const AboutSectionNew = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Demo ofis fotoğrafları (8 kare - yayın öncesi kendi sunucuya taşınacak)
  const officeImages = [
    { src: 'https://villaqrmenu.b-cdn.net/nora/noraofisadres/fortis_film_ofis_1.webp', alt: 'Yeni Prodüksiyon Kadıköy ofis toplantı alanı' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noraofisadres/fortis_film_ofis_2.webp', alt: 'Yeni Prodüksiyon senaryo ve proje geliştirme odası' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noraofisadres/fortis_film_ofis_3.webp', alt: 'Yeni Prodüksiyon prodüksiyon planlama masası' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noraofisadres/fortis_film_ofis_4.webp', alt: 'Yeni Prodüksiyon ofis çalışma alanı, İstanbul' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noraofisadres/fortis_film_ofis_5.webp', alt: 'Yeni Prodüksiyon ortak yapım görüşme alanı' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noraofisadres/fortis_film_ofis_6.webp', alt: 'Yeni Prodüksiyon ön prodüksiyon ve bütçe planlama alanı' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noraofisadres/fortis_film_ofis_7.webp', alt: 'Yeni Prodüksiyon kurgu ve değerlendirme alanı' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noraofisadres/fortis_film_ofis_8.webp', alt: 'Yeni Prodüksiyon Kadıköy ofisinden görünüm' }
  ];

  const scrollToImage = (index: number) => {
    const container = sliderRef.current;
    const imageElement = imageRefs.current[index];
    if (!container || !imageElement) return;

    imageElement.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    setCurrentIndex(index);
  };

  const handleManualScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const scrollLeft = target.scrollLeft;

    let nearestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    for (let i = 0; i < imageRefs.current.length; i++) {
      const el = imageRefs.current[i];
      if (!el) continue;
      const distance = Math.abs(el.offsetLeft - scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIndex = i;
      }
    }
    setCurrentIndex(nearestIndex);
  };

  const nextSlide = () => {
    const newIndex = currentIndex === officeImages.length - 1 ? 0 : currentIndex + 1;
    scrollToImage(newIndex);
  };

  const prevSlide = () => {
    const newIndex = currentIndex === 0 ? officeImages.length - 1 : currentIndex - 1;
    scrollToImage(newIndex);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        prevSlide();
      } else if (event.key === 'ArrowRight') {
        nextSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  // 7. Rakamlarla Yeni Prodüksiyon (sayaç animasyonu yok)
  const stats = [
    { number: "2019", label: "Kuruluş", sublabel: "İstanbul" },
    { number: "15+", label: "Yıllık Ekip Deneyimi", sublabel: "Sinema, dizi ve reklam" },
    { number: "Sinema & Dizi", label: "Yapım ve Ortak Yapım", sublabel: "Geliştirmeden yayına" },
    { number: "Ulusal & Uluslararası", label: "Uygulayıcı Yapımcılık", sublabel: "Türkiye geneli prodüksiyon" }
  ];

  // 5. Yeni Prodüksiyon Uzmanlık Alanları
  const expertise = [
    {
      title: "Dizi Yapımcılığı",
      description: "Televizyon kanalları ve dijital platformlar için dizi geliştiriyor ve yapımcılığını üstleniyoruz. Proje dosyasından sezon bütçesine, çekim planından bölüm teslimine kadar süreci yapımcı olarak yönetiyoruz.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Sinema Filmi Yapımcılığı",
      description: "Uzun metraj filmleri geliştirme aşamasından vizyona kadar yapımcı olarak üretiyoruz. Finansman yapısını kuruyor, ortak yapım ve destek başvurularını hazırlıyor; çekimden sinema gösterimi için DCP teslimine kadar süreci yürütüyoruz.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" strokeWidth={1.75} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 9h18M8 4l-2 5M14 4l-2 5" />
        </svg>
      )
    },
    {
      title: "Uygulayıcı Yapımcılık",
      description: "Türkiye'de çekim yapacak ulusal ve uluslararası yapımlar için uygulayıcı yapımcılık (line production): yerel bütçe, ekip, lokasyon, çekim izinleri, ekipman ve set yönetimi. Yaratıcı kararlar projenin sahibinde kalır, çekimin Türkiye'deki yükünü biz taşırız.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
        </svg>
      )
    },
    {
      title: "Prodüksiyon Hizmetleri",
      description: "Projenin yalnızca bir bölümü için destek: ön prodüksiyon, lokasyon ve izin, teknik ekip ve ekipman organizasyonu, set yönetimi ya da post-prodüksiyon koordinasyonu.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    }
  ];

  // 8. Neler Yapıyoruz (Orijinaldeki gibi ortalanmış yuvarlak ikonlu 7 kalem)
  const whatWeDoList = [
    {
      title: "Dizi Yapımcılığı",
      description: "Televizyon ve dijital platform dizilerinin geliştirilmesi ve yapımı.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Sinema Filmi Yapımcılığı",
      description: "Uzun metraj filmlerin geliştirilmesi, finansmanı ve yapımı.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" strokeWidth={1.75} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 9h18M8 4l-2 5M14 4l-2 5" />
        </svg>
      )
    },
    {
      title: "Reklam Filmi Yapımı",
      description: "Markalar ve reklam ajansları için televizyon ve sinema reklam filmleri.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      )
    },
    {
      title: "Ortak Yapım",
      description: "Yerli ve yabancı yapım şirketleriyle ortak yapım sinema filmi ve dizi projeleri.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      title: "Post-Prodüksiyon Koordinasyonu",
      description: "Kurgu, renk, ses, görsel efekt ve kalite kontrol süreçlerinin yönetimi.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Proje ve Senaryo Geliştirme",
      description: "Fikir, tretman, senaryo ve yayıncıya sunulacak proje dosyası.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "Uygulayıcı Yapımcılık ve Prodüksiyon Hizmetleri",
      description: "Ulusal ve uluslararası yapımlar için yerel bütçe, ekip, lokasyon, izin, ekipman ve set yönetimi.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative py-16 lg:py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">

        {/* 3. Şirket Tanıtımı */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 lg:mb-24"
        >
          <div className="bg-gradient-to-br from-white/[0.04] via-zinc-950/90 to-white/[0.02] rounded-2xl overflow-hidden border border-white/10">
            <div className="grid lg:grid-cols-12">
              {/* Sol Panel - Metin */}
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                  Mutfaktan gelen bir yapım şirketi.
                </h2>
                <p className="text-base lg:text-[17px] text-white/80 leading-relaxed mb-5">
                  Yeni Prodüksiyon 2019&apos;da İstanbul&apos;da kuruldu; bu çatı altında bir araya gelen ekibin set geçmişi ise 15 yılı aşıyor. Uzun yıllar sinema, dizi ve reklam setlerinde yapımcılık ve prodüksiyon yönetimi yaptıktan sonra, kendi hikâyelerimizi üretmek ve iş ortaklarımıza güvenilir bir üretim zemini kurmak için yola çıktık.
                </p>
                <p className="text-base lg:text-[17px] text-white/80 leading-relaxed">
                  Yapımcılığın yanında, Türkiye&apos;de çekim yapacak ulusal ve uluslararası yapımlara uygulayıcı yapımcılık ve prodüksiyon hizmetleri veriyoruz: yerel bütçe, ekip, lokasyon, çekim izinleri, ekipman ve set yönetimi. Her projeyi geliştirme, ön prodüksiyon, çekim ve post-prodüksiyon aşamalarında planlıyor; yayıncının ve platformun teknik şartnamesine uygun teslim ediyoruz.
                </p>
              </div>

              {/* Sağ Panel - Çalışan Set Görseli */}
              <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[460px]">
                <img
                  src="https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-214.webp"
                  alt="Yeni Prodüksiyon set ekibi çekim sırasında"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent hidden lg:block" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4. Ofisimizden Kareler */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 lg:mb-24"
        >
          <div className="text-left lg:text-center mb-8 lg:mb-14">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
              Ofisimizden Kareler
            </h2>
            <p className="text-lg lg:text-xl text-white/75 max-w-2xl lg:mx-auto">
              Projelerimizin geliştiği, planlandığı ve sete hazırlandığı Kadıköy, İstanbul&apos;daki ofisimiz.
            </p>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={prevSlide}
              className="hidden lg:block absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-white/20 rounded-full p-3 transition-all duration-300"
              aria-label="Önceki ofis karesi"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-white/20 rounded-full p-3 transition-all duration-300"
              aria-label="Sonraki ofis karesi"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <div
                ref={sliderRef}
                className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollSnapType: 'x mandatory', scrollPaddingLeft: 0 }}
                onScroll={handleManualScroll}
              >
                {officeImages.map((image, index) => (
                  <div
                    key={index}
                    ref={(el) => {
                      imageRefs.current[index] = el;
                    }}
                    className="flex-shrink-0 relative group snap-start"
                    style={{ scrollSnapStop: 'always' }}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="h-[220px] md:h-[290px] lg:h-[371px] w-auto object-cover transition-all duration-500 group-hover:brightness-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-left lg:text-center mt-8 lg:mt-10">
            <p className="text-base lg:text-lg text-white/70 max-w-3xl lg:mx-auto leading-relaxed">
              Senaryo geliştirme toplantıları, bütçe ve çekim planlaması, ortak yapım görüşmeleri ve kurgu çalışmaları ofisimizde yürütülür; projeler buradan sete taşınır.
            </p>
          </div>
        </motion.div>

        {/* 5. Yeni Prodüksiyon Uzmanlık Alanları */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 lg:mb-24"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Yeni Prodüksiyon Uzmanlık Alanları
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((item) => (
              <div
                key={item.title}
                className="group bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-7 border border-white/10 hover:border-white/25 hover:from-white/[0.09] transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center text-white mb-5 group-hover:bg-white/[0.12] transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg lg:text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/75 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 6. Vizyonumuz ve Misyonumuz */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20 lg:mb-24"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Vizyonumuz ve Misyonumuz
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-8 lg:p-10 border border-white/10 hover:border-white/20 transition-colors duration-300">
              <div className="flex items-center mb-5">
                <div className="w-12 h-12 bg-white/[0.08] border border-white/10 rounded-full flex items-center justify-center mr-4 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white">Vizyon</h3>
              </div>
              <p className="text-white/80 text-base leading-relaxed">
                Türkiye&apos;den güçlü sinema filmleri ve diziler üreten; uluslararası yapımların Türkiye&apos;deki çekimlerini güvenle emanet ettiği bir yapım şirketi olmak.
              </p>
            </div>

            <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-8 lg:p-10 border border-white/10 hover:border-white/20 transition-colors duration-300">
              <div className="flex items-center mb-5">
                <div className="w-12 h-12 bg-white/[0.08] border border-white/10 rounded-full flex items-center justify-center mr-4 text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white">Misyon</h3>
              </div>
              <p className="text-white/80 text-base leading-relaxed">
                Kendi projelerimizi geliştirmeden yayına kadar yapımcı sorumluluğuyla yürütmek; iş ortaklarımızın projelerini onaylanan bütçe ve takvim içinde, yayın standartlarında teslim etmek.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 7. Rakamlarla Yeni Prodüksiyon (Sayaç animasyonu yok) */}
        <div className="mb-20 lg:mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
              Rakamlarla Yeni Prodüksiyon
            </h2>
            <p className="text-white/75 text-base lg:text-lg max-w-2xl mx-auto">
              2019&apos;dan bu yana İstanbul&apos;dan, 15 yılı aşan ekip deneyimiyle.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.number}
                className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl px-6 py-8 border border-white/10 hover:border-white/20 transition-colors duration-300 text-center flex flex-col justify-center"
              >
                <div className="text-2xl lg:text-3xl font-bold text-white mb-2.5 tracking-tight">
                  {stat.number}
                </div>
                <div className="text-white/95 font-semibold text-sm lg:text-base mb-1">
                  {stat.label}
                </div>
                <div className="text-white/55 text-xs lg:text-sm">
                  {stat.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 8. Neler Yapıyoruz */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Neler Yapıyoruz
            </h2>
          </div>

          <div className="bg-gradient-to-b from-white/[0.05] to-white/[0.02] rounded-2xl p-8 lg:p-12 border border-white/10">
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
              {whatWeDoList.map((service) => (
                <div
                  key={service.title}
                  className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] text-center group flex flex-col items-center"
                >
                  <div className="w-14 h-14 bg-white/[0.08] border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-white group-hover:bg-white/[0.14] group-hover:scale-105 transition-all duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-base lg:text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed max-w-[260px]">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          scroll-behavior: smooth;
        }
      `}</style>
    </section>
  );
};

export default AboutSectionNew;
