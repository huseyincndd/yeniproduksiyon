"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface SettenKareler2SectionProps {
  className?: string;
  noBg?: boolean;
  hideSeeMore?: boolean;
}

const setFrames = [
  { id: 1, src: "https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-202.webp", alt: "Yeni Prodüksiyon hazırlık ve ışık kurulumu" },
  { id: 2, src: "https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-205.webp", alt: "Yeni Prodüksiyon kamera ekibi çekim anı" },
  { id: 3, src: "https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-207.webp", alt: "Yeni Prodüksiyon reklam filmi set atmosferi" },
  { id: 4, src: "https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-209.webp", alt: "Yeni Prodüksiyon yönetmen ve görüntü yönetmeni" },
  { id: 5, src: "https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-212.webp", alt: "Yeni Prodüksiyon stüdyo dekor ve sahne düzeni" },
  { id: 6, src: "https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-216.webp", alt: "Yeni Prodüksiyon dış mekân prodüksiyon ekibi" },
  { id: 7, src: "https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-220.webp", alt: "Yeni Prodüksiyon ses kayıt ve çekim hazırlığı" },
  { id: 8, src: "https://villaqrmenu.b-cdn.net/nora/noraanasayfasettenkareler/nora-setten-kareler-224.webp", alt: "Yeni Prodüksiyon post-prodüksiyon ve monitör kontrolü" }
];

const SettenKareler2Section: React.FC<SettenKareler2SectionProps> = ({
  className = "",
  noBg = false,
  hideSeeMore = false
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section className={`relative py-16 lg:py-24 overflow-hidden ${noBg ? 'bg-transparent' : 'bg-black'} ${className}`}>
      <div className="relative z-10">
        <div className="text-left lg:text-center mb-14 lg:mb-20 px-4 lg:px-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            Kamera Arkası
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-white/75 max-w-3xl lg:mx-auto leading-relaxed font-light">
            Hazırlıktan çekime, setlerimizden seçili kareler.
          </p>
        </div>

        <div className="w-full max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {setFrames.map((frame, index) => (
              <motion.button
                key={frame.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                onClick={() => setSelectedIndex(index)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-zinc-900 hover:border-white/30 transition-all duration-300"
              >
                <img
                  src={frame.src}
                  alt={frame.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </motion.button>
            ))}
          </div>
        </div>

        {selectedIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-white/20 bg-zinc-950"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Kapat"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/25 text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center text-xl"
              >
                ×
              </button>
              <img
                src={setFrames[selectedIndex].src}
                alt={setFrames[selectedIndex].alt}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
            </div>
          </div>
        )}
      </div>

      {!hideSeeMore && (
        <div className="relative z-10 mt-10 lg:mt-14">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link
                href="/settenkareler"
                className="inline-block text-white/60 hover:text-white text-sm lg:text-base font-light tracking-wide transition-all duration-300 border-b border-transparent hover:border-white/60 pb-1"
              >
                Daha Fazla Gör
              </Link>
            </motion.div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SettenKareler2Section;
