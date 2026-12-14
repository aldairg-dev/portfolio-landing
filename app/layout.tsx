import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import { testimonials } from "@/data/testimonials";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mi-dominio.com").replace(/\/$/, "");
const identity = "Desarrollador Backend y Automatización de Procesos | Laravel, Node.js, n8n | Cartagena, Colombia";
const description =
  "Desarrollador Backend y Automatización de Procesos | Laravel, Node.js, n8n | Cartagena, Colombia.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: identity, template: "%s | Aldair Gutierrez" },
  description,
  keywords: [
    "automatización de procesos empresariales",
    "automatización con n8n",
    "chatbot de WhatsApp para empresas",
    "validación de documentos RUNT",
    "alertas de vencimiento de documentos",
    "desarrollador Laravel Colombia",
    "integración ePayco",
  ],
  authors: [{ name: "Aldair Gutierrez" }],
  creator: "Aldair Gutierrez",
  alternates: {
    canonical: "/",
    languages: {
      es: "/es",
      en: "/en",
      "x-default": "/es",
    },
  },
  icons: {
    icon: "/img/icon-logotipo.png",
  },
  openGraph: {
    title: identity,
    description,
    locale: "es_CO",
    type: "website",
    url: siteUrl,
    siteName: "Aldair Gutierrez",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: identity }],
  },
  twitter: {
    card: "summary_large_image",
    title: identity,
    description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
          <Script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Aldair Gutierrez",
                jobTitle: "Desarrollador Backend y Automatización de Procesos",
                worksFor: "Administración Operativa Automotriz (AOA)",
                url: siteUrl,
                image: `${siteUrl}/og-image.png`,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Cartagena",
                  addressCountry: "CO",
                },
                sameAs: [
                  "https://github.com/aldairg-dev",
                  "https://www.linkedin.com/in/aldair-gutierrez-guerrero",
                ],
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: "4.9",
                  reviewCount: "6",
                },
                review: testimonials.map((testimonial) => ({
                  "@type": "Review",
                  author: {
                    "@type": "Person",
                    name: testimonial.name,
                    ...(testimonial.linkedinUrl ? { url: testimonial.linkedinUrl } : {}),
                  },
                  datePublished: testimonial.datePublished,
                  reviewBody: testimonial.text,
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: testimonial.rating,
                    bestRating: "5",
                    worstRating: "1",
                  },
                  itemReviewed: {
                    "@type": "Person",
                    name: "Aldair Gutierrez",
                  },
                })),
              },
              {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                name: "Aldair Gutierrez - Desarrollo Backend",
                url: siteUrl,
                areaServed: { "@type": "Country", name: "Colombia" },
                serviceType: [
                  "Desarrollo de APIs REST",
                  "Automatización de procesos con n8n",
                  "Chatbots de WhatsApp",
                  "Integración de pasarelas de pago",
                ],
              },
            ]),
          }}
        />
      </body>
    </html>
  );
}
