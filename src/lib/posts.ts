import type { CollectionEntry } from 'astro:content';

export const formatDate = (date: Date) =>
  date.toLocaleDateString('da-DK', { day: 'numeric', month: 'long', year: 'numeric' });

export const readingTime = (post: CollectionEntry<'posts'>) => {
  const words = post.body.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min. læsning`;
};

export const postUrl = (post: CollectionEntry<'posts'>) =>
  `${import.meta.env.BASE_URL}posts/${post.slug}/`;
