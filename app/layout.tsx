import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from '@/components/portfolio/language-provider';
import { profile } from '@/data/portfolio';
import { seo, siteUrl } from '@/data/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Vladimir W Dev',
  title: seo.es.title,
  description: seo.es.description,
  alternates: { canonical: `${siteUrl}/` },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/`,
    siteName: 'Vladimir W Dev',
    locale: 'es_VE',
    title: seo.es.title,
    description: seo.es.description,
    images: [
      {
        url: '/images/vladimir-williams-avatar.webp',
        width: 1000,
        height: 1000,
        alt: 'Vladimir Williams — Vladimir W Dev',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: seo.es.title,
    description: seo.es.description,
    images: ['/images/vladimir-williams-avatar.webp'],
  },
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/favicon.svg`,
  },
  authors: [{ name: 'Vladimir Williams' }],
  creator: 'Vladimir Williams',
};

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#04131c',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  '@id': `${siteUrl}/#person`,
                  name: profile.name,
                  alternateName: 'Vladimir W Dev',
                  url: `${siteUrl}/`,
                  image: `${siteUrl}/images/vladimir-williams-avatar.webp`,
                  jobTitle: profile.role,
                  description:
                    'Desarrollador de software residente en Puerto Ordaz, Venezuela, con atención 100% remota.',
                  homeLocation: {
                    '@type': 'Place',
                    name: 'Puerto Ordaz, Ciudad Guayana, Venezuela',
                    address: {
                      '@type': 'PostalAddress',
                      addressLocality: 'Puerto Ordaz',
                      addressRegion: 'Bolívar',
                      addressCountry: 'VE',
                    },
                  },
                  knowsAbout: [
                    'Desarrollo de software',
                    'Desarrollo web',
                    'React',
                    'TypeScript',
                  ],
                  sameAs: [
                    profile.github,
                    profile.linkedin,
                    profile.instagram,
                    profile.tiktok,
                  ].filter(Boolean),
                },
                {
                  '@type': 'WebSite',
                  '@id': `${siteUrl}/#website`,
                  url: `${siteUrl}/`,
                  name: 'Vladimir W Dev',
                  alternateName: 'Portafolio de Vladimir Williams',
                  inLanguage: 'es',
                  author: { '@id': `${siteUrl}/#person` },
                },
              ],
            }).replace(/</g, '\\u003c'),
          }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
