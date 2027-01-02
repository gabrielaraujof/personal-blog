import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { currentPosts } from '../posts';
import { site } from '../site';

export async function GET(context: APIContext) {
  return rss({
    title: site.name,
    description: 'Articles about generative AI in software engineering.',
    site: context.site!,
    customData: '<language>en</language>',
    items: (await currentPosts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/posts/${id}/`,
    })),
  });
}
