import type { GenreListResponse } from 'services/api';
import type { TMDBContent } from 'types/tmdb';

export const getGenreNames = (
  genresResponse: GenreListResponse | undefined,
  content: TMDBContent
): string => {
  const genreMap = new Map(
    (genresResponse?.genres ?? []).map(genre => [genre.id, genre.name])
  );

  return (
    content.genres
      ?.slice(0, 2)
      .map(genre => genre.name)
      .join(', ') ||
    content.genre_ids
      ?.slice(0, 2)
      .map(id => genreMap.get(id))
      .filter((name): name is string => Boolean(name))
      .join(', ') ||
    ''
  );
};
