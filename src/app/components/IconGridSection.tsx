"use client";

import React from 'react';
import { motion } from 'framer-motion';

const SinemaIcon = () => (
  <svg
    className="w-16 h-16 md:w-[72px] md:h-[72px] text-white"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="10" y="14" width="44" height="36" rx="4" stroke="currentColor" strokeWidth="2" />
    <path d="M10 25H54" stroke="currentColor" strokeWidth="2" />
    <path d="M21 14L17 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M34 14L30 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M47 14L43 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M18 34H34" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.55" />
    <path d="M18 41H27" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.4" />
    <path d="M41 33L47.5 37.5L41 42V33Z" stroke="currentColor" strokeWidth="1.85" strokeLinejoin="round" opacity="0.85" />
  </svg>
);

const DiziIcon = () => (
  <svg
    className="w-16 h-16 md:w-[72px] md:h-[72px] text-white"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M15 13H49" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.35" />
    <path d="M11 18H53" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.6" />
    <rect x="7" y="23" width="50" height="29" rx="4" stroke="currentColor" strokeWidth="2" />
    <path d="M28.5 31.8L38.5 37.5L28.5 43.2V31.8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M23 56H41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M32 52V56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ReklamIcon = () => (
  <svg
    className="w-16 h-16 md:w-[72px] md:h-[72px] text-white"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="19" cy="18" r="6.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="19" cy="18" r="1.5" fill="currentColor" />
    <circle cx="35" cy="16" r="8" stroke="currentColor" strokeWidth="2" />
    <circle cx="35" cy="16" r="1.75" fill="currentColor" />
    <rect x="9" y="26" width="34" height="22" rx="3.5" stroke="currentColor" strokeWidth="2" />
    <path d="M43 32.5L56 27.5V46.5L43 41.5V32.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M16 34H28" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.55" />
    <circle cx="35" cy="34" r="2" fill="currentColor" opacity="0.7" />
    <path d="M26 48V55M19 55H33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const DijitalIcon = () => (
  <svg
    className="w-16 h-16 md:w-[72px] md:h-[72px] text-white"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M11 45H9.5C7.8 45 6.5 43.7 6.5 42V19C6.5 17.3 7.8 16 9.5 16H36" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" opacity="0.45" />
    <path d="M14 23H26" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.35" />
    <path d="M14 29H22" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.35" />
    <rect x="29" y="10" width="26" height="44" rx="5" stroke="currentColor" strokeWidth="2" />
    <path d="M39 15H45" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.55" />
    <path d="M38.5 26.5L47 31.5L38.5 36.5V26.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M35 46H49" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" opacity="0.45" />
    <circle cx="40" cy="46" r="1.75" fill="currentColor" />
  </svg>
);

const IconGridSection = ({ noBg = false }: { noBg?: boolean }) => {
  const features = [
    { icon: SinemaIcon, title: "SİNEMA", subtitle: "Uzun metraj film geliştirme ve yapımı." },
    { icon: DiziIcon, title: "DİZİ", subtitle: "Televizyon ve dijital platform dizileri." },
    { icon: ReklamIcon, title: "REKLAM", subtitle: "Markalar ve ajanslar için reklam filmi prodüksiyonu." },
    { icon: DijitalIcon, title: "DİJİTAL", subtitle: "Markalı içerik ve dijital mecralar için yapımlar." }
  ];

  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className={`py-14 lg:py-24 overflow-hidden relative ${noBg ? 'bg-transparent' : 'bg-[#0A0A0A]'}`}>
      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              NELER YAPIYORUZ?
            </h2>
            <div className="w-24 h-0.5 bg-white mx-auto" />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10"
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="group relative flex flex-col items-center text-center p-7 rounded-2xl border border-white/10 hover:border-white/25 transition-all duration-500 hover:bg-white/[0.04]"
                  variants={cardVariants}
                >
                  <div className="relative mb-6 opacity-90 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-300">
                    <IconComponent />
                  </div>
                  <h3 className="text-lg font-semibold text-white tracking-wider mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm font-light text-white/75 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                    {feature.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IconGridSection;
