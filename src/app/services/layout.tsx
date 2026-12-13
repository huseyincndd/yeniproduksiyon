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

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
