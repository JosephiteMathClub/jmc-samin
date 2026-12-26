import { MetadataRoute } from 'next';
import {
  extractAllDevelopers,
  extractAllPanelMembers,
  getServerSiteContent,
  getSiteUrl,
} from '@/lib/seo-content';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const content = await getServerSiteContent();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/panel`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/developers`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/events`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/notices`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/challenge-problems`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/gallery`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/articles`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/online-events`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
  ];

  const panelMembers = extractAllPanelMembers(content);
  const panelProfileRoutes: MetadataRoute.Sitemap = panelMembers.map((member) => ({
    url: `${baseUrl}/panel/${member.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: member.group === 'former' ? 0.7 : 0.9,
  }));

  const developers = extractAllDevelopers(content);
  const developerProfileRoutes: MetadataRoute.Sitemap = developers.map((dev) => ({
    url: `${baseUrl}/developers/${dev.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const articles = Array.isArray(content?.articles) ? content.articles : [];
  const dynamicArticleRoutes: MetadataRoute.Sitemap = articles
    .filter((article: any) => article && article.slug)
    .map((article: any) => ({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: article.date ? new Date(article.date) : now,
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  const allRoutes = [
    ...staticRoutes,
    ...developerProfileRoutes,
    ...panelProfileRoutes,
    ...dynamicArticleRoutes,
  ];

  const uniqueRoutesMap = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const route of allRoutes) {
    if (route.url) {
      uniqueRoutesMap.set(route.url.toLowerCase(), route);
    }
  }

  return Array.from(uniqueRoutesMap.values());
}
