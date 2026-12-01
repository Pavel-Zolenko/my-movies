import { useQuery } from '@tanstack/react-query';
import {
  fetchContentById,
  fetchCredits,
  fetchGenres,
  fetchMovies,
  fetchPopularMovies,
  fetchPopularSeries,
  fetchScreenshots,
  fetchSimilar,
  fetchTopRatedMovies,
  fetchTopRatedTV,
  fetchVideos,
} from 'services/api';
import { tmdbQueryKeys } from 'services/queryKeys';
import type { ContentType } from 'types/tmdb';

export const usePopularMoviesQuery = (page: number, language: string) =>
  useQuery({
    queryKey: tmdbQueryKeys.list({
      contentType: 'movie',
      category: 'popular',
      page,
      language,
    }),
    queryFn: ({ signal }) => fetchPopularMovies(page, language, signal),
  });

export const useTopRatedMoviesQuery = (page: number, language: string) =>
  useQuery({
    queryKey: tmdbQueryKeys.list({
      contentType: 'movie',
      category: 'top_rated',
      page,
      language,
    }),
    queryFn: ({ signal }) => fetchTopRatedMovies(page, language, signal),
  });

export const useTopRatedTVQuery = (page: number, language: string) =>
  useQuery({
    queryKey: tmdbQueryKeys.list({
      contentType: 'tv',
      category: 'top_rated',
      page,
      language,
    }),
    queryFn: ({ signal }) => fetchTopRatedTV(page, language, signal),
  });

export const usePopularSeriesQuery = (page: number, language: string) =>
  useQuery({
    queryKey: tmdbQueryKeys.list({
      contentType: 'tv',
      category: 'popular',
      page,
      language,
    }),
    queryFn: ({ signal }) => fetchPopularSeries(page, language, signal),
  });

export const useGenresQuery = (contentType: ContentType, language: string) =>
  useQuery({
    queryKey: tmdbQueryKeys.genres(contentType, language),
    queryFn: ({ signal }) => fetchGenres(contentType, language, signal),
  });

export const useMovieSearchQuery = (query: string, language: string) =>
  useQuery({
    queryKey: tmdbQueryKeys.search(query, language),
    queryFn: ({ signal }) => fetchMovies(query, language, signal),
    enabled: query.length >= 2,
  });

export const useContentByIdQuery = (
  contentType: ContentType,
  id: string | undefined,
  language: string
) =>
  useQuery({
    queryKey: tmdbQueryKeys.content({
      contentType,
      id: id ?? '',
      language,
    }),
    queryFn: ({ signal }) =>
      fetchContentById(contentType, id ?? '', language, signal),
    enabled: Boolean(id),
  });

export const useCreditsQuery = (
  contentType: ContentType,
  id: string | undefined,
  language: string
) =>
  useQuery({
    queryKey: tmdbQueryKeys.credits({
      contentType,
      id: id ?? '',
      language,
    }),
    queryFn: ({ signal }) =>
      fetchCredits(contentType, id ?? '', language, signal),
    enabled: Boolean(id),
  });

export const useScreenshotsQuery = (
  contentType: ContentType,
  id: string | undefined,
  language: string
) =>
  useQuery({
    queryKey: tmdbQueryKeys.images({
      contentType,
      id: id ?? '',
      language,
    }),
    queryFn: ({ signal }) =>
      fetchScreenshots(contentType, id ?? '', language, signal),
    enabled: Boolean(id),
  });

export const useSimilarQuery = (
  contentType: ContentType,
  id: string | undefined,
  language: string
) =>
  useQuery({
    queryKey: tmdbQueryKeys.similar({
      contentType,
      id: id ?? '',
      language,
    }),
    queryFn: ({ signal }) =>
      fetchSimilar(contentType, id ?? '', language, signal),
    enabled: Boolean(id),
  });

export const useVideosQuery = (
  contentType: ContentType,
  id: string | undefined,
  language: string
) =>
  useQuery({
    queryKey: tmdbQueryKeys.videos({
      contentType,
      id: id ?? '',
      language,
    }),
    queryFn: ({ signal }) =>
      fetchVideos(contentType, id ?? '', language, signal),
    enabled: Boolean(id),
  });
