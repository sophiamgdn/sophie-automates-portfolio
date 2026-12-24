import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Hanken_Grotesk } from 'next/font/google';
import './globals.css';
import './responsive.css';
import { SITE, getContent } from '@/lib/content';
import SiteChrome from '@/components/SiteChrome';

const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-serif' });
const sans = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-sans' });

const seoFallback = {
  siteTitle: 'Sophia Kyla Magadan | AI Automation & Workflow Specialist',
  description: 'I help businesses automate repetitive tasks, connect applications, and build practical workflow solutions.',
  ogImage: '',
  twitterHandle: ''
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#F5F4F0' };

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContent('seo', seoFallback);
  return {
    metadataBase: new URL(SITE),
    title: { default: seo.siteTitle || seoFallback.siteTitle, template: '%s | Sophia Magadan' },
    description: seo.description || seoFallback.description,
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: 'Sophia Kyla Magadan',
      title: seo.siteTitle || seoFallback.siteTitle,
      description: seo.description || seoFallback.description,
      images: seo.ogImage ? [seo.ogImage] : undefined
    },
    twitter: { card: 'summary_large_image', images: seo.ogImage ? [seo.ogImage] : undefined }
  };
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sophia Kyla Magadan',
  jobTitle: 'AI Automation & Workflow Specialist',
  url: SITE,
  address: { '@type': 'PostalAddress', addressLocality: 'Cebu City', addressCountry: 'PH' },
  knowsAbout: ['Workflow automation', 'AI automation', 'CRM automation', 'Application integrations', 'UI/UX design', 'Software development']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth"className={`${serif.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
