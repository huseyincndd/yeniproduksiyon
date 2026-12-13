import type { Metadata } from 'next';

const title = 'Hakkımızda | Yeni Prodüksiyon – İstanbul Film ve Dizi Yapım Şirketi';
const description =
  "2019'da İstanbul'da kurulan Yeni Prodüksiyon; sinema filmi ve dizi yapımcılığı, ulusal ve uluslararası uygulayıcı yapımcılık ve prodüksiyon hizmetleri sunar.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: '/about',
    siteName: 'Yeni Prodüksiyon',
    title,
    description,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yeni Prodüksiyon Hakkımızda',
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

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Yeni Prodüksiyon ne iş yapar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yeni Prodüksiyon, 2019'da İstanbul'da kurulan bir film ve dizi yapım şirketidir. Sinema filmi ve dizi yapımcılığı yapar; ulusal ve uluslararası yapımlara uygulayıcı yapımcılık ve prodüksiyon hizmetleri, markalara reklam filmi yapımı sunar.",
      },
    },
    {
      '@type': 'Question',
      name: 'Ekibinizin sektör deneyimi nedir?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yeni Prodüksiyon 2019'da İstanbul'da kuruldu; ekibimiz ise 15 yılı aşkın süredir sinema, dizi ve reklam yapımlarında yapımcılık ve prodüksiyon yönetimi yapıyor.",
      },
    },
    {
      '@type': 'Question',
      name: 'İstanbul dışında çekim yapıyor musunuz?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Evet. Merkezimiz İstanbul'dur; projenin ihtiyacına göre Türkiye'nin farklı şehirlerinde ekip, ekipman ve konaklama dahil çekim organizasyonu yapıyoruz.",
      },
    },
    {
      '@type': 'Question',
      name: "Türkiye'de çekim yapacak yabancı yapımlara hizmet veriyor musunuz?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Evet. Uygulayıcı yapımcılık kapsamında yerel bütçe, ekip, lokasyon, çekim izinleri, ekipman ve set yönetimi sağlıyor; ekipman girişi (ATA karnesi) süreçlerinde koordinasyon yapıyoruz.',
      },
    },
    {
      '@type': 'Question',
      name: 'Uygulayıcı yapımcılık (line production) nedir?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bir film ya da dizinin bir ülkedeki çekiminin operasyonel ve teknik tarafının yönetilmesidir: yerel bütçe, çekim planı, ekip, lokasyon, izin, ekipman ve set organizasyonu. Yaratıcı kararlar projenin yapımcısında kalır.',
      },
    },
    {
      '@type': 'Question',
      name: 'Yapımcı olarak hangi aşamalarda yer alıyorsunuz?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kendi projelerimizde tüm aşamalarda: proje dosyası, finansman yapısı, ön prodüksiyon, çekim, post-prodüksiyon ve yayın teslimi. İş ortaklarımızın projelerinde yalnızca ihtiyaç duyulan aşamada da çalışıyoruz.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ortak yapım ve proje tekliflerini nasıl değerlendiriyorsunuz?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Proje dosyası, tretman veya senaryoyu info@yeniproduksiyon.com.tr adresinden kabul ediyoruz. Ortak yapım tekliflerini proje dosyası ve finansman yapısıyla birlikte değerlendiriyoruz.',
      },
    },
    {
      '@type': 'Question',
      name: 'Prodüksiyon bütçesi nasıl belirleniyor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Çekim günü sayısı, lokasyonlar, ekip, ekipman ve post-prodüksiyon kapsamına göre. Teklif aşamasında özet ve kalem kalem detaylı bütçe paylaşıyoruz.',
      },
    },
    {
      '@type': 'Question',
      name: 'Post-prodüksiyon sürecini nasıl yönetiyorsunuz?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kurgu, renk düzenleme, ses tasarımı ve miksaj, görsel efekt ve kalite kontrol süreçlerini koordine ediyor; işi yayıncının ya da platformun teknik şartnamesine uygun teslim ediyoruz.',
      },
    },
    {
      '@type': 'Question',
      name: 'Uygulayıcı yapımcılık için teklif almak için ne gerekiyor?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Senaryo veya çekim dökümü, çekim tarihleri, lokasyon ihtiyacı ve teslim formatları. Bu bilgilerle en kısa sürede ön bütçe ve takvim paylaşıyoruz.',
      },
    },
    {
      '@type': 'Question',
      name: 'Lokasyon ve çekim izinleri konusunda destek veriyor musunuz?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Evet. Lokasyon araştırması, teknik keşif ve belediye ile ilgili kurumlardan alınan çekim izinlerinin takibi prodüksiyon hizmetlerimizin parçasıdır.',
      },
    },
    {
      '@type': 'Question',
      name: 'Yeni Prodüksiyon bir yapım şirketi mi, prodüksiyon şirketi mi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Her ikisi. Kendi sinema filmi ve dizi projelerimizin yapımcısıyız; ayrıca ulusal ve uluslararası yapımlara uygulayıcı yapımcılık ve prodüksiyon hizmetleri veriyoruz. Ekibimizin sektör deneyimi 15 yılı aşkındır.',
      },
    },
  ],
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
      name: 'Hakkımızda',
      item: 'https://yeniproduksiyon.com.tr/about',
    },
  ],
};

export default function AboutLayout({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      {children}
    </>
  );
}
