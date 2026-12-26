import Link from 'next/link';
import type { Metadata } from 'next';
import Panel from '@/views/Panel';
import {
  buildPanelJsonLd,
  extractAllPanelMembers,
  getPanelMemberCaption,
  getServerSiteContent,
  getSiteUrl,
  resolveAbsoluteUrl,
  safeJsonLd,
} from '@/lib/seo-content';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const content = await getServerSiteContent();
  const members = extractAllPanelMembers(content);
  const baseUrl = getSiteUrl();
  const topNames = members.slice(0, 5).map((m) => `${m.name} (${m.role})`).join(', ');
  const description = topNames
    ? `Official Josephite Math Club (JMC) panel and moderators, featuring ${topNames} and all executive committee members.`
    : 'Meet the moderators, current executive committee, and former panel leaders of the Josephite Math Club (JMC) at St. Joseph Higher Secondary School.';

  return {
    title: 'Executive Panel & Moderators',
    description: description.slice(0, 160),
    keywords: [
      'Josephite Math Club Panel',
      'JMC Executive Committee',
      'Josephite Math Club Moderators',
      'SJS Math Club Leaders',
      ...members.slice(0, 30).map((m) => m.name),
    ],
    alternates: {
      canonical: `${baseUrl}/panel`,
    },
    openGraph: {
      type: 'website',
      title: 'Executive Panel & Moderators | Josephite Math Club',
      description: description.slice(0, 160),
      url: `${baseUrl}/panel`,
      siteName: 'Josephite Math Club',
      images: [
        {
          url: resolveAbsoluteUrl('/images/og-image.png', baseUrl),
          width: 1200,
          height: 630,
          alt: 'Josephite Math Club Executive Panel & Moderators',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Executive Panel & Moderators | Josephite Math Club',
      description: description.slice(0, 160),
      images: [resolveAbsoluteUrl('/images/og-image.png', baseUrl)],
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

export default async function PanelPage() {
  const content = await getServerSiteContent();
  const members = extractAllPanelMembers(content);
  const baseUrl = getSiteUrl();
  const jsonLd = buildPanelJsonLd(members, baseUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <section className="sr-only" aria-label="Josephite Math Club Panel Directory">
        <h1>Josephite Math Club Executive Panel &amp; Moderators</h1>
        <ul>
          {members.map((member) => (
            <li key={member.slug}>
              <Link href={`/panel/${member.slug}`}>
                {member.name} — {member.role}
                {member.sessionYear ? ` (${member.sessionYear})` : ''}
              </Link>
              <p>{getPanelMemberCaption(member)}</p>
            </li>
          ))}
        </ul>
      </section>
      <Panel />
    </>
  );
}
