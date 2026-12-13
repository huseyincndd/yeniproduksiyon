"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const WhyChooseUsSection = () => {
  const cards = [
    {
      title: "15 Yılı Aşan Ekip Deneyimi",
      description: "Ekibimiz 15 yılı aşkın süredir sinema, dizi ve reklam yapımlarında yapımcılık, prodüksiyon yönetimi ve set yönetimi yapıyor. 2019'da kurduğumuz Yeni Prodüksiyon bu deneyimi kendi projelerimize taşıyor."
    },
    {
      title: "Uluslararası Yapımlar İçin Türkiye",
      description: "Türkiye'de çekim yapacak yabancı yapımlara yerel ekip, lokasyon, çekim izinleri ve ekipman sağlıyor; çekimin Türkiye tarafını tek elden yönetiyoruz."
    },
    {
      title: "Geliştirmeden Yayına",
      description: "Proje dosyası, finansman yapısı, ön prodüksiyon, çekim ve post-prodüksiyon; her aşama yapımcı kontrolünde ilerler."
    },
    {
      title: "Ortak Yapım",
      description: "Yerli ve yabancı yapım şirketleriyle sinema filmi ve dizi projelerinde ortak yapımcı olarak çalışıyoruz."
    }
  ];

  return (
    <section className="relative overflow-hidden py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center lg:col-span-4"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Yapımcı olarak üretiyor, uygulayıcı yapımcı olarak destekliyoruz.
            </h2>
            <p className="text-white/80 text-base lg:text-lg leading-relaxed mb-8 font-light">
              Kendi sinema filmi ve dizi projelerimizde yapımcıyız; ulusal ve uluslararası iş ortaklarımızın Türkiye&apos;deki çekimlerinde uygulayıcı yapımcı ve prodüksiyon ortağıyız.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-white rounded-full mt-1 flex-shrink-0 flex items-center justify-center">
                  <svg className="w-3 h-3 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-white text-base lg:text-lg">Sinema Filmi ve Dizi Yapımcılığı</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-white rounded-full mt-1 flex-shrink-0 flex items-center justify-center">
                  <svg className="w-3 h-3 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-white text-base lg:text-lg">Ulusal ve Uluslararası Uygulayıcı Yapımcılık</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/contact" className="bg-white hover:bg-white/90 text-black px-8 py-4 rounded-lg font-semibold transition-all duration-300">
                Bize Ulaşın
              </Link>
              <Link href="/contact" aria-label="Bize Ulaşın" className="w-12 h-12 bg-white hover:bg-white/90 rounded-full flex items-center justify-center transition-all duration-300">
                <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-stretch justify-center lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none flex-shrink-0 bg-white p-1.5 w-full lg:w-1/2">
              <img
                src="https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-218.webp"
                alt="Yeni Prodüksiyon set ekibi"
                className="w-full h-[380px] lg:h-full object-cover rounded-xl"
                loading="lazy"
              />
            </div>

            <div className="bg-white rounded-b-2xl lg:rounded-r-2xl lg:rounded-bl-none p-5 lg:p-6 flex flex-col justify-center w-full lg:w-1/2">
              <div className="space-y-4">
                {cards.map((card, index) => (
                  <div key={card.title} className={`${index < cards.length - 1 ? 'border-b border-black/20 pb-4' : ''}`}>
                    <h3 className="text-base lg:text-lg font-bold text-gray-900 mb-1">{card.title}</h3>
                    <p className="text-gray-700 leading-relaxed text-sm">{card.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
