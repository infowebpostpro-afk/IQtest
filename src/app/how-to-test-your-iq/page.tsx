import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HowToTestHero } from '@/components/how-to-test-your-iq/HowToTestHero';
import { HowToTestArticle } from '@/components/how-to-test-your-iq/HowToTestArticle';
import { absoluteUrl } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'How to Test Your IQ: Online, at Home & Official Tests',
  description:
    'Learn how to test your IQ online, at home, or through a qualified psychologist. Compare testing methods, prepare for your test, and understand the results.',
  alternates: {
    canonical: '/how-to-test-your-iq',
  },
  openGraph: {
    title: 'How to Test Your IQ: Online, at Home & Official Tests',
    description:
      'Learn how to test your IQ online, at home, or through a qualified psychologist. Compare testing methods, prepare for your test, and understand the results.',
    url: '/how-to-test-your-iq',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Test Your IQ: Online, at Home & Official Tests',
    description:
      'Learn how to test your IQ online, at home, or through a qualified psychologist. Compare testing methods, prepare for your test, and understand the results.',
  },
};

export default function HowToTestYourIQPage() {
  const pageUrl = absoluteUrl('/how-to-test-your-iq');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'How to Test Your IQ: Online, at Home & Official Tests',
        description:
          'Learn how to test your IQ online, at home, or through a qualified psychologist. Compare testing methods, prepare for your test, and understand the results.',
        inLanguage: 'en',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: absoluteUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'How to Test Your IQ',
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F7FAFF] text-[#07152F] relative overflow-hidden selection:bg-[#2453FF]/15 selection:text-[#2453FF]">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Subtle Ambient Background */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-[520px] bg-gradient-to-b from-[#EBF2FF]/75 via-[#F7FAFF]/30 to-transparent pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-12 left-1/2 -translate-x-1/2 w-full h-[460px] bg-grid-pattern opacity-25 pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Global Header */}
      <Header />

      {/* Main Page Content */}
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 sm:space-y-12">
        <HowToTestHero />
        <HowToTestArticle />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

