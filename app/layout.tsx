import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://ondaverde.com.ar"),
  title: {
    default: "Onda Verde - Verdulería, Frutería y Carnicería en Córdoba Centro",
    template: "%s | Onda Verde",
  },
  description:
    "Onda Verde: tu verdulería, frutería y carnicería de confianza en el Centro de Córdoba. Productos frescos, carnes de vaca, pollo, cerdo, frutas y verduras de temporada. Envío a domicilio. Abierto de lunes a domingo.",
  keywords: [
    "verdulería Córdoba",
    "frutería Córdoba",
    "carnicería Córdoba",
    "verduras frescas",
    "frutas frescas",
    "carne de vaca",
    "pollo fresco",
    "carne de cerdo",
    "productos de almacén",
    "aceite",
    "fideos",
    "salsa",
    "sal",
    "envío a domicilio Córdoba",
    "verdulería Centro Córdoba",
    "Onda Verde",
    "verdulería barrio Centro",
    "frutas y verduras Córdoba",
    "carnicería Centro",
    "tomate",
    "lechuga",
    "papa",
    "cebolla",
    "zanahoria",
    "manzana",
    "banana",
    "naranja",
    "bife",
    "asado",
    "milanesa",
    "pechuga de pollo",
    "costillas de cerdo",
  ],
  authors: [{ name: "Onda Verde" }],
  creator: "Onda Verde",
  publisher: "Onda Verde",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://ondaverde.com.ar",
    siteName: "Onda Verde",
    title: "Onda Verde - Verdulería, Frutería y Carnicería en Córdoba",
    description:
      "Productos frescos y de calidad en el Centro de Córdoba. Verduras, frutas, carnes de vaca, pollo, cerdo y productos de almacén. Envío a domicilio.",
    images: [
      {
        url: "/onda-verde-banner.png",
        width: 1200,
        height: 630,
        alt: "Onda Verde - Verdulería, Frutería y Carnicería",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Onda Verde - Verdulería, Frutería y Carnicería",
    description: "Productos frescos y de calidad. Verduras, frutas y carnes. Envío a domicilio en Córdoba.",
    images: ["/onda-verde-banner.png"],
  },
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
  verification: {
    google: "google-site-verification-code",
  },
  alternates: {
    canonical: "https://ondaverde.com.ar",
  },
  generator: "v0.app",
  icons: {
    icon: "/onda-verde-logo.jpg",
    apple: "/onda-verde-logo.jpg",
  },
}

export const viewport: Viewport = {
  themeColor: "#8AA624",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "GroceryStore",
              name: "Onda Verde",
              description:
                "Verdulería, frutería y carnicería en el Centro de Córdoba. Productos frescos, carnes y almacén.",
              image: "https://ondaverde.com.ar/onda-verde-logo.jpg",
              "@id": "https://ondaverde.com.ar",
              url: "https://ondaverde.com.ar",
              telephone: "+54-911-1234-5678",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Justo José de Urquiza 131",
                addressLocality: "Córdoba",
                addressRegion: "Córdoba",
                postalCode: "X5000",
                addressCountry: "AR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -31.409937,
                longitude: -64.200722,
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "08:00",
                  closes: "22:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "09:00",
                  closes: "22:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Sunday",
                  opens: "09:00",
                  closes: "14:00",
                },
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Productos Onda Verde",
                itemListElement: [
                  {
                    "@type": "OfferCatalog",
                    name: "Verduras Frescas",
                    itemListElement: [
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Tomate" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Lechuga" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Papa" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Cebolla" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Zanahoria" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Morrón" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Berenjena" } },
                    ],
                  },
                  {
                    "@type": "OfferCatalog",
                    name: "Frutas Frescas",
                    itemListElement: [
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Manzana" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Banana" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Naranja" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Pera" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Limón" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Mandarina" } },
                    ],
                  },
                  {
                    "@type": "OfferCatalog",
                    name: "Carnes",
                    itemListElement: [
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Bife de chorizo" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Asado" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Milanesa de ternera" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Carne molida" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Pechuga de pollo" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Muslo de pollo" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Costillas de cerdo" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Bondiola de cerdo" } },
                    ],
                  },
                  {
                    "@type": "OfferCatalog",
                    name: "Almacén",
                    itemListElement: [
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Aceite" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Fideos" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Arroz" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Sal" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Salsa de tomate" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Azúcar" } },
                      { "@type": "Offer", itemOffered: { "@type": "Product", name: "Harina" } },
                    ],
                  },
                ],
              },
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
