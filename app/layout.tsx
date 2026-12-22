import type { Metadata } from 'next';
import { Poppins, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

// TODO(Manan): confirm this is the live URL (or swap in a custom domain).
const SITE_URL = 'https://manansawrangpate.github.io/portfolio';
const DESCRIPTION =
  'Manan Sawrangpate, Engineering Science (Robotics) student at the University of Toronto. Embedded firmware, controls, hardware validation and industrial automation.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Manan Sawrangpate | Robotics & Mechatronics Engineer',
    template: '%s | Manan Sawrangpate',
  },
  description: DESCRIPTION,
  keywords: [
    'Manan Sawrangpate',
    'robotics engineer',
    'mechatronics',
    'embedded systems',
    'firmware',
    'hardware validation',
    'controls',
    'STM32',
    'ROS2',
    'University of Toronto',
    'Engineering Science',
  ],
  authors: [{ name: 'Manan Sawrangpate' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Manan Sawrangpate | Robotics & Mechatronics Engineer',
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Manan Sawrangpate',
    type: 'website',
    images: [{ url: `${SITE_URL}/headshot.jpg`, width: 800, height: 793, alt: 'Manan Sawrangpate' }],
  },
  twitter: { card: 'summary' },
};

export const viewport = { themeColor: '#0f1115' };

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Manan Sawrangpate',
  url: SITE_URL,
  jobTitle: 'Robotics Engineering Student',
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Toronto' },
  sameAs: ['https://github.com/manansawrangpate', 'https://www.linkedin.com/in/manansawrangpate/'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`no-js ${poppins.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Reveal animations only hide content once JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
