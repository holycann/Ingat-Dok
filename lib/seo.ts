import { Metadata } from "next";

// Base configuration for all pages
export const baseMetadata: Metadata = {
  metadataBase: new URL("https://ingatdok.com"),
  title: {
    default: "IngatDok - Asisten Digital Dokumen Legal Indonesia",
    template: "%s | IngatDok",
  },
  description:
    "AI-powered reminder untuk dokumen legal Indonesia. Ekstrak otomatis, dapat reminder sebelum expire, dan manajemen dokumen cerdas.",
  keywords: [
    "dokumen legal",
    "SIM",
    "STNK",
    "passport",
    "reminder",
    "AI OCR",
    "Indonesia",
    "manajemen dokumen",
    "pengecekan dokumen",
  ],
  authors: [{ name: "Holycan", url: "https://holycan.com" }],
  creator: "Holycan",
  publisher: "Kawasan Digital",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://ingatdok.com",
    title: "IngatDok - Asisten Digital Dokumen Legal Indonesia",
    description:
      "AI-powered reminder untuk SIM, STNK, passport, dan dokumen legal. Upload, ekstrak otomatis, dapat reminder sebelum expire.",
    siteName: "IngatDok",
    images: [
      {
        url: "/images/Logo.png",
        width: 1200,
        height: 630,
        alt: "IngatDok - Asisten Digital Dokumen Legal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IngatDok - Asisten Digital Dokumen Legal Indonesia",
    description:
      "AI-powered reminder untuk SIM, STNK, passport, dan dokumen legal. Upload, ekstrak otomatis, dapat reminder sebelum expire.",
    images: ["/images/ingatdok-og.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png" }],
    other: [
      {
        rel: "mask-icon",
        url: "/favicon/safari-pinned-tab.svg",
        color: "#5bbad5",
      },
    ],
  },
  manifest: "/favicon/site.webmanifest",
  generator: "Next.js",
  applicationName: "IngatDok",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Function to generate page-specific metadata
export function generatePageMetadata(
  overrides: Partial<Metadata> = {}
): Metadata {
  return {
    ...baseMetadata,
    ...overrides,
  };
}

// Specific page metadata generators
export function generateAboutPageMetadata(): Metadata {
  return generatePageMetadata({
    title: "Tentang - Solusi Manajemen Dokumen Cerdas",
    description:
      "IngatDok adalah startup teknologi Indonesia yang membantu Anda mengelola dokumen legal dengan cerdas menggunakan AI. Temukan misi, visi, dan tim kami.",
    keywords: [
      "manajemen dokumen AI",
      "startup teknologi Indonesia",
      "reminder dokumen",
      "solusi digital dokumen",
      "teknologi OCR",
      "inovasi manajemen dokumen",
    ],
    openGraph: {
      ...baseMetadata.openGraph,
      title: "Tentang IngatDok - Solusi Manajemen Dokumen Cerdas",
      description:
        "IngatDok adalah startup teknologi Indonesia yang membantu Anda mengelola dokumen legal dengan cerdas menggunakan AI. Temukan misi, visi, dan tim kami.",
      url: "https://ingatdok.com/about",
    },
    twitter: {
      ...baseMetadata.twitter,
      title: "Tentang IngatDok - Solusi Manajemen Dokumen Cerdas",
      description:
        "IngatDok adalah startup teknologi Indonesia yang membantu Anda mengelola dokumen legal dengan cerdas menggunakan AI. Temukan misi, visi, dan tim kami.",
    },
    alternates: {
      canonical: "https://ingatdok.com/about",
    },
  });
}

export function generatePrivacyPageMetadata(): Metadata {
  return generatePageMetadata({
    title: "Kebijakan Privasi - Perlindungan Data Pengguna",
    description:
      "Komitmen IngatDok dalam melindungi data pribadi dan dokumen sensitif Anda. Temukan detail lengkap tentang keamanan, penggunaan, dan hak privasi Anda.",
    keywords: [
      "kebijakan privasi",
      "perlindungan data",
      "keamanan dokumen",
      "privasi digital",
      "manajemen dokumen Indonesia",
      "enkripsi data",
      "hak privasi pengguna",
    ],
    openGraph: {
      ...baseMetadata.openGraph,
      title: "Kebijakan Privasi IngatDok - Perlindungan Data Pengguna",
      description:
        "Komitmen IngatDok dalam melindungi data pribadi dan dokumen sensitif Anda. Temukan detail lengkap tentang keamanan, penggunaan, dan hak privasi Anda.",
      url: "https://ingatdok.com/privacy",
    },
    twitter: {
      ...baseMetadata.twitter,
      title: "Kebijakan Privasi IngatDok - Perlindungan Data Pengguna",
      description:
        "Komitmen IngatDok dalam melindungi data pribadi dan dokumen sensitif Anda. Temukan detail lengkap tentang keamanan, penggunaan, dan hak privasi Anda.",
    },
    alternates: {
      canonical: "https://ingatdok.com/privacy",
    },
  });
}

export function generateTermsPageMetadata(): Metadata {
  return generatePageMetadata({
    title: "Syarat & Ketentuan",
    description:
      "Kebijakan resmi dan syarat penggunaan layanan Ingat Dok - Asisten digital manajemen dokumen legal Indonesia.",
    keywords: [
      "syarat penggunaan",
      "ketentuan layanan",
      "kebijakan IngatDok",
      "manajemen dokumen",
      "dokumen legal Indonesia",
      "privasi digital",
      "perjanjian pengguna",
    ],
    openGraph: {
      ...baseMetadata.openGraph,
      title: "Syarat & Ketentuan IngatDok",
      description:
        "Kebijakan resmi dan syarat penggunaan layanan IngatDok - Asisten digital manajemen dokumen legal Indonesia.",
      url: "https://ingatdok.com/terms",
    },
    twitter: {
      ...baseMetadata.twitter,
      title: "Syarat & Ketentuan IngatDok",
      description:
        "Kebijakan resmi dan syarat penggunaan layanan IngatDok - Asisten digital manajemen dokumen legal Indonesia.",
    },
    alternates: {
      canonical: "https://ingatdok.com/terms",
    },
  });
}
