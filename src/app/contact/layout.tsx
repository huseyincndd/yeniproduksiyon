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

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
