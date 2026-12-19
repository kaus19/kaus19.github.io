import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../consts';
import { getPosts } from '../utils';

export async function GET(context: APIContext) {
  const writing = await getPosts('writing');
  const life = await getPosts('life');
  const items = [
    ...writing.map((p) => ({ ...p, base: '/writing' })),
    ...life.map((p) => ({ ...p, base: '/life' })),
  ].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site!,
    items: items.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `${p.base}/${p.id}/`,
      categories: p.data.tags,
    })),
  });
}
