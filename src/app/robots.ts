import { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/seo-content';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  const privateDisallow = ['/profile', '/admin', '/api/', '/_next/', '/static/'];

  const aiAndSearchCrawlers = [
    'Googlebot',
    'Bingbot',
    'DuckDuckBot',
    'Applebot',
    'Applebot-Extended',
    'OAI-SearchBot',
    'GPTBot',
    'ChatGPT-User',
    'PerplexityBot',
    'ClaudeBot',
    'Claude-Web',
    'anthropic-ai',
    'Google-Extended',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/panel', '/panel/', '/developers', '/developers/', '/llms.txt'],
        disallow: privateDisallow,
      },
      ...aiAndSearchCrawlers.map((agent) => ({
        userAgent: agent,
        allow: ['/', '/panel', '/panel/', '/developers', '/developers/', '/llms.txt'],
        disallow: privateDisallow,
      })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
