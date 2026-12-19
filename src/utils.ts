import { getCollection, type CollectionEntry } from 'astro:content';

type Key = 'writing' | 'life';

/** Published entries, newest first. Drafts are shown only in `astro dev`. */
export async function getPosts<K extends Key>(collection: K): Promise<CollectionEntry<K>[]> {
  const entries = (await getCollection(collection, ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  )) as CollectionEntry<K>[];
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(body = ''): string {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: style === 'long' ? 'numeric' : undefined,
    timeZone: 'Asia/Tokyo',
  });
}
