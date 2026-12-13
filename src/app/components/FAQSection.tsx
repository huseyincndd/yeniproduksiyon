"use client";

import { motion } from 'framer-motion';

const FAQSection = () => {
  const faqs = [
    {
      question: "Yeni Prodüksiyon ne iş yapar?",
      answer: "Yeni Prodüksiyon, 2019'da İstanbul'da kurulan bir film ve dizi yapım şirketidir. Sinema filmi ve dizi yapımcılığı yapar; ulusal ve uluslararası yapımlara uygulayıcı yapımcılık ve prodüksiyon hizmetleri, markalara reklam filmi yapımı sunar."
    },
    {
      question: "Ekibinizin sektör deneyimi nedir?",
      answer: "Yeni Prodüksiyon 2019'da İstanbul'da kuruldu; ekibimiz ise 15 yılı aşkın süredir sinema, dizi ve reklam yapımlarında yapımcılık ve prodüksiyon yönetimi yapıyor."
    },
    {
      question: "İstanbul dışında çekim yapıyor musunuz?",
      answer: "Evet. Merkezimiz İstanbul'dur; projenin ihtiyacına göre Türkiye'nin farklı şehirlerinde ekip, ekipman ve konaklama dahil çekim organizasyonu yapıyoruz."
    },
    {
      question: "Türkiye'de çekim yapacak yabancı yapımlara hizmet veriyor musunuz?",
      answer: "Evet. Uygulayıcı yapımcılık kapsamında yerel bütçe, ekip, lokasyon, çekim izinleri, ekipman ve set yönetimi sağlıyor; ekipman girişi (ATA karnesi) süreçlerinde koordinasyon yapıyoruz."
    },
    {
      question: "Uygulayıcı yapımcılık (line production) nedir?",
      answer: "Bir film ya da dizinin bir ülkedeki çekiminin operasyonel ve teknik tarafının yönetilmesidir: yerel bütçe, çekim planı, ekip, lokasyon, izin, ekipman ve set organizasyonu. Yaratıcı kararlar projenin yapımcısında kalır."
    },
    {
      question: "Yapımcı olarak hangi aşamalarda yer alıyorsunuz?",
      answer: "Kendi projelerimizde tüm aşamalarda: proje dosyası, finansman yapısı, ön prodüksiyon, çekim, post-prodüksiyon ve yayın teslimi. İş ortaklarımızın projelerinde yalnızca ihtiyaç duyulan aşamada da çalışıyoruz."
    },
    {
      question: "Ortak yapım ve proje tekliflerini nasıl değerlendiriyorsunuz?",
      answer: "Proje dosyası, tretman veya senaryoyu info@yeniproduksiyon.com.tr adresinden kabul ediyoruz. Ortak yapım tekliflerini proje dosyası ve finansman yapısıyla birlikte değerlendiriyoruz."
    },
    {
      question: "Prodüksiyon bütçesi nasıl belirleniyor?",
      answer: "Çekim günü sayısı, lokasyonlar, ekip, ekipman ve post-prodüksiyon kapsamına göre. Teklif aşamasında özet ve kalem kalem detaylı bütçe paylaşıyoruz."
    },
    {
      question: "Post-prodüksiyon sürecini nasıl yönetiyorsunuz?",
      answer: "Kurgu, renk düzenleme, ses tasarımı ve miksaj, görsel efekt ve kalite kontrol süreçlerini koordine ediyor; işi yayıncının ya da platformun teknik şartnamesine uygun teslim ediyoruz."
    },
    {
      question: "Uygulayıcı yapımcılık için teklif almak için ne gerekiyor?",
      answer: "Senaryo veya çekim dökümü, çekim tarihleri, lokasyon ihtiyacı ve teslim formatları. Bu bilgilerle en kısa sürede ön bütçe ve takvim paylaşıyoruz."
    },
    {
      question: "Lokasyon ve çekim izinleri konusunda destek veriyor musunuz?",
      answer: "Evet. Lokasyon araştırması, teknik keşif ve belediye ile ilgili kurumlardan alınan çekim izinlerinin takibi prodüksiyon hizmetlerimizin parçasıdır."
    },
    {
      question: "Yeni Prodüksiyon bir yapım şirketi mi, prodüksiyon şirketi mi?",
      answer: "Her ikisi. Kendi sinema filmi ve dizi projelerimizin yapımcısıyız; ayrıca ulusal ve uluslararası yapımlara uygulayıcı yapımcılık ve prodüksiyon hizmetleri veriyoruz. Ekibimizin sektör deneyimi 15 yılı aşkındır."
    }
  ];

  return (
    <section className="pt-12 pb-20 relative">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          className="text-left lg:text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Sıkça Sorulan Sorular – Yeni Prodüksiyon
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-12">
          <div className="space-y-10">
            {faqs.slice(0, 6).map((faq, index) => (
              <motion.div
                key={faq.question}
                className="flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                viewport={{ once: true }}
              >
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black font-bold text-sm">?</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-2.5">{faq.question}</h3>
                  <p className="text-white/80 text-sm lg:text-base leading-relaxed font-light">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-10">
            {faqs.slice(6, 12).map((faq, index) => (
              <motion.div
                key={faq.question}
                className="flex gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                viewport={{ once: true }}
              >
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-black font-bold text-sm">?</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-2.5">{faq.question}</h3>
                  <p className="text-white/80 text-sm lg:text-base leading-relaxed font-light">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
