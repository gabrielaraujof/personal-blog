import { getCollection } from 'astro:content';

const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

/** Everything that gets a page. Drafts show up only in `npm run dev`. */
export async function allPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort(newestFirst);
}

export async function currentPosts() {
  return (await allPosts()).filter((post) => !post.data.archived);
}

export async function archivedPosts() {
  return (await allPosts()).filter((post) => post.data.archived);
}

export const formatDate = (date: Date, lang: 'en' | 'pt') =>
  date.toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
