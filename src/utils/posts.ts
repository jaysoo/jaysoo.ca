import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export interface ParsedPost {
  post: BlogPost;
  year: string;
  month: string;
  day: string;
  slug: string;
  url: string;
  excerpt: string;
}

/**
 * Turn a tag display name (e.g. "functional programming") into a clean URL slug.
 */
export function slugifyTag(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Parse a blog entry ID ("2016-02-28-organizing-redux-application") into Jekyll URL segments.
 */
export function parsePostId(id: string): {
  year: string;
  month: string;
  day: string;
  slug: string;
  url: string;
} {
  const clean = id.replace(/\.md$/, '');
  const match = clean.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  if (!match) {
    throw new Error(`Invalid blog post filename format: "${id}". Expected YYYY-MM-DD-slug.md`);
  }
  const [, year, month, day, slug] = match;
  return {
    year,
    month,
    day,
    slug,
    url: `/${year}/${month}/${day}/${slug}/`,
  };
}

/**
 * Extract a clean plain-text excerpt from description or first paragraph of body.
 */
export function extractExcerpt(post: BlogPost, maxLength = 260): string {
  if (post.data.description) {
    return post.data.description;
  }
  const body = post.body ?? '';
  const stripped = body
    // Remove fenced code blocks
    .replace(/```[\s\S]*?```/g, ' ')
    // Remove HTML tags
    .replace(/<[^>]+>/g, ' ')
    // Remove markdown images
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    // Convert markdown links to their label
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    // Remove markdown headings/formatting
    .replace(/[#*_`>~]/g, '')
    // Collapse whitespace
    .replace(/\s+/g, ' ')
    .trim();

  if (stripped.length <= maxLength) {
    return stripped;
  }
  return stripped.slice(0, maxLength).replace(/\s+\S*$/, '') + '…';
}

/**
 * Get all blog posts sorted newest-first, enriched with URL parts and excerpts.
 */
export async function getAllPosts(): Promise<ParsedPost[]> {
  const posts = await getCollection('blog');
  return posts
    .map((post) => ({
      post,
      ...parsePostId(post.id),
      excerpt: extractExcerpt(post),
    }))
    .sort((a, b) => {
      const diff = b.post.data.pubDate.getTime() - a.post.data.pubDate.getTime();
      if (diff !== 0) return diff;
      return b.post.id.localeCompare(a.post.id);
    });
}

export interface TagInfo {
  name: string;
  slug: string;
  count: number;
  posts: ParsedPost[];
}

/**
 * Aggregate all tags across posts, merging case differences cleanly and sorting alphabetically.
 */
export function getAllTags(posts: ParsedPost[]): TagInfo[] {
  const bySlug = new Map<string, TagInfo>();
  for (const item of posts) {
    for (const rawTag of item.post.data.tags) {
      const name = rawTag.trim();
      if (!name) continue;
      const slug = slugifyTag(name);
      const existing = bySlug.get(slug);
      if (existing) {
        existing.count += 1;
        existing.posts.push(item);
      } else {
        bySlug.set(slug, {
          name,
          slug,
          count: 1,
          posts: [item],
        });
      }
    }
  }
  return [...bySlug.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Compute related posts ranked by shared tag overlap (fallback to most recent).
 */
export function getRelatedPosts(current: ParsedPost, allPosts: ParsedPost[], limit = 5): ParsedPost[] {
  const currentTags = new Set(current.post.data.tags.map(slugifyTag));
  return allPosts
    .filter((p) => p.url !== current.url)
    .map((candidate) => {
      const overlap = candidate.post.data.tags.reduce(
        (acc, t) => acc + (currentTags.has(slugifyTag(t)) ? 1 : 0),
        0
      );
      return { candidate, overlap };
    })
    .sort((a, b) => {
      if (b.overlap !== a.overlap) return b.overlap - a.overlap;
      return b.candidate.post.data.pubDate.getTime() - a.candidate.post.data.pubDate.getTime();
    })
    .slice(0, limit)
    .map((x) => x.candidate);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
