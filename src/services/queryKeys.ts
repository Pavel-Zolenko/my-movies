import type { ContentType } from 'types/tmdb';

type ListCategory = 'popular' | 'top_rated';

interface ListKeyParams {
  contentType: ContentType;
  category: ListCategory;
  page: number;
  language: string;
}

interface ContentKeyParams {
  contentType: ContentType;
  id: string;
  language: string;
}

export const tmdbQueryKeys = {
  all: ['tmdb'] as const, //пока не используется
  list: ({ contentType, category, page, language }: ListKeyParams) =>
    ['tmdb', 'list', contentType, category, { page, language }] as const,
  search: (query: string, language: string) =>
    ['tmdb', 'search', 'movie', { query, language }] as const,
  genres: (contentType: ContentType, language: string) =>
    ['tmdb', 'genres', contentType, { language }] as const,
  content: ({ contentType, id, language }: ContentKeyParams) =>
    ['tmdb', 'content', contentType, id, { language }] as const,
  credits: ({ contentType, id, language }: ContentKeyParams) =>
    ['tmdb', 'credits', contentType, id, { language }] as const,
  images: ({ contentType, id, language }: ContentKeyParams) =>
    ['tmdb', 'images', contentType, id, { language }] as const,
  similar: ({ contentType, id, language }: ContentKeyParams) =>
    ['tmdb', 'similar', contentType, id, { language }] as const,
  videos: ({ contentType, id, language }: ContentKeyParams) =>
    ['tmdb', 'videos', contentType, id, { language }] as const,
};
