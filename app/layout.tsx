import type { Metadata, Viewport } from 'next';
import { Amiri, Inter, Plus_Jakarta_Sans } from 'next/font/google';

import { Footer } from '@/components/layout/footer';
import { FloatingActions } from '@/components/layout/floating-actions';
import { Navbar } from '@/components/layout/navbar';
import { PageLoader } from '@/components/layout/page-loader';
import { ThemeProvider, themeInitScript } from '@/components/layout/theme-provider';
import { JsonLd } from '@/components/ui/json-ld';
import { siteConfig } from '@/constants/site';
import { organizationSchema, websiteSchema } from '@/lib/schema';

import '@/styles/globals.css';

/* --------------------------------- Fonts --------------------------------- */
/* `display: swap` + preload keeps text visible during webfont load (CLS/LCP). */

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  weight: ['600', '700', '800'],
  variable: '--font-jakarta',
});

const amiri = Amiri({
  subsets: ['arabic'],
  display: 'swap',
  weight: ['400', '700'],
  variable: '--font-amiri',
  preload: false,
});

/* -------------------------------- Metadata -------------------------------- */

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Online Quran Classes with Certified Teachers`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: 'education',
  keywords: [
    'online Quran academy',
    'learn Quran online',
    'Quran classes for kids',
    'Tajweed classes online',
    'online Hifz programme',
    'female Quran teacher',
    'Noorani Qaida online',
    'Islamic studies online',
  ],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Online Quran Classes with Certified Teachers`,
    description: siteConfig.description,
    images: [
      {
        url: '/images/og/default.jpg',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — learn the Quran online`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Online Quran Classes`,
    description: siteConfig.description,
    images: ['/images/og/default.jpg'],
    creator: '@noorquranacad',
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  formatDetection: { telephone: true, address: false, email: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfaf7' },
    { media: '(prefers-color-scheme: dark)', color: '#08110e' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${jakarta.variable} ${amiri.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Applies the stored theme before first paint to avoid a colour flash. */}
        <script
          // eslint-disable-next-line react/no-danger -- must run before hydration
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>

      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <PageLoader />
          <Navbar />

          <main id="main-content" className="min-h-dvh">
            {children}
          </main>

          <Footer />
          <FloatingActions />
        </ThemeProvider>

        {/* Site-wide structured data. */}
        <JsonLd id="ld-organization" schema={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
