import type { Metadata } from 'next';

const title = 'Kamera Arkası | Yeni Prodüksiyon – Setten Kareler';
const description =
  'Yeni Prodüksiyon sinema filmi, dizi ve reklam setlerinden hazırlık ve çekim kareleri.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/settenkareler',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: '/settenkareler',
    siteName: 'Yeni Prodüksiyon',
    title,
    description,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yeni Prodüksiyon Kamera Arkası',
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
      name: 'Kamera Arkası',
      item: 'https://yeniproduksiyon.com.tr/settenkareler',
    },
  ],
};

export default function SettenKarelerLayout({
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
      {children}
    </>
  );
}
