"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const pillars = [
  {
    number: "01",
    title: "Yaratıcı Geliştirme",
    description: "Fikir aşamasından senaryo ve görsel dil tasarımına kadar özgün yaklaşım."
  },
  {
    number: "02",
    title: "Profesyonel Üretim",
    description: "Çekim organizasyonu, set yönetimi ve post-prodüksiyonda tek ekip disiplini."
  }
];

const AboutSection = ({ noBg = false }: { noBg?: boolean }) => {
  return (
    <section
      className={`relative py-20 lg:py-28 ${noBg ? 'bg-transparent' : 'bg-black'} overflow-hidden`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Sol Taraf - Dengeli Çift Dikey Sinematik Görsel Düzeni */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
              {/* Sol Dikey Kare */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group relative h-[340px] sm:h-[440px] lg:h-[520px] rounded-2xl overflow-hidden ring-1 ring-white/15 bg-zinc-950 shadow-2xl"
              >
                <img
                  src="https://images.squarespace-cdn.com/content/v1/608164c98d4fc466c981a18c/f8227da8-5c9b-495e-bf59-40aebff66022/adidas+filmset+breaking+the+glass+commercial+at+schram+filmstudios+amsterdam.jpg"
                  alt="Yeni Prodüksiyon film ve reklam seti"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
                <div className="absolute bottom-4 left-4 right-4 text-[11px] tracking-[0.18em] text-white/75 uppercase font-montserrat">
                  SET PRODÜKSİYONU
                </div>
              </motion.div>

              {/* Sağ Dikey Kare (Hafif Aşağı Kaydırılmış) */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group relative h-[340px] sm:h-[440px] lg:h-[520px] mt-8 sm:mt-12 rounded-2xl overflow-hidden ring-1 ring-white/15 bg-zinc-950 shadow-2xl"
              >
                <img
                  src="https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_auto/17482/286601_143854.jpeg"
                  alt="Yeni Prodüksiyon stüdyo çekim hazırlığı"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
                <div className="absolute bottom-4 left-4 right-4 text-[11px] tracking-[0.18em] text-white/75 uppercase font-montserrat">
                  SİNEMA · DİZİ · REKLAM
                </div>
              </motion.div>
            </div>
          </div>

          {/* Sağ Taraf - Editoryal Metin ve Sütunlar */}
          <div className="lg:col-span-6 space-y-8 order-1 lg:order-2">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              <span className="w-10 h-px bg-white/40" />
              <span className="text-xs font-semibold tracking-[0.28em] text-white/60 uppercase font-montserrat">
                YENİ PRODÜKSİYON
              </span>
            </motion.div>

            {/* Başlık */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl xl:text-[3.5rem] font-bold leading-[1.08] tracking-tight font-poppins"
            >
              <span className="block text-white">Yaratıcı fikirler,</span>
              <span className="block bg-gradient-to-r from-white via-white/90 to-white/55 bg-clip-text text-transparent">
                profesyonel yapımlar.
              </span>
            </motion.h2>

            {/* Tanıtım Metni */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed max-w-xl font-lato font-light"
            >
              Yeni Prodüksiyon, sinema, televizyon, reklam ve dijital içerik alanlarında çalışan İstanbul merkezli bir yapım şirketidir. Proje geliştirmeden çekim organizasyonuna ve post-prodüksiyona kadar süreci tek ekip olarak yönetiyoruz.
            </motion.p>

            {/* 01 / 02 Göstergeler */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 pt-2"
            >
              {pillars.map((item) => (
                <div
                  key={item.number}
                  className="group relative p-6 rounded-2xl bg-white/[0.025] border border-white/10 hover:border-white/25 hover:bg-white/[0.045] transition-all duration-300"
                >
                  <div className="w-8 h-0.5 bg-white/25 group-hover:w-14 group-hover:bg-white transition-all duration-300 mb-4" />
                  <div className="text-2xl lg:text-3xl font-bold text-white/35 group-hover:text-white/60 transition-colors font-montserrat mb-2">
                    {item.number}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 font-poppins">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed font-lato font-light">
                    {item.description}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Hakkımızda Bağlantısı */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="pt-2"
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 text-sm sm:text-base font-medium text-white/90 hover:text-white transition-colors"
              >
                <span className="border-b border-white/30 group-hover:border-white pb-1 transition-colors">
                  Hakkımızda Daha Fazla
                </span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
