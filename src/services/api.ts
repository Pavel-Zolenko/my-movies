import axios from 'axios';
import type {
  ContentType,
  Credits,
  Genre,
  ImagesResponse,
  TMDBContent,
  TMDBListResponse,
  VideosResponse,
} from 'types/tmdb';

export interface GenreListResponse {
  genres: Genre[];
}

const client = axios.create({
  baseURL: import.meta.env.VITE_MAIN_URL,
  params: { api_key: import.meta.env.VITE_API_KEY },
});

const request = async <T>(
  url: string,
  language: string,
  params: Record<string, unknown> = {},
  signal?: AbortSignal
) => {
  const { data } = await client.get<T>(url, {
    params: { language, ...params },
    signal,
  });
  return data;
};

export const fetchPopularMovies = (
  page: number,
  language: string,
  signal?: AbortSignal
) =>
  request<TMDBListResponse<TMDBContent>>(
    '/movie/popular',
    language,
    { page },
    signal
  );

export const fetchTopRatedMovies = (
  page: number,
  language: string,
  signal?: AbortSignal
) =>
  request<TMDBListResponse<TMDBContent>>(
    '/movie/top_rated',
    language,
    { page },
    signal
  );

export const fetchTopRatedTV = (
  page: number,
  language: string,
  signal?: AbortSignal
) =>
  request<TMDBListResponse<TMDBContent>>(
    '/tv/top_rated',
    language,
    { page },
    signal
  );

export const fetchPopularSeries = (
  page: number,
  language: string,
  signal?: AbortSignal
) =>
  request<TMDBListResponse<TMDBContent>>(
    '/tv/popular',
    language,
    { page },
    signal
  );

export const fetchGenres = (
  contentType: ContentType,
  language: string,
  signal?: AbortSignal
) =>
  request<GenreListResponse>(
    `/genre/${contentType}/list`,
    language,
    {},
    signal
  );

export const fetchMovies = (
  query: string,
  language: string,
  signal?: AbortSignal
) =>
  request<TMDBListResponse<TMDBContent>>(
    '/search/movie',
    language,
    {
      query,
      include_adult: false,
    },
    signal
  );

export const fetchContentById = (
  contentType: ContentType,
  id: string,
  language: string,
  signal?: AbortSignal
) => request<TMDBContent>(`/${contentType}/${id}`, language, {}, signal);

export const fetchCredits = (
  contentType: ContentType,
  id: string,
  language: string,
  signal?: AbortSignal
) => request<Credits>(`/${contentType}/${id}/credits`, language, {}, signal);

export const fetchScreenshots = (
  contentType: ContentType,
  id: string,
  language: string,
  signal?: AbortSignal
) =>
  request<ImagesResponse>(
    `/${contentType}/${id}/images`,
    language,
    {
      include_image_language: `${language},null`,
    },
    signal
  );

export const fetchSimilar = (
  contentType: ContentType,
  id: string,
  language: string,
  signal?: AbortSignal
) =>
  request<TMDBListResponse<TMDBContent>>(
    `/${contentType}/${id}/similar`,
    language,
    {},
    signal
  );

export const fetchVideos = (
  contentType: ContentType,
  id: string,
  language: string,
  signal?: AbortSignal
) =>
  request<VideosResponse>(`/${contentType}/${id}/videos`, language, {}, signal);

export const imageUrl = (
  path: string | null | undefined,
  size: 'w185' | 'w300' | 'w342' | 'w500' | 'w780' | 'w1280' | 'original'
) => (path ? `https://image.tmdb.org/t/p/${size}${path}` : '');
