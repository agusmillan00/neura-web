import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

export const metadata: Metadata = {
  title: "Neura — Psicología Contemporánea Online",
  description:
    "Terapia psicológica online con Laura Alonso Villanueva, Psicóloga General Sanitaria. Terapia individual, de parejas y orientación en crisis.",
  keywords:
    "psicóloga online, terapia online, psicología contemporánea, terapia individual, terapia de parejas, TCC, ACT, mindfulness, neuropsicología",
  authors: [{ name: "Laura Alonso Villanueva" }],
  robots: "index, follow",
  metadataBase: new URL("https://neurapsicologia.com"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://neurapsicologia.com",
    title: "Neura — Psicología Contemporánea Online",
    description:
      "Terapia psicológica online con enfoque integrador. Terapia individual, de parejas y orientación en crisis.",
    images: [{ url: "/images/logo_sinFondo.png" }],
    locale: "es_ES",
    siteName: "Neura Psicología",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neura — Psicología Contemporánea Online",
    description:
      "Terapia psicológica online con enfoque integrador.",
    images: ["/images/logo_sinFondo.png"],
  },
  icons: { icon: "/images/logo_sinFondo.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${fraunces.variable} h-full`}>
      <head>
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              name: "Neura Psicología",
              description: "Psicología contemporánea online. Terapia individual, de parejas y orientación en crisis.",
              url: "https://neurapsicologia.com",
              logo: "https://neurapsicologia.com/images/logo_sinFondo.png",
              telephone: "+34 616 472 470",
              email: "laura@neurapsicologia.com",
              address: { "@type": "PostalAddress", addressCountry: "ES" },
              priceRange: "$$",
              openingHours: "Mo-Sa 09:00-22:00",
              employee: {
                "@type": "Person",
                name: "Laura Alonso Villanueva",
                jobTitle: "Psicóloga General Sanitaria",
                alumniOf: ["UNIR", "Universidad Alfonso X el Sabio"],
              },
            }),
          }}
        />
        <Script id="Cookiebot" src="https://consent.cookiebot.com/uc.js" data-cbid="18183746-6998-428a-a136-8c62fb5cc679" data-blockingmode="auto" strategy="beforeInteractive" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-2K8C9BPX71" strategy="afterInteractive" />
        <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-2K8C9BPX71');`}</Script>
        <Script src="https://www.google.com/recaptcha/api.js?render=6Lf2BIQsAAAAAP1Z_cSm7eaBLrLLG1pZLt0QYtLj" strategy="afterInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js" strategy="afterInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/flatpickr" strategy="afterInteractive" />
        <Script src="https://npmcdn.com/flatpickr/dist/l10n/es.js" strategy="afterInteractive" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css" />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
