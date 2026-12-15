// app/layout.tsx

import type { Metadata } from 'next'
import { Inter, Playfair_Display, Montserrat, Bebas_Neue, Lato, Poppins } from 'next/font/google'
import './globals.css'

// Ana metin fontu
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

// Başlık fontu
const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-playfair',
})

// Profesyonel başlık fontu
const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-montserrat',
})

// Yaratıcı başlık fontu
const bebasNeue = Bebas_Neue({ 
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas-neue',
})

// Modern metin fontu
const lato = Lato({ 
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
})

// Poppins fontu
const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://yeniproduksiyon.com.tr'),
  title: {
    default: 'Yeni Prodüksiyon | İstanbul Film, Dizi ve Reklam Yapım Şirketi',
    template: '%s | Yeni Prodüksiyon'
  },
  description: 'Yeni Prodüksiyon, İstanbul merkezli film, dizi, reklam ve dijital içerik yapım şirketi. Seçili projelerimizi inceleyin, projeniz için bize ulaşın.',
  authors: [{ name: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ' }],
  creator: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
  publisher: 'YENİ PRODÜKSİYON REKLAM HİZMETLERİ SANAYİ VE TİCARET LİMİTED ŞİRKETİ',
  alternates: {
    canonical: '/',
    languages: {
      'tr-TR': '/',
      'x-default': '/',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/images/yeni-produksiyon-logo-stacked.png',
    apple: '/images/yeni-produksiyon-logo-stacked.png',
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://yeniproduksiyon.com.tr',
    siteName: 'Yeni Prodüksiyon',
    title: 'Yeni Prodüksiyon | İstanbul Film, Dizi ve Reklam Yapım Şirketi',
    description: 'Yeni Prodüksiyon, İstanbul merkezli film, dizi, reklam ve dijital içerik yapım şirketi. Seçili projelerimizi inceleyin, projeniz için bize ulaşın.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yeni Prodüksiyon Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yeni Prodüksiyon | İstanbul Film, Dizi ve Reklam Yapım Şirketi',
    description: 'Yeni Prodüksiyon, İstanbul merkezli film, dizi, reklam ve dijital içerik yapım şirketi.',
    images: ['/images/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      {/* Font değişkenlerini body'e uygulayarak tüm projede kullanılabilir hale getiriyoruz */}
      <body className={`${inter.variable} ${playfair.variable} ${montserrat.variable} ${bebasNeue.variable} ${lato.variable} ${poppins.variable} font-sans bg-[#121212]`}>
        {children}
      </body>
    </html>
  )
}