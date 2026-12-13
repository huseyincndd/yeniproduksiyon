"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

const JourneySection = () => {
  const pillars = [
    {
      title: "Yapımcı Sorumluluğu",
      description: "Projeye fikir aşamasından yayına kadar yapımcı gözüyle bakıyoruz: yaratıcı kalite, bütçe ve takvim aynı masada yönetilir."
    },
    {
      title: "Açık Bütçe ve Takvim",
      description: "Özet ve kalem kalem bütçeyi, çekimden önce günlük çekim planını paylaşıyoruz; değişiklikler yazılı onayla ilerler."
    },
    {
      title: "Tek Muhatap",
      description: "Geliştirmeden final teslimine kadar sizinle tek bir yapımcı iletişimde kalır."
    }
  ];

  const deliveryFormats = [
    { title: "TV", subtitle: "Televizyon yayın master'ı" },
    { title: "DCP", subtitle: "Sinema gösterimi" },
    { title: "Platform", subtitle: "Dijital platform teslim paketi" },
    { title: "Uluslararası", subtitle: "Altyazı ve M&E ses bandıyla uluslararası teslim" }
  ];

  return (
    <section className="py-16 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-20">
          <motion.div
            className="bg-gradient-to-br from-black/60 via-zinc-900/40 to-black/60 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid lg:grid-cols-5">
              <div className="lg:col-span-2 p-6 lg:p-10 flex flex-col justify-center">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight">
                  Her proje, yeni bir anlatım.
                </h2>
                <p className="text-white/80 text-base lg:text-lg leading-relaxed mb-8 font-light">
                  Ortak yapım teklifinizi, proje dosyanızı ya da Türkiye&apos;deki çekim planınızı paylaşın; en kısa sürede dönüş yapalım.
                </p>
                <div className="flex items-center gap-4">
                  <Link
                    href="/contact"
                    className="bg-white hover:bg-white/90 text-black font-semibold px-6 py-3 rounded-lg transition-colors duration-300"
                  >
                    Projenizi Konuşalım
                  </Link>
                  <Link
                    href="/contact"
                    aria-label="Projenizi Konuşalım"
                    className="w-12 h-12 border border-white/25 hover:bg-white hover:text-black text-white rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-3 relative h-[300px] lg:h-[380px]">
                <img
                  src="https://www.adobe.com/vn_vi/creativecloud/video/discover/media_159a1e642fe84ef617323500d5103b30e30e8bacf.png?width=750&format=png&optimize=medium"
                  alt="Yeni Prodüksiyon ekibi çekim hazırlığında"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-black/20 via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative grid md:grid-cols-3 gap-8 mb-20">
          <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-px bg-white/15" />
          <div className="hidden md:block absolute left-2/3 top-0 bottom-0 w-px bg-white/15" />

          {pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              className="text-left md:px-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-xs font-semibold tracking-[0.2em] text-white/40 mb-4 font-montserrat">
                0{idx + 1}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-white/80 leading-relaxed font-light">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="bg-gradient-to-br from-black/60 via-zinc-900/40 to-black/60 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 p-8 lg:p-12 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white">Teslim ettiğimiz formatlar</h3>
          </div>
          <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {deliveryFormats.map((format) => (
              <div key={format.title} className="text-left border-t border-white/15 pt-5">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2 font-montserrat">
                  {format.title}
                </div>
                <p className="text-white/75 text-sm leading-relaxed font-light">{format.subtitle}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default JourneySection;
