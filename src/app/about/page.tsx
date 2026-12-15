"use client";

import { motion } from 'framer-motion';
import Header from '../components/Header';
import CreativeFlowSection from '../components/CreativeFlowSection';
import AboutSectionNew from '../components/AboutSectionNew';
import JourneySection from '../components/JourneySection';
import ApproachSection from '../components/ApproachSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import WhatWeDoSection from '../components/WhatWeDoSection';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';
import { MEDIA } from '../../lib/media';

const aboutSlogans = [
  "Sinema Filmi",
  "Dizi",
  "Yapımcılık",
  "Ortak Yapım",
  "Uygulayıcı Yapımcılık",
  "Prodüksiyon Hizmetleri",
  "Reklam Filmi",
  "Post-Prodüksiyon"
];

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Header />

      <div className="relative z-10">
        {/* 2. Açılış (Hero) */}
        <section className="relative pt-24 pb-16 lg:pt-44 lg:pb-28 overflow-hidden">
          <div className="absolute inset-0 z-0 overflow-hidden bg-black">
            <img
              src={MEDIA.heroes.about}
              alt="Yeni Prodüksiyon film seti, İstanbul"
              className="w-[110%] max-w-none h-full object-cover object-top filter grayscale -ml-[8%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl pt-8 lg:pt-16 mx-0 lg:mx-auto"
            >
              <div className="flex items-center gap-6 mb-6">
                <span className="uppercase tracking-[0.22em] text-sm text-white/80">Hakkımızda</span>
                <span className="h-px w-28 bg-white/40" />
              </div>

              <h1 className="font-extrabold text-white leading-[1.02] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-poppins">
                Yaratıcı vizyon. Yapımcı disiplini.
              </h1>

              <p className="mt-8 max-w-3xl text-white/80 text-base md:text-lg lg:text-xl leading-relaxed font-light">
                Yeni Prodüksiyon, 2019&apos;da İstanbul&apos;da kurulan bir film ve dizi yapım şirketidir. Sinema filmi ve dizi projeleri geliştirip yapımcılığını üstleniyor; ulusal ve uluslararası yapımlara uygulayıcı yapımcılık ve prodüksiyon hizmetleri veriyoruz.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Kayan Şerit */}
        <div className="pb-2 lg:pb-3 bg-black">
          <CreativeFlowSection
            duration={45}
            className="py-0"
            noBg={true}
            slogans={aboutSlogans}
          />
        </div>

        {/* Ana İçerik Bölümleri */}
        <section className="relative bg-black overflow-hidden">
          <div className="relative z-10">
            <AboutSectionNew />
          </div>

          <div className="relative z-10">
            <JourneySection />
          </div>

          <div className="relative z-10">
            <ApproachSection />
          </div>

          <div className="relative z-10">
            <WhyChooseUsSection />
          </div>

          <div className="relative z-10">
            <WhatWeDoSection />
          </div>

          <div className="relative z-10">
            <FAQSection />
          </div>

          {/* 16. Kapanış */}
          <div className="relative z-10 py-14 lg:py-20 border-t border-white/10">
            <div className="container mx-auto px-4 lg:px-8 text-left lg:text-center max-w-4xl">
              <div className="text-xs sm:text-sm font-semibold tracking-[0.3em] text-white/55 uppercase mb-4 font-montserrat">
                YENİ PRODÜKSİYON
              </div>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light">
                Yeni Prodüksiyon, 2019&apos;da İstanbul&apos;da kurulan bir film ve dizi yapım şirketidir. Sinema filmi ve dizi projelerinin yapımcılığını üstlenir; ulusal ve uluslararası yapımlara uygulayıcı yapımcılık ve prodüksiyon hizmetleri verir. Ekibinin sektör deneyimi 15 yılı aşkındır.
              </p>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default AboutPage;
