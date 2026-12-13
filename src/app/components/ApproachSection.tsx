"use client";

import React from 'react';
import { motion } from 'framer-motion';

const ApproachSection = () => {
  const approachItems = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Planlı Üretim",
      description: "Her proje, çekimden önce onaylanan kalem kalem bütçe ve gerçekçi bir çekim takvimiyle başlar. Lokasyonlar, izinler ve ekipman ön prodüksiyonda kesinleşir. Bütçe ya da takvimdeki her değişiklik yazılı onayla uygulanır."
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Set Güvenliği",
      description: "Her çekimde iş sağlığı ve güvenliği planı uygulanır; teknik ekip, ekipman ve lokasyon güvenliği ön prodüksiyonda planlanır. Çekimlerimiz yapım sigortası kapsamındadır."
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      title: "Gizlilik",
      description: "Senaryolar, proje dosyaları ve çekim görüntüleri yayın tarihine kadar gizli tutulur. Gerektiğinde iş ortağımızla ve ekiple gizlilik sözleşmesi imzalıyoruz."
    }
  ];

  const images = [
    { src: "https://www.amazingstudiosinc.com/wp-content/uploads/2023/11/5e2b66ba23cad582a6ac30f5_5-MovieMagicSetHERO.jpg", alt: "Yeni Prodüksiyon sinema filmi çekimi" },
    { src: "https://theblackcapmedia.com/media/blogs/produksiyon_film_resim.jpg", alt: "Yeni Prodüksiyon dizi seti" },
    { src: "https://macksennettstudios.net/wp-content/uploads/2022/01/What-is-set-design-in-film.jpg", alt: "Yeni Prodüksiyon uygulayıcı yapım çekimi" }
  ];

  return (
    <section className="relative pt-4 pb-16 lg:pb-24 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-left lg:text-center mb-14 lg:mb-20"
        >
          <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight max-w-4xl lg:mx-auto">
            Çalışma İlkelerimiz
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 lg:p-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl text-white mb-6">
              {approachItems[0].icon}
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">{approachItems[0].title}</h3>
            <p className="text-white/80 leading-relaxed font-light">{approachItems[0].description}</p>
          </div>

          <div className="relative overflow-hidden rounded-2xl min-h-[260px] border border-white/10">
            <img src={images[0].src} alt={images[0].alt} className="w-full h-full object-cover" loading="lazy" />
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 lg:p-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl text-white mb-6">
              {approachItems[1].icon}
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">{approachItems[1].title}</h3>
            <p className="text-white/80 leading-relaxed font-light">{approachItems[1].description}</p>
          </div>

          <div className="relative overflow-hidden rounded-2xl min-h-[260px] border border-white/10">
            <img src={images[1].src} alt={images[1].alt} className="w-full h-full object-cover" loading="lazy" />
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 lg:p-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl text-white mb-6">
              {approachItems[2].icon}
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">{approachItems[2].title}</h3>
            <p className="text-white/80 leading-relaxed font-light">{approachItems[2].description}</p>
          </div>

          <div className="relative overflow-hidden rounded-2xl min-h-[260px] border border-white/10">
            <img src={images[2].src} alt={images[2].alt} className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApproachSection;
