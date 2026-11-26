import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAllPosts } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getAllPosts();
  return rss({
    title: 'Jack Hsu',
    description: 'Web developer blogging about technology',
    site: context.site ?? 'https://jaysoo.ca',
    items: posts.slice(0, 20).map((item) => ({
      title: item.post.data.title,
      pubDate: item.post.data.pubDate,
      description: item.post.data.description ?? item.excerpt,
      link: item.url,
      categories: item.post.data.tags,
    })),
  });
}
