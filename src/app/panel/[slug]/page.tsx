import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, Award, Calendar, Shield, Users } from 'lucide-react';
import {
  buildPersonProfileJsonLd,
  extractAllPanelMembers,
  getPanelMemberCaption,
  getServerSiteContent,
  getSiteUrl,
  resolveAbsoluteUrl,
  safeJsonLd,
} from '@/lib/seo-content';
import { resolveImageUrl } from '@/lib/utils';

export const dynamic = 'force-dynamic';

type RouteProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getServerSiteContent();
  const members = extractAllPanelMembers(content);
  const member = members.find((m) => m.slug === slug);

  if (!member) {
    return {
      title: 'Panel Member Not Found',
      robots: { index: false, follow: true },
    };
  }

  const baseUrl = getSiteUrl();
  const caption = getPanelMemberCaption(member);
  const profileUrl = `${baseUrl}/panel/${member.slug}`;
  const ogImage = resolveAbsoluteUrl(member.imageUrl, baseUrl);
  const title = `${member.name} – ${member.role} | Josephite Math Club`;

  return {
    title: `${member.name} – ${member.role}`,
    description: caption,
    keywords: [
      member.name,
      `${member.name} Josephite Math Club`,
      `${member.name} JMC`,
      member.role,
      member.sessionYear || 'Josephite Math Club Executive Panel',
      'Josephite Math Club',
      'St. Joseph Higher Secondary School Math Club',
    ],
    alternates: {
      canonical: profileUrl,
    },
    openGraph: {
      type: 'profile',
      title,
      description: caption,
      url: profileUrl,
      siteName: 'Josephite Math Club',
      images: [
        {
          url: ogImage,
          alt: `${member.name} – ${member.role} at Josephite Math Club`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: caption,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function PanelMemberProfilePage({ params }: RouteProps) {
  const { slug } = await params;
  const content = await getServerSiteContent();
  const members = extractAllPanelMembers(content);
  const member = members.find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  const baseUrl = getSiteUrl();
  const caption = getPanelMemberCaption(member);
  const profileUrl = `${baseUrl}/panel/${member.slug}`;
  const jsonLd = buildPersonProfileJsonLd(
    {
      name: member.name,
      role: member.role,
      caption,
      image: member.imageUrl,
      url: profileUrl,
      sectionName: 'Executive Panel',
      sectionUrl: `${baseUrl}/panel`,
    },
    baseUrl
  );

  const relatedMembers = members
    .filter((m) => m.slug !== member.slug && m.group === member.group && m.sessionYear === member.sessionYear)
    .slice(0, 6);

  const termLabel =
    member.group === 'moderator'
      ? 'Faculty Moderator'
      : member.group === 'former'
        ? member.sessionYear || 'Former Panel'
        : 'Current Executive Panel';

  return (
    <div className="min-h-screen pt-36 pb-24 px-4 sm:px-8 bg-[#050505] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto space-y-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/panel" className="hover:text-amber-400 transition-colors">
            Executive Panel
          </Link>
          <span>/</span>
          <span className="text-zinc-200">{member.name}</span>
        </nav>

        <article className="rounded-[2.5rem] bg-zinc-950/90 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-sm mx-auto rounded-3xl overflow-hidden bg-zinc-900 border border-white/10 shadow-xl">
                {member.imageUrl ? (
                  <Image
                    src={resolveImageUrl(member.imageUrl)}
                    alt={`${member.name} – ${member.role}`}
                    fill
                    priority
                    className="object-cover object-[center_top]"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-700">
                    {member.group === 'moderator' ? (
                      <Shield className="w-24 h-24" />
                    ) : (
                      <Award className="w-24 h-24" />
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-amber-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{termLabel}</span>
                </p>
                <h1 className="text-4xl sm:text-5xl font-black tracking-tight font-display text-white">
                  {member.name}
                </h1>
                <p className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-400">
                  {member.role} &middot; Josephite Math Club
                </p>
              </div>

              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-sans border-l-2 border-amber-500/60 pl-5">
                {caption}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                  <dt className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Organization</dt>
                  <dd className="text-zinc-100 font-semibold mt-1">Josephite Math Club (JMC)</dd>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                  <dt className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Category</dt>
                  <dd className="text-zinc-100 font-semibold mt-1">{member.categoryLabel}</dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/panel"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>View Full Panel</span>
                </Link>
                <Link
                  href="/developers"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-mono font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <Users className="w-4 h-4" />
                  <span>Meet the Developers</span>
                </Link>
              </div>
            </div>
          </div>
        </article>

        {relatedMembers.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-sm font-mono uppercase tracking-[0.25em] text-amber-400">
              More From {termLabel}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedMembers.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/panel/${rel.slug}`}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/40 transition-colors flex items-center gap-4"
                >
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 shrink-0">
                    {rel.imageUrl ? (
                      <Image
                        src={resolveImageUrl(rel.imageUrl)}
                        alt={rel.name}
                        fill
                        className="object-cover object-[center_top]"
                        sizes="56px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-600">
                        <Award className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-white truncate">{rel.name}</p>
                    <p className="text-[11px] font-mono text-zinc-400 truncate">{rel.role}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
