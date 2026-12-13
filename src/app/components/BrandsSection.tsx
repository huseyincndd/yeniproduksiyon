"use client";

import { motion } from 'framer-motion';

const BrandsSection = () => {
  const brandLogos = [
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/ajet.png', name: 'AJet' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/alliane.jpg', name: 'Allianz' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/birevim.jpg', name: 'Birevim' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/denizbank.jpg', name: 'DenizBank' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/doritos.jpg', name: 'Doritos' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/eti.jpg', name: 'Eti' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/ford.jpg', name: 'Ford' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/fuzulev.jpg', name: 'Fuzul Ev' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/Gap.png', name: 'Gap' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/getir.jpg', name: 'Getir' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/halkbank.png', name: 'Halkbank' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/lays.png', name: "Lay's" },
    { src: "https://villaqrmenu.b-cdn.net/nora/noramarka/McDonald's.png", name: "McDonald's" },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/nescafe.png', name: 'Nescafe' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/pegasus.jpg', name: 'Pegasus' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/pepsi.jpg', name: 'Pepsi' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/petrol%20ofisi.webp', name: 'Petrol Ofisi' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/renault.jpg', name: 'Renault' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/rexona.webp', name: 'Rexona' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/shell.png', name: 'Shell' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/trendyol.jpg', name: 'Trendyol' },
    { src: 'https://villaqrmenu.b-cdn.net/nora/noramarka/%C3%BClker.png', name: 'Ülker' }
  ];

  return (
    <section className="py-16 lg:py-24 bg-black relative overflow-hidden border-t border-white/10">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="text-xs font-semibold tracking-[0.25em] text-white/55 uppercase font-montserrat">
              İŞ BİRLİKLERİ
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Yayıncılar, yapım şirketleri ve markalarla çalışıyoruz.
            </h2>
            <p className="text-base lg:text-lg text-white/85 leading-relaxed">
              Yayıncılar, dijital platformlar, yerli ve yabancı yapım şirketleri, reklam ajansları ve markalarla proje bazlı çalışıyoruz.
            </p>
            <p className="text-base text-white/75 leading-relaxed">
              Reklam filmlerinde ajans brief&apos;ine göre teklif ve bütçe hazırlıyor, PPM&apos;de lokasyon, sanat ve teknik kararları ajans ve markayla birlikte onaylıyor; çekimden sonra yayın formatlarında teslim ediyoruz.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 lg:gap-4">
              {brandLogos.map((brand) => (
                <div
                  key={brand.name}
                  className="aspect-square bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={brand.src}
                    alt={`${brand.name} iş birliği logosu`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
