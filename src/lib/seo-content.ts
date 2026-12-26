import fs from 'fs/promises';
import path from 'path';
import { DEFAULT_CONTENT } from '@/data/default-content';

export const DEFAULT_CANONICAL_URL = 'https://jmc-sjs.org';
const CONTENT_FILE = path.join(process.cwd(), 'src/data/site-content.json');

export interface SeoPanelMember {
  slug: string;
  name: string;
  role: string;
  dept?: string;
  imageUrl?: string;
  searchCaption?: string;
  group: 'moderator' | 'current' | 'former';
  categoryLabel: string;
  sessionYear?: string;
}

export interface SeoDeveloper {
  slug: string;
  id: string;
  name: string;
  role: string;
  alias?: string;
  image?: string;
  searchCaption?: string;
  bio: string;
  skills: string[];
  isLead: boolean;
  email?: string;
  github?: string;
  linkedin?: string;
  website?: string;
}

const DEFAULT_DEVELOPER_DETAILS: Record<
  string,
  { bio: string; skills: string[]; email?: string; github?: string; linkedin?: string; website?: string }
> = {
  samin: {
    bio: "Lead full-stack developer and chief architect of the Josephite Math Club official platform. Samin designed, built, and deployed the club's end-to-end digital ecosystem including dual registration engines, automated PDF/QR ticketing, Super Admin RBAC dashboard, and real-time Supabase integration.",
    skills: [
      'Next.js 15 App Router',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL',
      'Supabase DB & Auth',
      'Framer Motion',
      'PDF & QR Code Engines',
      'REST APIs & Webhooks',
    ],
    email: 'mailto:samintausif38@gmail.com',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    website: DEFAULT_CANONICAL_URL,
  },
  tawhid: {
    bio: 'Idea Representer & Debugger for the Josephite Math Club official website. Contributed core platform ideas, validated system logic, and debugged data synchronization workflows to help deliver a reliable club platform.',
    skills: ['Idea Representation', 'System Debugging', 'Data Flow Testing', 'Logic Validation'],
    email: 'mailto:tawhid@jmc.edu.bd',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    website: DEFAULT_CANONICAL_URL,
  },
  sharafi: {
    bio: 'Idea Representer & Debugger for the Josephite Math Club official website. Contributed creative feature ideation, tested interactive layouts, and debugged user experience issues to elevate the visual standard of the site.',
    skills: ['Feature Ideation', 'UI Debugging', 'Visual Quality Assurance', 'Concept Design'],
    email: 'mailto:sharafi@jmc.edu.bd',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    website: DEFAULT_CANONICAL_URL,
  },
  sanjid: {
    bio: 'Idea Representer & Debugger for the Josephite Math Club official website. Represented student user requirements, executed cross-device responsiveness debugging, and helped resolve edge-case issues across mobile and desktop.',
    skills: ['Idea Representation', 'Cross-Device Debugging', 'Issue Pinpointing', 'User Experience QA'],
    email: 'mailto:sanjid@jmc.edu.bd',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    website: DEFAULT_CANONICAL_URL,
  },
};

