"use client";

import { motion } from 'framer-motion';

const workingModels = [
  { title: "Tam Yapımcılık", description: "Geliştirme, finansman, çekim ve yayın teslimi" },
  { title: "Ortak Yapım", description: "Yerli ve yabancı yapım şirketleriyle ortak sinema filmi ve dizi projeleri" },
  { title: "Uygulayıcı Yapımcılık", description: "Türkiye çekimleri için yerel prodüksiyonun tamamı" },
  { title: "Kısmi Prodüksiyon Desteği", description: "Lokasyon, çekim izinleri, ekip ve ekipman organizasyonu" },
  { title: "Post-Prodüksiyon", description: "Kurgu, renk, ses, VFX koordinasyonu ve master teslimi" }
];

const CustomerServicesSection = () => {
  return (
    <section id="customer-services-section" className="relative py-16 lg:py-24 bg-black overflow-hidden border-t border-white/10">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8 flex flex-col"
          >
            <div className="space-y-3">
              <div className="text-xs font-semibold tracking-[0.25em] text-white/55 uppercase font-montserrat">
                ÇALIŞMA MODELLERİMİZ
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                Her proje için doğru üretim modeli.
              </h2>
            </div>

            <p className="text-white/80 leading-relaxed text-base">
              Her yapımın ölçeği, finansman yapısı ve saha ihtiyacı farklıdır. Bir projenin tamamını yapımcı olarak üstlenebildiğimiz gibi yalnızca ihtiyaç duyulan aşamada da devreye giriyoruz. Başlamadan önce bütçeyi, takvimi ve sorumluluk sınırlarını yazılı olarak netleştiriyoruz.
            </p>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 w-fit">
              <span className="text-sm font-semibold text-white">
                2019&apos;dan bu yana · 15+ yıl ekip deneyimi
              </span>
            </div>

            <div className="bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 lg:p-8 rounded-2xl border border-white/10 space-y-4">
              {workingModels.map((model, index) => (
                <div
                  key={model.title}
                  className={`flex items-start gap-4 ${index < workingModels.length - 1 ? 'pb-4 border-b border-white/10' : ''}`}
                >
                  <div className="text-xs font-bold text-white/40 font-montserrat pt-1 w-6 flex-shrink-0">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-base lg:text-lg font-semibold text-white mb-0.5">{model.title}</h3>
                    <p className="text-sm text-white/75 leading-relaxed">{model.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="space-y-8 flex flex-col"
          >
            <div className="space-y-3">
              <div className="text-xs font-semibold tracking-[0.25em] text-white/55 uppercase font-montserrat">
                İSTANBUL MERKEZLİ · TÜRKİYE GENELİNDE
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                İstanbul&apos;dan Türkiye&apos;nin farklı lokasyonlarına.
              </h2>
            </div>

            <p className="text-white/80 leading-relaxed text-base">
              Merkezimiz İstanbul&apos;dur. Projenin senaryosu ve lokasyon ihtiyacına göre Türkiye&apos;nin farklı şehirlerinde ekip, ekipman ve konaklama dahil çekim organizasyonu yapıyoruz. Yurt dışından gelen yapımlar için lokasyon keşfi, çekim izinleri, yerel ekip ve ekipmanı tek elden sağlıyoruz.
            </p>

            <div className="bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 lg:p-8 rounded-2xl border border-white/10">
              <div className="relative overflow-hidden rounded-xl mb-5">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Turkey_provinces_blank_gray.svg/1200px-Turkey_provinces_blank_gray.svg.png"
                  alt="Yeni Prodüksiyon Türkiye çekim lokasyonları haritası"
                  className="w-full h-auto filter brightness-90"
                  loading="lazy"
                />
              </div>
              <div className="text-center text-sm tracking-[0.16em] uppercase text-white/70 font-medium">
                İstanbul Merkezli · Türkiye Geneli
              </div>
            </div>

            <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 lg:p-8 rounded-2xl border border-white/10 text-center">
              <div className="text-2xl lg:text-3xl font-bold text-white mb-1.5">
                Ulusal &amp; Uluslararası
              </div>
              <div className="text-white/75 text-sm lg:text-base">
                Uygulayıcı yapımcılık
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomerServicesSection;
