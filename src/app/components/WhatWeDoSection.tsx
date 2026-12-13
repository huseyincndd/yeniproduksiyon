"use client";

import React from 'react';
import { motion } from 'framer-motion';

const WhatWeDoSection = () => {
  const projectTypes = [
    {
      title: "Film Yapımı",
      description: "Uzun metraj, bağımsız ve ortak yapım sinema filmleri. Geliştirme ve finansman yapısından çekime, kurgudan DCP teslimine kadar süreci yapımcı olarak yönetiyoruz."
    },
    {
      title: "Dizi Yapımı",
      description: "Televizyon dizileri, dijital platform dizileri ve mini diziler. Proje dosyasından sezon bütçesine, çekim planından bölüm teslimine kadar yapımcı olarak çalışıyoruz."
    },
    {
      title: "Reklam Yapımı",
      description: "Markalar ve reklam ajansları için televizyon ve sinema reklam filmleri; ajans brief'inden PPM'e (çekim öncesi toplantı), çekimden final teslime kadar."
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
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="max-w-xl">
              <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight mb-8">
                Ürettiğimiz Proje Türleri
              </h2>
              <div className="space-y-6">
                {projectTypes.map((item, index) => (
                  <div key={item.title} className={`${index < projectTypes.length - 1 ? 'border-b border-white/15 pb-6' : ''}`}>
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-6 h-6 border-2 border-white rounded-full mt-1 flex-shrink-0 flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <h3 className="text-lg lg:text-xl font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="text-white/80 text-sm lg:text-base leading-relaxed ml-9 font-light">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center lg:col-span-4"
          >
            <div className="text-right mb-6">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-wider font-montserrat">
                YENİ PRODÜKSİYON
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-white/10">
              <img
                src="https://img.freepik.com/premium-photo/production-team-working-together-studio_1257223-129210.jpg"
                alt="Yeni Prodüksiyon"
                className="w-full h-[420px] lg:h-[520px] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
