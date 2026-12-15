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
    about: `${CDN_BASE}/vitrin/yeni-produksiyon-hakkimizda-hero.webp`,
    services: `${CDN_BASE}/vitrin/yeni-produksiyon-hizmetler-hero.webp`,
    gallery: `${CDN_BASE}/vitrin/yeni-produksiyon-kamera-arkasi-hero.webp`,
    contact: `${CDN_BASE}/ofis/yeni-produksiyon-kadikoy-ofis-01.webp`,
    legal: `${CDN_BASE}/ofis/yeni-produksiyon-istanbul-yapim-ofisi-02.webp`,
  },

  sections: {
    homeAboutLeft: `${CDN_BASE}/vitrin/yeni-produksiyon-sinema-studyo-seti-01.webp`,
    homeAboutRight: `${CDN_BASE}/vitrin/yeni-produksiyon-film-produksiyon-seti-02.webp`,
    aboutIntro: `${CDN_BASE}/vitrin/yeni-produksiyon-yapim-sirketi-tanitim.webp`,
    aboutJourney: `${CDN_BASE}/vitrin/yeni-produksiyon-proje-anlatim-set.webp`,
    aboutApproach1: `${CDN_BASE}/vitrin/yeni-produksiyon-planli-uretim-studyo.webp`,
    aboutApproach2: `${CDN_BASE}/vitrin/yeni-produksiyon-set-guvenligi-studyo.webp`,
    aboutApproach3: `${CDN_BASE}/vitrin/yeni-produksiyon-sinema-kamerasi-gizlilik.webp`,
    aboutWhyChooseUs: `${CDN_BASE}/vitrin/yeni-produksiyon-uygulayici-yapimcilik-seti.webp`,
    aboutWhatWeDo: `${CDN_BASE}/vitrin/yeni-produksiyon-proje-turleri-sinema.webp`,
    turkeyMap: `${CDN_BASE}/logolar/yeni-produksiyon-turkiye-cekim-haritasi.webp`,
  },

  homeBehindTheScenes: [
    { id: 1, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-kirmizi-isik-studyo-seti.webp`, alt: 'Yeni Prodüksiyon kırmızı ışık ve stüdyo çekim seti' },
    { id: 2, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-gol-kenari-dis-mekan-seti.webp`, alt: 'Yeni Prodüksiyon göl kenarı dış mekân kamera ve yapım ekibi' },
    { id: 3, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-studyo-portre-cekimi.webp`, alt: 'Yeni Prodüksiyon stüdyo ışık kurulumu ve çekim hazırlığı' },
    { id: 4, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-studyo-isik-atmosferi.webp`, alt: 'Yeni Prodüksiyon stüdyo aydınlatma ve set atmosferi' },
    { id: 5, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-dolly-ve-kamera-kurulumu.webp`, alt: 'Yeni Prodüksiyon dış mekân dolly rayı ve sinema kamerası kurulumu' },
    { id: 6, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-monitor-ve-rayli-cekim.webp`, alt: 'Yeni Prodüksiyon set monitörü ve raylı kamera çekimi' },
    { id: 7, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-steadicam-dis-mekan-cekimi.webp`, alt: 'Yeni Prodüksiyon steadicam kamera operatörü ve dış mekân ekibi' },
    { id: 8, src: `${CDN_BASE}/setten-kareler/yeni-produksiyon-siklorama-studyo-kurulumu.webp`, alt: 'Yeni Prodüksiyon siklorama stüdyo ışık ve ekipman kurulumu' },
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
