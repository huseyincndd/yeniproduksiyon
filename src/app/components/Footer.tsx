"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const Footer = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    subject: 'Reklam',
    message: ''
  });

  const [aydinlatmaConsent, setAydinlatmaConsent] = useState(false);
  const [acikRizaConsent, setAcikRizaConsent] = useState(false);
  const [showConsentError, setShowConsentError] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('TR');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectSubjects = ['Sinema', 'Dizi', 'Reklam', 'Dijital', 'Diğer'];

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
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aydinlatmaConsent || !acikRizaConsent) {
      setShowConsentError(true);
      return;
    }
    setShowConsentError(false);
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setFormData({ fullName: '', company: '', email: '', phone: '', subject: 'Reklam', message: '' });
    setAydinlatmaConsent(false);
    setAcikRizaConsent(false);
    setIsSubmitting(false);
    setSubmitSuccess(true);
  };

  const navItems = [
    { id: 'home', label: 'Ana Sayfa', href: '/' },
    { id: 'about', label: 'Hakkımızda', href: '/about' },
    { id: 'services', label: 'Neler Yapıyoruz', href: '/services' },
    { id: 'behind-the-scenes', label: 'Kamera Arkası', href: '/settenkareler' },
    { id: 'contact', label: 'İletişim', href: '/contact' }
  ];

  return (
    <footer className="bg-black text-white relative overflow-hidden border-t border-white/10">
      <div className="relative z-10">
        <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Sol Sütun */}
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="mb-6">
                  <Link href="/" className="inline-block">
                    <Image
                      src="/images/yeni-produksiyon-logo.png"
                      alt="Yeni Prodüksiyon Logo"
                      width={220}
                      height={64}
                      className="h-12 w-auto object-contain"
                    />
                  </Link>
                </div>
                <p className="text-base lg:text-lg text-white/80 leading-relaxed mb-4 max-w-md font-light">
                  İstanbul merkezli film, dizi, reklam ve dijital içerik yapım şirketi.
                </p>
                <p className="text-xs tracking-[0.12em] text-white/50 font-medium leading-relaxed max-w-md">
                  YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl font-semibold mb-6 text-white">Sayfalar</h2>
                <div className="space-y-3">
                  {navItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-white/70 rounded-full" />
                      <Link href={item.href} className="text-white/80 hover:text-white transition-colors">
                        {item.label}
                      </Link>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Orta Sütun - Form */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl font-semibold mb-6 text-white">İletişim Formu</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Ad Soyad"
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all"
                  />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Firma"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all"
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="E-posta"
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all"
                  />
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 country-selector">
                      <button
                        type="button"
                        onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                        className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                      >
                        <img
                          src={selectedCountryData?.flag}
                          alt={selectedCountryData?.name}
                          className="w-4 h-3 object-cover rounded-sm"
                        />
                        <span className="text-sm font-medium">{selectedCountryData?.dialCode}</span>
                        <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                              className="w-full px-4 py-3 flex items-center gap-3 text-white hover:bg-white/10 transition-colors border-b border-white/10 last:border-b-0"
                            >
                              <img src={country.flag} alt={country.name} className="w-4 h-3 object-cover rounded-sm" />
                              <span className="text-sm flex-1 text-left">{country.name}</span>
                              <span className="text-sm font-medium">{country.dialCode}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        setFormData(prev => ({ ...prev, phone: value }));
                      }}
                      placeholder="Telefon"
                      required
                      pattern="[0-9]*"
                      inputMode="numeric"
                      className="w-full pl-24 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all"
                    />
                  </div>

                  <select
                    name="subject"
                    aria-label="Proje Konusu"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-zinc-900 border border-white/20 rounded-xl text-white focus:outline-none focus:border-white/60 transition-all"
                  >
                    {projectSubjects.map((subj) => (
                      <option key={subj} value={subj} className="bg-zinc-900 text-white">
                        Proje Konusu: {subj}
                      </option>
                    ))}
                  </select>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Mesaj"
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all resize-none"
                  />

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="footer-aydinlatma"
                        checked={aydinlatmaConsent}
                        onChange={(e) => {
                          setAydinlatmaConsent(e.target.checked);
                          if (e.target.checked && acikRizaConsent) setShowConsentError(false);
                        }}
                        className="mt-1 w-4 h-4 text-white bg-white/10 border-white/20 rounded focus:ring-white focus:ring-2"
                      />
                      <label htmlFor="footer-aydinlatma" className="text-white/80 text-sm leading-relaxed">
                        <Link href="/legal/aydinlatma-metni" className="text-white hover:text-white/80 transition-colors underline">
                          Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni
                        </Link>&apos;ni okudum ve anladım. <span className="text-white/50">*</span>
                      </label>
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="footer-acik-riza"
                        checked={acikRizaConsent}
                        onChange={(e) => {
                          setAcikRizaConsent(e.target.checked);
                          if (e.target.checked && aydinlatmaConsent) setShowConsentError(false);
                        }}
                        className="mt-1 w-4 h-4 text-white bg-white/10 border-white/20 rounded focus:ring-white focus:ring-2"
                      />
                      <label htmlFor="footer-acik-riza" className="text-white/80 text-sm leading-relaxed">
                        Kişisel verilerimin işlenmesine ilişkin{' '}
                        <Link href="/legal/acik-riza-onayi" className="text-white hover:text-white/80 transition-colors underline">
                          Açık Rıza Onayı
                        </Link>&apos;nı okudum ve kabul ediyorum. <span className="text-white/50">*</span>
                      </label>
                    </div>
                  </div>

                  {showConsentError && (
                    <div className="text-red-400 text-sm">
                      Lütfen Aydınlatma Metni ve Açık Rıza Onayı kutucuklarının her ikisini de işaretleyiniz.
                    </div>
                  )}

                  {submitSuccess && (
                    <div className="text-emerald-400 text-sm bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3">
                      Mesajınız alındı. En kısa sürede dönüş yapacağız.
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
                  </motion.button>
                </form>
              </motion.div>
            </div>

            {/* Sağ Sütun */}
            <div className="space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl font-semibold mb-6 text-white">İletişim Bilgileri</h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">E-posta</p>
                      <a href="mailto:info@yeniproduksiyon.com.tr" className="text-white/80 hover:text-white transition-colors">
                        info@yeniproduksiyon.com.tr
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">Telefon</p>
                      <p className="text-white/80">+90 (216) 000 00 00</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium">Adres</p>
                      <p className="text-white/80 text-sm leading-relaxed">
                        MERDİVENKÖY MAH. DİKYOL SK. B BLOK NO:2 İÇ KAPI NO:179 KADIKÖY/İSTANBUL
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl font-semibold mb-4 text-white">Konum</h2>
                <div className="relative w-full h-60 rounded-2xl overflow-hidden border border-white/10">
                  <iframe
                    src="https://maps.google.com/maps?q=Merdivenk%C3%B6y%20Mah.%20Dikyol%20Sk.%20No:2%20Kad%C4%B1k%C3%B6y%20%C4%B0stanbul&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(100%) brightness(0.8) contrast(1.15)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Yeni Prodüksiyon Kadıköy İstanbul Konumu"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <p className="text-white/60 text-sm text-center lg:text-left">
                © 2019 - 2026 Yeni Prodüksiyon · YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-4 lg:gap-6 text-sm">
                <Link href="/legal/kvkk-politikasi" className="text-white/60 hover:text-white transition-colors whitespace-nowrap">KVKK</Link>
                <Link href="/legal/gizlilik-politikasi" className="text-white/60 hover:text-white transition-colors whitespace-nowrap">Gizlilik Politikası</Link>
                <Link href="/legal/cerez-politikasi" className="text-white/60 hover:text-white transition-colors whitespace-nowrap">Çerez Politikası</Link>
                <Link href="/legal/aydinlatma-metni" className="text-white/60 hover:text-white transition-colors whitespace-nowrap">Aydınlatma Metni</Link>
                <Link href="/legal/acik-riza-onayi" className="text-white/60 hover:text-white transition-colors whitespace-nowrap">Açık Rıza Onayı</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
