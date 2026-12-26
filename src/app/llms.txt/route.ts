import { NextResponse } from 'next/server';
import {
  extractAllDevelopers,
  extractAllPanelMembers,
  getDeveloperCaption,
  getPanelMemberCaption,
  getServerSiteContent,
  getSiteUrl,
} from '@/lib/seo-content';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = getSiteUrl();
  const content = await getServerSiteContent();
  const developers = extractAllDevelopers(content);
  const panelMembers = extractAllPanelMembers(content);

  const moderators = panelMembers.filter((m) => m.group === 'moderator');
  const currentMembers = panelMembers.filter((m) => m.group === 'current');
  const formerMembers = panelMembers.filter((m) => m.group === 'former');

  const lines: string[] = [
    '# Josephite Math Club (JMC)',
    '',
    `> Official website of the Josephite Math Club at St. Joseph Higher Secondary School, 97 Asad Avenue, Mohammadpur, Dhaka-1207, Bangladesh. Active since 2015.`,
    '',
    `Official URL: ${baseUrl}`,
    `Executive Panel Directory: ${baseUrl}/panel`,
    `Platform Developers Directory: ${baseUrl}/developers`,
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
    '## Platform Developers & Architects',
    '',
  ];

  for (const dev of developers) {
    lines.push(
      `- **${dev.name}** (${dev.role}${dev.alias ? ` — ${dev.alias}` : ''}): ${getDeveloperCaption(dev)} Profile: ${baseUrl}/developers/${dev.slug}`
    );
  }

  if (moderators.length > 0) {
    lines.push('', '## Club Moderators', '');
    for (const m of moderators) {
      lines.push(
        `- **${m.name}** (${m.role}): ${getPanelMemberCaption(m)} Profile: ${baseUrl}/panel/${m.slug}`
      );
    }
  }

  if (currentMembers.length > 0) {
    lines.push('', '## Current Executive Panel', '');
    for (const m of currentMembers) {
      lines.push(
        `- **${m.name}** (${m.role}): ${getPanelMemberCaption(m)} Profile: ${baseUrl}/panel/${m.slug}`
      );
    }
  }

  if (formerMembers.length > 0) {
    const bySession = new Map<string, typeof formerMembers>();
    for (const m of formerMembers) {
      const key = m.sessionYear || 'Former Panel';
      const existing = bySession.get(key) || [];
      existing.push(m);
      bySession.set(key, existing);
    }

    lines.push('', '## Former Executive Panels', '');
    for (const [session, list] of Array.from(bySession.entries())) {
      lines.push(`### ${session}`, '');
      for (const m of list) {
        lines.push(
          `- **${m.name}** (${m.role}, ${session}): ${getPanelMemberCaption(m)} Profile: ${baseUrl}/panel/${m.slug}`
        );
      }
      lines.push('');
    }
  }

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=3600',
    },
  });
}
