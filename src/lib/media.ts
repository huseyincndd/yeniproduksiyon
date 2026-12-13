export const CDN_BASE = 'https://villaqrmenu.b-cdn.net/yeniproduksiyon';

export const MEDIA = {
  office: [
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-kadikoy-ofis-01.webp`, alt: 'Yeni Prodüksiyon Kadıköy ofis çalışma alanı' },
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-istanbul-yapim-ofisi-02.webp`, alt: 'Yeni Prodüksiyon İstanbul yapım ofisi' },
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-toplanti-alani-03.webp`, alt: 'Yeni Prodüksiyon toplantı ve proje görüşme alanı' },
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-senaryo-gelistirme-odasi-04.webp`, alt: 'Yeni Prodüksiyon senaryo ve proje geliştirme odası' },
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-produksiyon-planlama-05.webp`, alt: 'Yeni Prodüksiyon prodüksiyon planlama alanı' },
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-ortak-yapim-ofisi-06.webp`, alt: 'Yeni Prodüksiyon ortak yapım görüşme alanı' },
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-on-produksiyon-alani-07.webp`, alt: 'Yeni Prodüksiyon ön prodüksiyon ve bütçe planlama alanı' },
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-kurgu-degerlendirme-08.webp`, alt: 'Yeni Prodüksiyon kurgu ve değerlendirme alanı' },
    { src: `${CDN_BASE}/ofis/yeni-produksiyon-kadikoy-studyo-09.webp`, alt: 'Yeni Prodüksiyon Kadıköy ofisinden görünüm' },
  ],

  heroes: {
    about: `${CDN_BASE}/setten-kareler/yeni-produksiyon-sinema-seti-istanbul.webp`,
    services: `${CDN_BASE}/setten-kareler/yeni-produksiyon-dizi-cekimi-istanbul.webp`,
    gallery: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-hero.webp`,
    contact: `${CDN_BASE}/ofis/yeni-produksiyon-kadikoy-ofis-01.webp`,
    legal: `${CDN_BASE}/ofis/yeni-produksiyon-istanbul-yapim-ofisi-02.webp`,
  },

  sections: {
    homeAboutLeft: `${CDN_BASE}/setten-kareler/yeni-produksiyon-film-studyo-cekim-01.webp`,
    homeAboutRight: `${CDN_BASE}/setten-kareler/yeni-produksiyon-film-studyo-cekim-02.webp`,
    aboutIntro: `${CDN_BASE}/setten-kareler/yeni-produksiyon-set-ekibi-hazirlik.webp`,
    aboutJourney: `${CDN_BASE}/setten-kareler/yeni-produksiyon-ekip-cekim-hazirligi.webp`,
    aboutApproach1: `${CDN_BASE}/setten-kareler/yeni-produksiyon-planli-uretim-seti.webp`,
    aboutApproach2: `${CDN_BASE}/setten-kareler/yeni-produksiyon-set-guvenligi-cekim.webp`,
    aboutApproach3: `${CDN_BASE}/setten-kareler/yeni-produksiyon-gizlilik-produksiyon-seti.webp`,
    aboutWhyChooseUs: `${CDN_BASE}/setten-kareler/yeni-produksiyon-uygulayici-yapim-seti.webp`,
    aboutWhatWeDo: `${CDN_BASE}/setten-kareler/yeni-produksiyon-studyo-produksiyon-ekibi.webp`,
    turkeyMap: `${CDN_BASE}/logolar/yeni-produksiyon-turkiye-cekim-haritasi.webp`,
  },

  homeBehindTheScenes: [
    { id: 1, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-01.webp`, alt: 'Yeni Prodüksiyon hazırlık ve ışık kurulumu' },
    { id: 2, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-02.webp`, alt: 'Yeni Prodüksiyon kamera ekibi çekim anı' },
    { id: 3, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-03.webp`, alt: 'Yeni Prodüksiyon reklam filmi set atmosferi' },
    { id: 4, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-04.webp`, alt: 'Yeni Prodüksiyon yönetmen ve görüntü yönetmeni' },
    { id: 5, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-05.webp`, alt: 'Yeni Prodüksiyon stüdyo dekor ve sahne düzeni' },
    { id: 6, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-06.webp`, alt: 'Yeni Prodüksiyon dış mekân prodüksiyon ekibi' },
    { id: 7, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-07.webp`, alt: 'Yeni Prodüksiyon ses kayıt ve çekim hazırlığı' },
    { id: 8, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kamera-arkasi-08.webp`, alt: 'Yeni Prodüksiyon post-prodüksiyon ve monitör kontrolü' },
  ],

  galleryFrames: Array.from({ length: 63 }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    return {
      src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-set-karesi-${num}.webp`,
      title: `Set Karesi #${i + 1}`,
      alt: `Yeni Prodüksiyon kamera arkası set karesi ${i + 1}`,
    };
  }),

  projectPosters: Array.from({ length: 16 }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    const categories = ['SİNEMA', 'DİZİ', 'REKLAM', 'DİJİTAL'];
    return {
      id: i + 1,
      title: `Seçili Yapım ${i + 1}`,
      category: categories[i % categories.length],
      year: '2026',
      poster: `${CDN_BASE}/projeler/yeni-produksiyon-secili-proje-${num}.webp`,
    };
  }),

  commercialTop: Array.from({ length: 17 }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    return {
      src: `${CDN_BASE}/calismalar/yeni-produksiyon-calisma-${num}.webp`,
      alt: `Yeni Prodüksiyon reklam ve film projesi ${i + 1}`,
    };
  }),

  commercialBottom: Array.from({ length: 16 }, (_, i) => {
    const num = String(i + 18).padStart(2, '0');
    return {
      src: `${CDN_BASE}/calismalar/yeni-produksiyon-calisma-${num}.webp`,
      alt: `Yeni Prodüksiyon reklam ve film projesi ${i + 18}`,
    };
  }),

  channelLogos: Array.from({ length: 9 }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    return {
      src: `${CDN_BASE}/logolar/yeni-produksiyon-yayin-kanali-${num}.webp`,
      alt: `Yeni Prodüksiyon yayın kanalı iş birliği ${i + 1}`,
    };
  }),

  brandLogos: [
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-ajet.webp`, name: 'AJet' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-allianz.webp`, name: 'Allianz' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-birevim.webp`, name: 'Birevim' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-denizbank.webp`, name: 'DenizBank' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-doritos.webp`, name: 'Doritos' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-eti.webp`, name: 'Eti' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-ford.webp`, name: 'Ford' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-fuzulev.webp`, name: 'Fuzul Ev' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-gap.webp`, name: 'Gap' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-getir.webp`, name: 'Getir' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-halkbank.webp`, name: 'Halkbank' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-lays.webp`, name: "Lay's" },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-mcdonalds.webp`, name: "McDonald's" },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-nescafe.webp`, name: 'Nescafe' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-pegasus.webp`, name: 'Pegasus' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-pepsi.webp`, name: 'Pepsi' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-petrol-ofisi.webp`, name: 'Petrol Ofisi' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-renault.webp`, name: 'Renault' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-rexona.webp`, name: 'Rexona' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-shell.webp`, name: 'Shell' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-trendyol.webp`, name: 'Trendyol' },
    { src: `${CDN_BASE}/logolar/yeni-produksiyon-marka-ulker.webp`, name: 'Ülker' },
  ],
};
