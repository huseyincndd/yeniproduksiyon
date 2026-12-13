"use client";

import { motion } from 'framer-motion';

const ServicesGridSection = () => {
  const services = [
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" strokeWidth={1.75} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 9h18M8 4l-2 5M14 4l-2 5" />
        </svg>
      ),
      title: "Sinema Filmi Yapımcılığı",
      description: "Uzun metraj filmleri geliştirme aşamasından vizyona kadar yapımcı olarak üretiyoruz. Senaryo ve proje dosyasını geliştiriyor, finansman yapısını kuruyor, ortak yapım ve destek başvurularını hazırlıyoruz.",
      scope: "geliştirme · finansman · ön prodüksiyon · çekim · post-prodüksiyon · DCP teslimi"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="2" y="5" width="20" height="13" rx="2" strokeWidth={1.75} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 21h8M12 18v3" />
        </svg>
      ),
      title: "Dizi Yapımcılığı",
      description: "Televizyon kanalları ve dijital platformlar için dizi geliştiriyor ve yapımcılığını üstleniyoruz. Sezon bütçesini ve çekim planını yayın takvimine göre kuruyor, bölümleri yayıncının teknik şartnamesine uygun teslim ediyoruz.",
      scope: "proje dosyası · sezon bütçesi · çekim planı · set yönetimi · bölüm teslimi"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
        </svg>
      ),
      title: "Uygulayıcı Yapımcılık (Line Production)",
      description: "Türkiye'de çekim yapacak ulusal ve uluslararası yapımların yerel operasyonunu üstleniyoruz. Yaratıcı kararlar projenin yapımcısında kalır; çekimin Türkiye'deki bütçesini, ekibini ve organizasyonunu biz yönetiriz.",
      scope: "yerel bütçe · ekip · lokasyon · çekim izinleri · ekipman · set yönetimi"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      title: "Prodüksiyon Hizmetleri",
      description: "Tam kapsamlı yapım yerine yalnızca belirli aşamalarda destek arayan projeler için. İhtiyaç duyulan aşamayı üstleniyor, projenin geri kalanıyla uyumlu çalışıyoruz.",
      scope: "ön prodüksiyon · lokasyon keşfi · izin takibi · teknik ekip ve ekipman · set yönetimi"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      title: "Reklam Filmi Yapımı",
      description: "Markalar ve reklam ajansları için televizyon ve sinema reklam filmleri. Ajans brief'inden teklif ve PPM'e (çekim öncesi toplantı), çekimden final teslime kadar tek ekip çalışıyoruz.",
      scope: "teklif ve bütçe · PPM · çekim · post-prodüksiyon · yayın teslimi"
    },
    {
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
      ),
      title: "Post-Prodüksiyon Koordinasyonu",
      description: "Kurgu, renk düzenleme, ses tasarımı ve miksaj, görsel efekt ve kalite kontrol süreçlerini yönetiyor; işi teslim edileceği mecranın teknik şartnamesine uygun teslim ediyoruz.",
      scope: "kurgu · renk · ses · VFX koordinasyonu · kalite kontrol · master teslimi"
    }
  ];

  return (
    <section className="py-16 lg:py-24 px-4 relative overflow-hidden bg-black">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 lg:mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              viewport={{ once: true }}
              className="group bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-white/25 hover:from-white/[0.09] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center text-white mb-5 group-hover:bg-white/[0.12] transition-colors">
                  {service.icon}
                </div>
                <h2 className="text-xl lg:text-2xl font-bold text-white mb-3 leading-snug">{service.title}</h2>
                <p className="text-white/80 text-sm lg:text-base leading-relaxed mb-6">{service.description}</p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/50 block mb-1">Kapsam</span>
                <p className="text-xs lg:text-sm text-white/70 leading-relaxed">{service.scope}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-7 lg:p-9 border border-white/10 hover:border-white/25 transition-all duration-300">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">Ortak Yapım</h2>
              <p className="text-white/80 text-base leading-relaxed">
                Yerli ve yabancı yapım şirketleriyle sinema filmi ve dizi projelerinde ortak yapımcı olarak çalışıyoruz. Ortak yapım tekliflerini proje dosyası ve finansman yapısıyla birlikte değerlendiriyoruz.
              </p>
            </div>
            <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] rounded-2xl p-7 lg:p-9 border border-white/10 hover:border-white/25 transition-all duration-300">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">Proje ve Senaryo Geliştirme</h2>
              <p className="text-white/80 text-base leading-relaxed">
                Fikirden tretmana, senaryodan yayıncıya ve finansörlere sunulacak proje dosyasına kadar geliştirme sürecini yürütüyoruz.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesGridSection;
