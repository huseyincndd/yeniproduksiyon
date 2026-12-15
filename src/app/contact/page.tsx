"use client";

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import CreativeFlowSection from '../components/CreativeFlowSection';
import Footer from '../components/Footer';
import { MEDIA } from '../../lib/media';

const contactSlogans = [
  "Sinema Filmi",
  "Dizi",
  "Yapımcılık",
  "Ortak Yapım",
  "Uygulayıcı Yapımcılık",
  "Prodüksiyon Hizmetleri",
  "Reklam Filmi",
  "Post-Prodüksiyon"
];

const subjectOptions = [
  "Sinema Filmi / Dizi Projesi",
  "Ortak Yapım Teklifi",
  "Uygulayıcı Yapımcılık (Line Production)",
  "Prodüksiyon Hizmetleri (Lokasyon, İzin, Ekip)",
  "Reklam Filmi Yapımı",
  "Post-Prodüksiyon Koordinasyonu",
  "Basın ve Medya",
  "Diğer"
];

const requestGuides = [
  {
    title: "Ortak yapım veya proje teklifi",
    detail: "proje dosyası, tretman ya da senaryo; projenin geliştirme aşaması ve varsa finansman yapısı."
  },
  {
    title: "Uygulayıcı yapımcılık",
    detail: "senaryo veya çekim dökümü, çekim tarihleri, lokasyon ihtiyacı, gelecek ekibin büyüklüğü ve teslim formatları."
  },
  {
    title: "Prodüksiyon hizmetleri",
    detail: "ihtiyaç duyduğunuz aşama (lokasyon, izin, ekip, ekipman, post-prodüksiyon) ve tarihler."
  },
  {
    title: "Reklam filmi",
    detail: "brief, çekim tarihi ve yayın mecraları."
  }
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    fileLink: ''
  });

  const [aydinlatmaConsent, setAydinlatmaConsent] = useState(false);
  const [acikRizaConsent, setAcikRizaConsent] = useState(false);
  const [showConsentError, setShowConsentError] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [selectedCountry, setSelectedCountry] = useState('TR');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const countries = [
    { code: 'TR', name: 'Türkiye', dialCode: '+90', flag: 'https://flagcdn.com/w20/tr.png' },
    { code: 'US', name: 'United States', dialCode: '+1', flag: 'https://flagcdn.com/w20/us.png' },
    { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: 'https://flagcdn.com/w20/gb.png' },
    { code: 'DE', name: 'Germany', dialCode: '+49', flag: 'https://flagcdn.com/w20/de.png' },
    { code: 'FR', name: 'France', dialCode: '+33', flag: 'https://flagcdn.com/w20/fr.png' },
    { code: 'IT', name: 'Italy', dialCode: '+39', flag: 'https://flagcdn.com/w20/it.png' },
    { code: 'ES', name: 'Spain', dialCode: '+34', flag: 'https://flagcdn.com/w20/es.png' },
    { code: 'NL', name: 'Netherlands', dialCode: '+31', flag: 'https://flagcdn.com/w20/nl.png' }
  ];

  const selectedCountryData = countries.find(country => country.code === selectedCountry);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.country-selector')) {
        setShowCountryDropdown(false);
      }
    };

    if (showCountryDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCountryDropdown]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!aydinlatmaConsent || !acikRizaConsent) {
      setShowConsentError(true);
      return;
    }

    setShowConsentError(false);
    setSubmitStatus('idle');
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setFormData({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        fileLink: ''
      });
      setAydinlatmaConsent(false);
      setAcikRizaConsent(false);
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const directionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=MERD%C4%B0VENK%C3%96Y+MAH.+D%C4%B0KYOL+SK.+B+BLOK+NO:2+KADIK%C3%96Y+%C4%B0STANBUL';

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <Header />

      <div className="relative z-10">
        {/* 2. Açılış */}
        <section className="relative pt-24 pb-16 lg:pt-44 lg:pb-28 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={MEDIA.heroes.contact}
              alt="Yeni Prodüksiyon ofisi, İstanbul"
              className="w-full h-full object-cover filter grayscale"
            />
            <div className="absolute inset-0 bg-black/80" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl pt-8 lg:pt-16 mx-0 lg:mx-auto"
            >
              <div className="flex items-center gap-6 mb-6">
                <span className="uppercase tracking-[0.22em] text-sm text-white/80">İLETİŞİM</span>
                <span className="h-px w-28 bg-white/40" />
              </div>

              <h1 className="font-extrabold text-white leading-[1.03] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-poppins">
                Yeni Prodüksiyon ile iletişime geçin.
              </h1>

              <p className="mt-8 max-w-3xl text-white/80 text-base md:text-lg lg:text-xl leading-relaxed font-light">
                Ortak yapım teklifiniz, proje dosyanız, Türkiye&apos;deki çekim planınız ya da bir reklam filmi brief&apos;iniz için bize yazın; en kısa sürede ilgili yapımcı size dönsün.
              </p>
            </motion.div>
          </div>
        </section>

        {/* 3. Kayan Şerit */}
        <div className="pb-2 lg:pb-3 bg-black">
          <CreativeFlowSection
            duration={45}
            className="py-0"
            noBg={true}
            slogans={contactSlogans}
          />
        </div>

        {/* 4, 5, 6. İletişim İçeriği & Form */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

              {/* Sol Sütun - Rehber & İletişim Bilgileri & Harita */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="lg:col-span-5 space-y-10"
              >
                <div>
                  <div className="text-xs font-semibold tracking-[0.25em] text-white/55 uppercase mb-3 font-montserrat">
                    İLETİŞİM
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5 leading-tight">
                    Yeni Prodüksiyon Adres ve İletişim Bilgileri
                  </h2>
                  <p className="text-white/80 text-base leading-relaxed mb-6">
                    Talebinizi doğru kişiye hızlı ulaştırmak için mesajınıza aşağıdaki bilgileri eklemeniz yeterli:
                  </p>

                  <div className="space-y-4">
                    {requestGuides.map((item) => (
                      <div
                        key={item.title}
                        className="p-4 rounded-xl bg-white/[0.04] border border-white/10"
                      >
                        <p className="text-sm text-white/85 leading-relaxed">
                          <span className="font-semibold text-white">{item.title}:</span> {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. İletişim Bilgileri */}
                <div className="p-6 lg:p-7 rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/10 space-y-5">
                  <h3 className="text-xl font-bold text-white">İletişim Bilgileri</h3>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-1">Ticari Unvan</p>
                    <p className="text-white font-medium leading-relaxed">
                      YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-1">E-posta</p>
                    <a
                      href="mailto:info@yeniproduksiyon.com.tr"
                      className="text-white/90 hover:text-white transition-colors"
                    >
                      info@yeniproduksiyon.com.tr
                    </a>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/50 mb-1">Adres</p>
                    <p className="text-white/90 text-sm leading-relaxed">
                      MERDİVENKÖY MAH. DİKYOL SK. B BLOK NO:2 İÇ KAPI NO:179 KADIKÖY/İSTANBUL
                    </p>
                  </div>

                  {/* Harita + YOL TARİFİ AL */}
                  <div className="pt-2 space-y-4">
                    <div className="relative w-full h-56 rounded-xl overflow-hidden border border-white/10">
                      <iframe
                        src="https://maps.google.com/maps?q=Merdivenk%C3%B6y%20Mah.%20Dikyol%20Sk.%20No:2%20Kad%C4%B1k%C3%B6y%20%C4%B0stanbul&t=&z=16&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'grayscale(100%) brightness(0.8) contrast(1.15)' }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Yeni Prodüksiyon ofisinin haritadaki konumu, Kadıköy, İstanbul"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl border border-white/25 text-white text-sm font-semibold tracking-wider uppercase hover:bg-white hover:text-black transition-all duration-300"
                    >
                      <span>YOL TARİFİ AL</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Sağ Sütun - 5. Form */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                viewport={{ once: true }}
                className="lg:col-span-7 bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/10 rounded-2xl p-6 sm:p-8 lg:p-10"
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8">
                  Projenizi anlatın.
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-sm text-white/80 mb-2">
                        Ad Soyad <span className="text-white/50">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Adınız Soyadınız"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm text-white/80 mb-2">
                        Firma
                      </label>
                      <input
                        id="company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Firma / Yapım Şirketi / Ajans"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-sm text-white/80 mb-2">
                        E-posta <span className="text-white/50">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="E-Posta Adresiniz"
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm text-white/80 mb-2">
                        Telefon
                      </label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 country-selector">
                          <button
                            type="button"
                            onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                            className="flex items-center gap-2 text-white/75 hover:text-white transition-colors"
                          >
                            <img
                              src={selectedCountryData?.flag}
                              alt={selectedCountryData?.name || 'Türkiye'}
                              className="w-4 h-3 object-cover rounded-sm"
                            />
                            <span className="text-sm font-medium">{selectedCountryData?.dialCode}</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>

                          {showCountryDropdown && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-black border border-white/20 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto">
                              {countries.map((country) => (
                                <button
                                  key={country.code}
                                  type="button"
                                  onClick={() => {
                                    setSelectedCountry(country.code);
                                    setShowCountryDropdown(false);
                                  }}
                                  className="w-full px-4 py-2.5 flex items-center gap-3 text-white hover:bg-white/10 transition-colors border-b border-white/10 last:border-b-0"
                                >
                                  <img
                                    src={country.flag}
                                    alt={country.name}
                                    className="w-4 h-3 object-cover rounded-sm"
                                  />
                                  <span className="text-sm flex-1 text-left">{country.name}</span>
                                  <span className="text-sm font-medium">{country.dialCode}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={(e) => {
                            const value = e.target.value.replace(/[^0-9]/g, '');
                            setFormData(prev => ({ ...prev, phone: value }));
                          }}
                          placeholder="Telefon numaranız"
                          inputMode="numeric"
                          className="w-full pl-24 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm text-white/80 mb-2">
                      Konu <span className="text-white/50">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-zinc-900 border border-white/20 rounded-xl text-white focus:outline-none focus:border-white transition-all"
                    >
                      <option value="" disabled>
                        Konu seçiniz
                      </option>
                      {subjectOptions.map((option) => (
                        <option key={option} value={option} className="bg-zinc-900 text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm text-white/80 mb-2">
                      Mesaj <span className="text-white/50">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Projenin türü, çekim tarihleri, lokasyon ve teslim formatları"
                      rows={5}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/15 transition-all resize-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="fileLink" className="block text-sm text-white/80 mb-2">
                      Dosya bağlantısı <span className="text-white/50">(isteğe bağlı)</span>
                    </label>
                    <input
                      id="fileLink"
                      type="url"
                      name="fileLink"
                      value={formData.fileLink}
                      onChange={handleInputChange}
                      placeholder="Proje dosyası veya senaryo için paylaşım bağlantısı"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
                    />
                  </div>

                  {/* KVKK Ayrı Onay Kutuları */}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="contact-aydinlatma"
                        checked={aydinlatmaConsent}
                        onChange={(e) => {
                          setAydinlatmaConsent(e.target.checked);
                          if (e.target.checked && acikRizaConsent) {
                            setShowConsentError(false);
                          }
                        }}
                        className="mt-1 w-4 h-4 text-white bg-white/10 border-white/20 rounded focus:ring-white focus:ring-2"
                      />
                      <label htmlFor="contact-aydinlatma" className="text-white/80 text-sm leading-relaxed">
                        <Link
                          href="/legal/aydinlatma-metni"
                          className="text-white hover:text-white/80 transition-colors underline"
                        >
                          Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni
                        </Link>
                        &apos;ni okudum ve anladım. <span className="text-white/50">*</span>
                      </label>
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="contact-acik-riza"
                        checked={acikRizaConsent}
                        onChange={(e) => {
                          setAcikRizaConsent(e.target.checked);
                          if (e.target.checked && aydinlatmaConsent) {
                            setShowConsentError(false);
                          }
                        }}
                        className="mt-1 w-4 h-4 text-white bg-white/10 border-white/20 rounded focus:ring-white focus:ring-2"
                      />
                      <label htmlFor="contact-acik-riza" className="text-white/80 text-sm leading-relaxed">
                        Kişisel verilerimin işlenmesine ilişkin{' '}
                        <Link
                          href="/legal/acik-riza-onayi"
                          className="text-white hover:text-white/80 transition-colors underline"
                        >
                          Açık Rıza Onayı
                        </Link>
                        &apos;nı okudum ve kabul ediyorum. <span className="text-white/50">*</span>
                      </label>
                    </div>
                  </div>

                  {showConsentError && (
                    <div className="text-red-400 text-sm">
                      Lütfen Aydınlatma Metni ve Açık Rıza Onayı kutucuklarının her ikisini de işaretleyiniz.
                    </div>
                  )}

                  {submitStatus === 'success' && (
                    <div className="text-emerald-400 text-sm bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3">
                      Mesajınız bize ulaştı. Ekibimiz talebinizi değerlendirip en kısa sürede sizinle iletişime geçecek.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                      Mesajınız gönderilemedi. Lütfen tekrar deneyin ya da info@yeniproduksiyon.com.tr adresine yazın.
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {isSubmitting ? 'Gönderiliyor...' : 'Mesaj Gönder'}
                  </motion.button>

                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed pt-1">
                    Proje türünü, tahmini çekim dönemini ve lokasyon bilgisini kısaca paylaşmanız, size daha net bir ön değerlendirmeyle dönmemizi sağlar.
                  </p>
                </form>
              </motion.div>

            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;