export function getSiteUrl(): string {
  const candidates = [
    process.env.APP_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.NEXT_PUBLIC_APP_URL,
    process.env.URL,
    DEFAULT_CANONICAL_URL,
  ];
  for (const raw of candidates) {
    if (raw && raw.trim()) {
      const cleaned = raw.trim().replace(/^['"]|['"]$/g, '').replace(/\/+$/, '');
      if (/^https?:\/\//i.test(cleaned)) {
        return cleaned;
      }
    }
  }
  return DEFAULT_CANONICAL_URL;
}

export function resolveAbsoluteUrl(url: string | undefined | null, baseUrl: string = getSiteUrl()): string {
  if (!url || !url.trim()) return `${baseUrl}/images/og-image.png`;
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('data:')) return `${baseUrl}/images/og-image.png`;
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  return `${baseUrl}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`;
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

export function slugifyPersonName(name: string): string {
  return (name || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'member';
}

function isValidMemberName(name: unknown): name is string {
  if (typeof name !== 'string') return false;
  const trimmed = name.trim();
  return trimmed.length > 0 && trimmed.toUpperCase() !== 'N/A' && trimmed.toLowerCase() !== 'untitled member';
}

function createUniqueSlug(baseName: string, used: Set<string>): string {
  const base = slugifyPersonName(baseName);
  let candidate = base;
  let counter = 2;
  while (used.has(candidate)) {
    candidate = `${base}-${counter}`;
    counter += 1;
  }
  used.add(candidate);
  return candidate;
}

function mergeWithDefaults(base: any): any {
  const merged = {
    ...DEFAULT_CONTENT,
    ...(base && typeof base === 'object' ? base : {}),
  };
  if (!merged.panel) merged.panel = DEFAULT_CONTENT.panel;
  if (!merged.developers) merged.developers = DEFAULT_CONTENT.developers;
  return merged;
}

export async function getServerSiteContent(options?: { skipRemote?: boolean }): Promise<any> {
  let localContent: any = null;
  let localUpdatedAt = '1970-01-01T00:00:00Z';

  try {
    const raw = await fs.readFile(CONTENT_FILE, 'utf-8');
    if (raw && raw.trim()) {
      localContent = JSON.parse(raw);
      localUpdatedAt = localContent?.lastUpdated || '1970-01-01T00:00:00Z';
    }
  } catch {
    localContent = DEFAULT_CONTENT;
  }

  let remoteContent: any = null;
  let remoteUpdatedAt = '1970-01-01T00:00:00Z';

  if (!options?.skipRemote) {
    let supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim().replace(/^['"]|['"]$/g, '');
    if (supabaseUrl && !/^https?:\/\//i.test(supabaseUrl)) {
      supabaseUrl = `https://${supabaseUrl}`;
    }
    supabaseUrl = supabaseUrl.replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
    const apiKey = (
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      ''
    )
      .trim()
      .replace(/^['"]|['"]$/g, '');

    if (supabaseUrl && apiKey && !supabaseUrl.includes('placeholder')) {
      try {
        const res = await fetch(`${supabaseUrl}/rest/v1/site_content?id=eq.main&select=data,updated_at&limit=1`, {
          headers: {
            apikey: apiKey,
            Authorization: `Bearer ${apiKey}`,
            Accept: 'application/json',
          },
          signal: AbortSignal.timeout(2500),
          cache: 'no-store',
        });
        if (res.ok) {
          const rows = await res.json();
          const row = Array.isArray(rows) ? rows[0] : null;
          if (row?.data && typeof row.data === 'object') {
            remoteContent = row.data;
            remoteUpdatedAt = row.data?.lastUpdated || row.updated_at || '1970-01-01T00:00:00Z';
          }
        }
      } catch {
        // Fallback silently to local file / DEFAULT_CONTENT
      }
    }
  }

  if (localContent && remoteContent) {
    const localTime = new Date(localUpdatedAt).getTime();
    const remoteTime = new Date(remoteUpdatedAt).getTime();
    if (!Number.isNaN(remoteTime) && (Number.isNaN(localTime) || remoteTime >= localTime)) {
      return mergeWithDefaults({ ...localContent, ...remoteContent });
    }
    return mergeWithDefaults({ ...remoteContent, ...localContent });
  }

  return mergeWithDefaults(remoteContent || localContent || DEFAULT_CONTENT);
}

export function extractAllPanelMembers(content: any): SeoPanelMember[] {
  const panel = content?.panel || DEFAULT_CONTENT.panel || {};
  const members: SeoPanelMember[] = [];
  const usedSlugs = new Set<string>();

  const pushMember = (
    raw: any,
    group: 'moderator' | 'current' | 'former',
    categoryLabel: string,
    defaultRole: string,
    sessionYear?: string
  ) => {
    if (!raw || !isValidMemberName(raw.name)) return;
    const name = raw.name.trim();
    const role = (typeof raw.role === 'string' && raw.role.trim())
      ? raw.role.trim()
      : raw.dept
        ? `Head of ${raw.dept}`
        : defaultRole;
    const searchCaption = typeof raw.searchCaption === 'string' ? raw.searchCaption.trim() : '';
    const imageUrl = typeof raw.imageUrl === 'string' ? raw.imageUrl.trim() : '';
    const slug = createUniqueSlug(
      group === 'former' && sessionYear ? `${name}-${sessionYear}` : name,
      usedSlugs
    );

    members.push({
      slug,
      name,
      role,
      dept: typeof raw.dept === 'string' && raw.dept.trim() ? raw.dept.trim() : undefined,
      imageUrl: imageUrl || undefined,
      searchCaption: searchCaption || undefined,
      group,
      categoryLabel,
      sessionYear,
    });
  };

  // 1. Moderators
  const moderators = Array.isArray(panel?.moderators) ? panel.moderators : [];
  for (const mod of moderators) {
    pushMember(mod, 'moderator', 'Moderator', 'Moderator');
  }

  // Helper for an executive panel object (current or one former session)
  const extractCommittee = (committee: any, group: 'current' | 'former', sessionYear?: string) => {
    if (!committee || typeof committee !== 'object') return;
    const listMap: Array<{ key: string; label: string; defaultRole: string }> = [
      { key: 'president', label: 'President', defaultRole: 'President' },
      { key: 'generalSecretary', label: 'General Secretary', defaultRole: 'General Secretary' },
      { key: 'deputyPresidents', label: 'Deputy Presidents', defaultRole: 'Deputy President' },
      { key: 'vicePresidents', label: 'Vice Presidents', defaultRole: 'Vice President' },
      { key: 'assistantVicePresidents', label: 'Assistant Vice Presidents', defaultRole: 'Assistant Vice President' },
      { key: 'departments', label: 'Department Heads', defaultRole: 'Head of Department' },
    ];

    for (const item of listMap) {
      const list = Array.isArray(committee[item.key]) ? committee[item.key] : [];
      for (const m of list) {
        pushMember(m, group, item.label, item.defaultRole, sessionYear);
      }
    }

    const secs = committee.secretaries || {};
    const secMap: Array<{ key: string; label: string; defaultRole: string }> = [
      { key: 'asstGeneralSecretary', label: 'Assistant General Secretary', defaultRole: 'Assistant General Secretary' },
      { key: 'jointSecretary', label: 'Joint Secretary', defaultRole: 'Joint Secretary' },
      { key: 'organizingSecretary', label: 'Organizing Secretary', defaultRole: 'Organizing Secretary' },
      { key: 'correspondingSecretary', label: 'Corresponding Secretary', defaultRole: 'Corresponding Secretary' },
    ];

    for (const sec of secMap) {
      const list = Array.isArray(secs[sec.key]) ? secs[sec.key] : [];
      for (const m of list) {
        pushMember(m, group, sec.label, sec.defaultRole, sessionYear);
      }
    }
  };

  // 2. Current Executive Committee
  extractCommittee(panel?.executive?.current, 'current');

  // 3. Former Executive Committee sessions (array of panel session objects)
  const formerRaw = panel?.executive?.former;
  if (Array.isArray(formerRaw)) {
    for (const session of formerRaw) {
      if (session && typeof session === 'object') {
        const yearLabel = typeof session.year === 'string' && session.year.trim()
          ? session.year.trim()
          : 'Former Panel';
        extractCommittee(session, 'former', yearLabel);
      }
    }
  } else if (formerRaw && typeof formerRaw === 'object') {
    extractCommittee(formerRaw, 'former', 'Former Panel');
  }

  return members;
}

export function extractAllDevelopers(content: any): SeoDeveloper[] {
  const savedDevs = content?.developers || {};
  const defaultDevs = DEFAULT_CONTENT.developers;
  const usedSlugs = new Set<string>();
  const devs: SeoDeveloper[] = [];

  const saminSaved = savedDevs?.samin || {};
  const saminDefault = defaultDevs.samin;
  const saminDetails = DEFAULT_DEVELOPER_DETAILS.samin;
  const saminName = (typeof saminSaved.name === 'string' && saminSaved.name.trim()) || saminDefault.name;

  devs.push({
    slug: createUniqueSlug(saminName, usedSlugs),
    id: 'samin',
    name: saminName,
    role: (typeof saminSaved.role === 'string' && saminSaved.role.trim()) || saminDefault.role,
    alias: (typeof saminSaved.alias === 'string' && saminSaved.alias.trim()) || saminDefault.alias,
    image: (typeof saminSaved.image === 'string' && saminSaved.image.trim()) || saminDefault.image,
    searchCaption: typeof saminSaved.searchCaption === 'string' && saminSaved.searchCaption.trim()
      ? saminSaved.searchCaption.trim()
      : undefined,
    bio: saminDetails.bio,
    skills: saminDetails.skills,
    isLead: true,
    email: saminDetails.email,
    github: saminDetails.github,
    linkedin: saminDetails.linkedin,
    website: saminDetails.website,
  });

  const savedSupporting = Array.isArray(savedDevs?.supporting) ? savedDevs.supporting : [];
  const defaultSupporting = Array.isArray(defaultDevs?.supporting) ? defaultDevs.supporting : [];
  const maxLen = Math.max(defaultSupporting.length, savedSupporting.length);

  for (let i = 0; i < maxLen; i += 1) {
    const def = defaultSupporting[i];
    const saved = savedSupporting[i];
    const id = (saved?.id || def?.id || `dev-${i + 1}`).toString();
    const name = (typeof saved?.name === 'string' && saved.name.trim()) || def?.name;
    if (!isValidMemberName(name)) continue;

    const details = DEFAULT_DEVELOPER_DETAILS[id] || {
      bio: `Contributor and technical team member for the official Josephite Math Club website.`,
      skills: ['Idea Representation', 'System Debugging', 'Quality Assurance'],
      website: DEFAULT_CANONICAL_URL,
    };

    devs.push({
      slug: createUniqueSlug(name, usedSlugs),
      id,
      name: name.trim(),
      role: (typeof saved?.role === 'string' && saved.role.trim()) || def?.role || 'Idea Representer & Debugger',
      alias: (typeof saved?.alias === 'string' && saved.alias.trim()) || def?.alias || 'Idea & Debugging',
      image: (typeof saved?.image === 'string' && saved.image.trim()) || def?.image,
      searchCaption: typeof saved?.searchCaption === 'string' && saved.searchCaption.trim()
        ? saved.searchCaption.trim()
        : undefined,
      bio: details.bio,
      skills: details.skills,
      isLead: false,
      email: details.email,
      github: details.github,
      linkedin: details.linkedin,
      website: details.website,
    });
  }

  return devs;
}

export function getPanelMemberCaption(member: SeoPanelMember): string {
  if (member.searchCaption && member.searchCaption.trim()) {
    return member.searchCaption.trim();
  }
  const term =
    member.group === 'moderator'
      ? 'faculty moderator'
      : member.group === 'former'
        ? `former executive committee member${member.sessionYear ? ` (${member.sessionYear})` : ''}`
        : 'current executive committee member';
  return `${member.name} serves as ${member.role}, a ${term} of the Josephite Math Club (JMC) at St. Joseph Higher Secondary School, Dhaka.`;
}

export function getDeveloperCaption(dev: SeoDeveloper): string {
  if (dev.searchCaption && dev.searchCaption.trim()) {
    return dev.searchCaption.trim();
  }
  if (dev.isLead) {
    return `${dev.name} is the ${dev.role} of the official Josephite Math Club (JMC) website, architecting its platform, ticketing, and club portal.`;
  }
  return `${dev.name} is an ${dev.role} of the official Josephite Math Club (JMC) website, supporting feature ideation, testing, and debugging.`;
}

export function buildOrganizationJsonLd(content: any, baseUrl: string = getSiteUrl()) {
  const panelMembers = extractAllPanelMembers(content);
  const developers = extractAllDevelopers(content);

  const memberRefs = panelMembers.map((member) => ({
    '@type': 'Person',
    '@id': `${baseUrl}/panel/${member.slug}#person`,
    name: member.name,
    jobTitle: member.role,
    description: getPanelMemberCaption(member),
    image: member.imageUrl ? resolveAbsoluteUrl(member.imageUrl, baseUrl) : undefined,
    url: `${baseUrl}/panel/${member.slug}`,
  }));

  const developerRefs = developers.map((dev) => ({
    '@type': 'Person',
    '@id': `${baseUrl}/developers/${dev.slug}#person`,
    name: dev.name,
    jobTitle: dev.role,
    description: getDeveloperCaption(dev),
    image: dev.image ? resolveAbsoluteUrl(dev.image, baseUrl) : undefined,
    url: `${baseUrl}/developers/${dev.slug}`,
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: 'Josephite Math Club',
        alternateName: ['JMC', 'SJS Math Club', 'Josephite Mathematics Club', 'Josephite Math Club Official'],
        description:
          'The official digital platform of Josephite Math Club (JMC). Meet the executive panel, moderators, and developers, and access challenge problems, notices, workshops, and math olympiad registrations.',
        publisher: {
          '@id': `${baseUrl}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${baseUrl}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'EducationalOrganization',
        '@id': `${baseUrl}/#organization`,
        name: 'Josephite Math Club',
        alternateName: 'JMC',
        url: baseUrl,
        logo: resolveAbsoluteUrl('/images/logo.png', baseUrl),
        description:
          'The official website of the Josephite Math Club at St. Joseph Higher Secondary School, Dhaka. Promoting excellence in mathematics through workshops, math olympiads, research, and publications since 2015.',
        foundingDate: '2015',
        location: {
          '@type': 'Place',
          name: 'St. Joseph Higher Secondary School',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Asad Avenue',
            addressRegion: 'Dhaka',
            postalCode: '1207',
            addressCountry: 'Bangladesh',
          },
        },
        sameAs: ['https://www.facebook.com/josephitemathclub', baseUrl],
        member: memberRefs.slice(0, 30),
        contributor: developerRefs,
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/#sitelinks`,
        name: 'Josephite Math Club Sitelinks Navigation List',
        itemListElement: [
          {
            '@type': 'SiteNavigationElement',
            position: 1,
            name: 'About Josephite Math Club',
            description: 'Explore the history, constitution, vision, and legacy of JMC since 2015.',
            url: `${baseUrl}/about`,
          },
          {
            '@type': 'SiteNavigationElement',
            position: 2,
            name: 'Executive Panel & Moderators',
            description: 'Official directory of Josephite Math Club moderators, current executive committee, and former panels.',
            url: `${baseUrl}/panel`,
          },
          {
            '@type': 'SiteNavigationElement',
            position: 3,
            name: 'Web Developers & Platform Architects',
            description: 'Meet Samin Tausif and the developers behind the official Josephite Math Club website.',
            url: `${baseUrl}/developers`,
          },
          {
            '@type': 'SiteNavigationElement',
            position: 4,
            name: 'Events, Festivals and Olympiads',
            description: 'View details of national math festivals, workshops, and online/offline olympiad registrations.',
            url: `${baseUrl}/events`,
          },
          {
            '@type': 'SiteNavigationElement',
            position: 5,
            name: 'Olympiad Challenge Problems',
            description: 'Engage with olympiad-grade math challenges and climb our leaderboard.',
            url: `${baseUrl}/challenge-problems`,
          },
          {
            '@type': 'SiteNavigationElement',
            position: 6,
            name: 'Club Notices and Announcements',
            description: 'Stay updated with the latest announcements, results declarations, and club notices.',
            url: `${baseUrl}/notices`,
          },
        ],
      },
    ],
  };
}

export function buildPanelJsonLd(members: SeoPanelMember[], baseUrl: string = getSiteUrl()) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/panel#webpage`,
        url: `${baseUrl}/panel`,
        name: 'Executive Panel & Moderators | Josephite Math Club',
        description:
          'Official directory of Josephite Math Club (JMC) moderators, current executive committee members, and former panel leaders.',
        isPartOf: { '@id': `${baseUrl}/#website` },
        breadcrumb: { '@id': `${baseUrl}/panel#breadcrumb` },
        mainEntity: { '@id': `${baseUrl}/panel#list` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${baseUrl}/panel#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Executive Panel', item: `${baseUrl}/panel` },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/panel#list`,
        name: 'Josephite Math Club Executive Panel & Moderators',
        numberOfItems: members.length,
        itemListElement: members.map((member, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${baseUrl}/panel/${member.slug}`,
          item: {
            '@type': 'Person',
            '@id': `${baseUrl}/panel/${member.slug}#person`,
            name: member.name,
            jobTitle: member.role,
            description: getPanelMemberCaption(member),
            image: member.imageUrl ? resolveAbsoluteUrl(member.imageUrl, baseUrl) : undefined,
            url: `${baseUrl}/panel/${member.slug}`,
            affiliation: {
              '@type': 'EducationalOrganization',
              name: 'Josephite Math Club',
              url: baseUrl,
            },
          },
        })),
      },
    ],
  };
}

export function buildDevelopersJsonLd(developers: SeoDeveloper[], baseUrl: string = getSiteUrl()) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/developers#webpage`,
        url: `${baseUrl}/developers`,
        name: 'Developers & Platform Architects | Josephite Math Club',
        description:
          'Meet Samin Tausif and the supporting developers behind the official Josephite Math Club (JMC) web platform.',
        isPartOf: { '@id': `${baseUrl}/#website` },
        breadcrumb: { '@id': `${baseUrl}/developers#breadcrumb` },
        mainEntity: { '@id': `${baseUrl}/developers#list` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${baseUrl}/developers#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Developers', item: `${baseUrl}/developers` },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/developers#list`,
        name: 'Josephite Math Club Web Developers',
        numberOfItems: developers.length,
        itemListElement: developers.map((dev, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${baseUrl}/developers/${dev.slug}`,
          item: {
            '@type': 'Person',
            '@id': `${baseUrl}/developers/${dev.slug}#person`,
            name: dev.name,
            alternateName: dev.alias || undefined,
            jobTitle: dev.role,
            description: getDeveloperCaption(dev),
            image: dev.image ? resolveAbsoluteUrl(dev.image, baseUrl) : undefined,
            url: `${baseUrl}/developers/${dev.slug}`,
            knowsAbout: dev.skills,
            affiliation: {
              '@type': 'EducationalOrganization',
              name: 'Josephite Math Club',
              url: baseUrl,
            },
          },
        })),
      },
    ],
  };
}

