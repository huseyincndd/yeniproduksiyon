import type { Metadata } from 'next';

const title = 'İletişim | Yeni Prodüksiyon – İstanbul Film ve Dizi Yapım Şirketi';
const description =
  'Yeni Prodüksiyon ile iletişime geçin: ortak yapım ve proje teklifleri, uygulayıcı yapımcılık, prodüksiyon hizmetleri ve reklam filmi talepleri. Kadıköy, İstanbul.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: '/contact',
    siteName: 'Yeni Prodüksiyon',
    title,
    description,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yeni Prodüksiyon İletişim',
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
      name: 'İletişim',
      item: 'https://yeniproduksiyon.com.tr/contact',
    },
  ],
};

const contactPageStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: title,
  description,
  url: 'https://yeniproduksiyon.com.tr/contact',
  mainEntity: {
    '@type': 'Organization',
    name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
    alternateName: 'Yeni Prodüksiyon',
    email: 'info@yeniproduksiyon.com.tr',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'MERDİVENKÖY MAH. DİKYOL SK. B BLOK NO:2 İÇ KAPI NO:179',
      addressLocality: 'KADIKÖY',
      addressRegion: 'İSTANBUL',
      addressCountry: 'TR',
    },
  },
};

export default function ContactLayout({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageStructuredData) }}
      />
      {children}
    </>
  );
}
