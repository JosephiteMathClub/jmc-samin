import Link from 'next/link';
import type { Metadata } from 'next';
import DevelopersView from '@/views/Developers';
import {
  buildDevelopersJsonLd,
  extractAllDevelopers,
  getDeveloperCaption,
  getServerSiteContent,
  getSiteUrl,
  resolveAbsoluteUrl,
  safeJsonLd,
} from '@/lib/seo-content';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const content = await getServerSiteContent();
  const developers = extractAllDevelopers(content);
  const baseUrl = getSiteUrl();
  const lead = developers[0];
  const leadCaption = lead ? getDeveloperCaption(lead) : '';
  const allNames = developers.map((d) => d.name).join(', ');
  const description = (leadCaption || `Meet ${allNames}, the developers and architects behind the official Josephite Math Club (JMC) web platform.`).slice(0, 160);

  return {
    title: 'Developers & Platform Architects',
    description,
    keywords: [
      'Josephite Math Club Developers',
      'JMC Web Platform Credits',
      'Main Developer Josephite Math Club',
      'Chief Architect JMC',
      ...developers.map((d) => d.name),
      ...developers.map((d) => `${d.name} Josephite Math Club`),
    ],
    alternates: {
      canonical: `${baseUrl}/developers`,
    },
    openGraph: {
      title: `${lead ? `${lead.name} & ` : ''}Developers | Josephite Math Club`,
      description,
      url: `${baseUrl}/developers`,
      siteName: 'Josephite Math Club',
      type: 'website',
      images: [
        {
          url: resolveAbsoluteUrl(lead?.image || '/images/og-image.png', baseUrl),
          alt: `${lead?.name || 'Josephite Math Club'} – Platform Developer`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${lead ? `${lead.name} & ` : ''}Developers | Josephite Math Club`,
      description,
      images: [resolveAbsoluteUrl(lead?.image || '/images/og-image.png', baseUrl)],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
      },
    },
  };
}

export default async function DevelopersPage() {
  const content = await getServerSiteContent();
  const developers = extractAllDevelopers(content);
  const baseUrl = getSiteUrl();
  const developersJsonLd = buildDevelopersJsonLd(developers, baseUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(developersJsonLd) }}
      />
      <section className="sr-only" aria-label="Josephite Math Club Developers Directory">
        <h1>Josephite Math Club Developers &amp; Platform Architects</h1>
        <ul>
          {developers.map((dev) => (
            <li key={dev.slug}>
              <Link href={`/developers/${dev.slug}`}>
                {dev.name} — {dev.role}
                {dev.alias ? ` (${dev.alias})` : ''}
              </Link>
              <p>{getDeveloperCaption(dev)}</p>
            </li>
          ))}
        </ul>
      </section>
      <DevelopersView />
    </>
  );
}
