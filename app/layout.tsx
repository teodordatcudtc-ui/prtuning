import type { Metadata } from 'next'
import { Inter, Oswald } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CookieConsent from '@/components/CookieConsent'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-body'
})

const oswald = Oswald({ 
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['300', '400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: 'PRTuning - Chiptuning Stage 1/2, DPF, EGR, AdBlue, Diagnoză Auto',
  description: 'Atelier profesional de tuning auto în Popești-Leordeni. Servicii complete: chiptuning Stage 1/2, DPF, EGR, AdBlue, diagnoză auto. Contact: 0768423978',
  keywords: 'chiptuning, tuning auto, DPF, EGR, AdBlue, diagnoză auto, Popești-Leordeni, PRTuning',
  authors: [{ name: 'PRTuning' }],
  creator: 'PRTuning',
  publisher: 'PRTuning',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://prtuning.ro'),
  alternates: {
    canonical: '/',
    languages: {
      'ro-RO': '/ro',
    },
  },
  openGraph: {
    title: 'PRTuning - Chiptuning Stage 1/2, DPF, EGR, AdBlue, Diagnoză Auto',
    description: 'Atelier profesional de tuning auto în Popești-Leordeni. Servicii complete: chiptuning Stage 1/2, DPF, EGR, AdBlue, diagnoză auto.',
    url: 'https://prtuning.ro',
    siteName: 'PRTuning',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PRTuning - Atelier Tuning Auto',
      },
    ],
    locale: 'ro_RO',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PRTuning - Chiptuning Stage 1/2, DPF, EGR, AdBlue, Diagnoză Auto',
    description: 'Atelier profesional de tuning auto în Popești-Leordeni. Servicii complete: chiptuning Stage 1/2, DPF, EGR, AdBlue, diagnoză auto.',
    images: ['/og-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro" className={`${inter.variable} ${oswald.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#FF6A00" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "PRTuning",
              "description": "Atelier profesional de tuning auto în Popești-Leordeni",
              "url": "https://prtuning.ro",
              "telephone": "0768423978",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Drumul Fermei 123",
                "addressLocality": "Popești-Leordeni",
                "postalCode": "077160",
                "addressCountry": "RO"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "44.3571352727096",
                "longitude": "26.1499935777588"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "09:00",
                  "closes": "18:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "09:00",
                  "closes": "14:00"
                }
              ],
              "serviceArea": {
                "@type": "GeoCircle",
                "geoMidpoint": {
                  "@type": "GeoCoordinates",
                  "latitude": "44.3571352727096",
                  "longitude": "26.1499935777588"
                },
                "geoRadius": "50000"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Servicii Tuning Auto",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Chiptuning Stage 1/2"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "DPF"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "EGR"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "AdBlue"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Diagnoză Auto"
                    }
                  }
                ]
              },
              "sameAs": [
                "https://www.tiktok.com/@powerbypr"
              ]
            })
          }}
        />
      </head>
      <body className={`${inter.className} bg-pr-dark text-pr-neutral antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  )
}
