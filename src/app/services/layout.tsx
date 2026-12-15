import type { Metadata } from 'next';

const title = 'Neler Yapıyoruz | Yeni Prodüksiyon – Film ve Dizi Yapımcılığı, Uygulayıcı Yapımcılık';
const description =
  "Yeni Prodüksiyon; sinema filmi ve dizi yapımcılığı, Türkiye'de ulusal ve uluslararası yapımlar için uygulayıcı yapımcılık, prodüksiyon hizmetleri ve reklam filmi yapımı sunar.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: '/services',
    siteName: 'Yeni Prodüksiyon',
    title,
    description,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yeni Prodüksiyon Neler Yapıyoruz',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/og-image.png'],
  },
};

const breadcrumbStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Ana Sayfa',
      item: 'https://yeniproduksiyon.com.tr',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Neler Yapıyoruz',
      item: 'https://yeniproduksiyon.com.tr/services',
    },
  ],
};

const servicesStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Yeni Prodüksiyon Hizmetleri',
  itemListElement: [
    {
      '@type': 'Service',
      position: 1,
      name: 'Sinema Filmi Yapımcılığı',
      description:
        'Uzun metraj filmlerin geliştirme, finansman, ön prodüksiyon, çekim, post-prodüksiyon ve sinema gösterimi için DCP teslimi.',
      areaServed: 'TR',
      provider: {
        '@type': 'Organization',
        name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
        url: 'https://yeniproduksiyon.com.tr',
      },
    },
    {
      '@type': 'Service',
      position: 2,
      name: 'Dizi Yapımcılığı',
      description:
        'Televizyon kanalları ve dijital platformlar için proje dosyası, sezon bütçesi, çekim planı, set yönetimi ve bölüm teslimi.',
      areaServed: 'TR',
      provider: {
        '@type': 'Organization',
        name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
        url: 'https://yeniproduksiyon.com.tr',
      },
    },
    {
      '@type': 'Service',
      position: 3,
      name: 'Uygulayıcı Yapımcılık (Line Production)',
      description:
        "Türkiye'de çekim yapacak ulusal ve uluslararası yapımlar için yerel bütçe, ekip, lokasyon, çekim izinleri, ekipman ve set yönetimi.",
      areaServed: 'TR',
      provider: {
        '@type': 'Organization',
        name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
        url: 'https://yeniproduksiyon.com.tr',
      },
    },
    {
      '@type': 'Service',
      position: 4,
      name: 'Prodüksiyon Hizmetleri',
      description:
        'Ön prodüksiyon, lokasyon keşfi, çekim izinleri takibi, teknik ekip ve ekipman organizasyonu ve set yönetimi.',
      areaServed: 'TR',
      provider: {
        '@type': 'Organization',
        name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
        url: 'https://yeniproduksiyon.com.tr',
      },
    },
    {
      '@type': 'Service',
      position: 5,
      name: 'Reklam Filmi Yapımı',
      description:
        'Markalar ve reklam ajansları için teklif, bütçe, PPM, çekim, post-prodüksiyon ve televizyon/sinema yayın teslimi.',
      areaServed: 'TR',
      provider: {
        '@type': 'Organization',
        name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
        url: 'https://yeniproduksiyon.com.tr',
      },
    },
    {
      '@type': 'Service',
      position: 6,
      name: 'Post-Prodüksiyon Koordinasyonu',
      description:
        'Kurgu, renk düzenleme, ses tasarımı ve miksaj, VFX koordinasyonu, kalite kontrol ve master teslimi.',
      areaServed: 'TR',
      provider: {
        '@type': 'Organization',
        name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
        url: 'https://yeniproduksiyon.com.tr',
      },
    },
    {
      '@type': 'Service',
      position: 7,
      name: 'Ortak Yapım',
      description:
        'Yerli ve yabancı yapım şirketleriyle sinema filmi ve dizi projelerinde ortak yapımcılık.',
      areaServed: 'TR',
      provider: {
        '@type': 'Organization',
        name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
        url: 'https://yeniproduksiyon.com.tr',
      },
    },
    {
      '@type': 'Service',
      position: 8,
      name: 'Proje ve Senaryo Geliştirme',
      description:
        'Fikir, tretman, senaryo ve yayıncı ile finansörlere sunulacak proje dosyası geliştirme.',
      areaServed: 'TR',
      provider: {
        '@type': 'Organization',
        name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
        url: 'https://yeniproduksiyon.com.tr',
      },
    },
  ],
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesStructuredData) }}
      />
      {children}
    </>
  );
}
