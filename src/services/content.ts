import type { TMDBContent } from 'types/tmdb';

export const contentTitle = (content: TMDBContent) =>
  content.title ||
  content.name ||
  content.original_title ||
  content.original_name ||
  'Untitled';
