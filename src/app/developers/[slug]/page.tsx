import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, Code2, Globe, Mail, Users } from 'lucide-react';
import {
  buildPersonProfileJsonLd,
  extractAllDevelopers,
  getDeveloperCaption,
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
  const developers = extractAllDevelopers(content);
  const dev = developers.find((d) => d.slug === slug);

  if (!dev) {
    return {
      title: 'Developer Not Found',
      robots: { index: false, follow: true },
    };
  }

  const baseUrl = getSiteUrl();
  const caption = getDeveloperCaption(dev);
  const profileUrl = `${baseUrl}/developers/${dev.slug}`;
  const ogImage = resolveAbsoluteUrl(dev.image, baseUrl);
  const title = `${dev.name} – ${dev.role} | Josephite Math Club`;

  return {
    title: `${dev.name} – ${dev.role}`,
    description: caption,
    keywords: [
      dev.name,
      `${dev.name} Josephite Math Club`,
      `${dev.name} JMC`,
      `${dev.name} developer`,
      dev.role,
      dev.alias || 'JMC Platform Developer',
      'Josephite Math Club Developers',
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
          alt: `${dev.name} – ${dev.role} at Josephite Math Club`,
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

export default async function DeveloperProfilePage({ params }: RouteProps) {
  const { slug } = await params;
  const content = await getServerSiteContent();
  const developers = extractAllDevelopers(content);
  const dev = developers.find((d) => d.slug === slug);

  if (!dev) {
    notFound();
  }

  const baseUrl = getSiteUrl();
  const caption = getDeveloperCaption(dev);
  const profileUrl = `${baseUrl}/developers/${dev.slug}`;
  const jsonLd = buildPersonProfileJsonLd(
    {
      name: dev.name,
      role: dev.role,
      alias: dev.alias,
      caption,
      image: dev.image,
      skills: dev.skills,
      url: profileUrl,
      sectionName: 'Developers',
      sectionUrl: `${baseUrl}/developers`,
    },
    baseUrl
  );

  const otherDevs = developers.filter((d) => d.slug !== dev.slug);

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
          <Link href="/developers" className="hover:text-amber-400 transition-colors">
            Developers
          </Link>
          <span>/</span>
          <span className="text-zinc-200">{dev.name}</span>
        </nav>

        <article className="rounded-[2.5rem] bg-zinc-950/90 border border-amber-500/20 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-5">
              <div className="relative aspect-square w-full max-w-sm mx-auto rounded-3xl overflow-hidden bg-zinc-900 border border-amber-500/30 shadow-xl">
                {dev.image ? (
                  <Image
                    src={resolveImageUrl(dev.image)}
                    alt={`${dev.name} – ${dev.role}`}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-700">
                    <Code2 className="w-24 h-24" />
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-amber-400">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{dev.alias || 'Official JMC Developer'}</span>
                </p>
                <h1 className="text-4xl sm:text-5xl font-black tracking-tight font-display text-white">
                  {dev.name}
                </h1>
                <p className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-400">
                  {dev.role} &middot; Josephite Math Club
                </p>
              </div>

              <p className="text-base sm:text-lg text-zinc-100 leading-relaxed font-sans border-l-2 border-amber-500/70 pl-5">
                {caption}
              </p>

              {dev.bio && dev.bio !== caption && (
                <p className="text-sm text-zinc-400 leading-relaxed font-sans">{dev.bio}</p>
              )}

              {dev.skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {dev.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/developers"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Developers</span>
                </Link>
                {dev.email && (
                  <a
                    href={dev.email}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-mono font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </a>
                )}
                <Link
                  href="/panel"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-mono font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <Users className="w-4 h-4" />
                  <span>Executive Panel</span>
                </Link>
                {dev.website && (
                  <a
                    href={dev.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-mono font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Website</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>

        {otherDevs.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-sm font-mono uppercase tracking-[0.25em] text-amber-400">
              Other Platform Developers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherDevs.map((other) => (
                <Link
                  key={other.slug}
                  href={`/developers/${other.slug}`}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-500/40 transition-colors flex items-center gap-4"
                >
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 shrink-0">
                    {other.image ? (
                      <Image
                        src={resolveImageUrl(other.image)}
                        alt={other.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-600">
                        <Code2 className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-white truncate">{other.name}</p>
                    <p className="text-[11px] font-mono text-zinc-400 truncate">{other.role}</p>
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