export function buildPersonProfileJsonLd(
  person: {
    name: string;
    role: string;
    caption: string;
    image?: string;
    alias?: string;
    skills?: string[];
    url: string;
    sectionName: string;
    sectionUrl: string;
  },
  baseUrl: string = getSiteUrl()
) {
  const imageAbs = person.image ? resolveAbsoluteUrl(person.image, baseUrl) : resolveAbsoluteUrl('/images/og-image.png', baseUrl);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${person.url}#webpage`,
        url: person.url,
        name: `${person.name} – ${person.role} | Josephite Math Club`,
        description: person.caption,
        isPartOf: { '@id': `${baseUrl}/#website` },
        breadcrumb: { '@id': `${person.url}#breadcrumb` },
        mainEntity: { '@id': `${person.url}#person` },
      },
      {
        '@type': 'Person',
        '@id': `${person.url}#person`,
        name: person.name,
        alternateName: person.alias || undefined,
        jobTitle: person.role,
        description: person.caption,
        image: imageAbs,
        url: person.url,
        knowsAbout: person.skills && person.skills.length > 0 ? person.skills : undefined,
        affiliation: {
          '@type': 'EducationalOrganization',
          name: 'Josephite Math Club',
          alternateName: 'JMC',
          url: baseUrl,
        },
        memberOf: {
          '@type': 'EducationalOrganization',
          name: 'Josephite Math Club',
          url: baseUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${person.url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: person.sectionName, item: person.sectionUrl },
          { '@type': 'ListItem', position: 3, name: person.name, item: person.url },
        ],
      },
    ],
  };
}
