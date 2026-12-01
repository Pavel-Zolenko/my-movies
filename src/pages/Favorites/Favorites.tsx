import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { Clapperboard, Heart, Star, Tv } from 'lucide-react';
import { cn } from 'lib/utils';
import { FavoriteFilter } from 'types/tmdb';
import favoritesBackground from 'images/favorites-bg.jpg';

import { useFavoritesList } from 'hooks/useFavorites';
import { FavoriteItem, FavoriteType } from 'types/favorites';
import { MovieCard } from 'components/MovieCard/MovieCard';

export default function Favorites() {
  const [filter, setFilter] = useState<FavoriteFilter>('all');

  const { t } = useTranslation();
  const favorites = useFavoritesList();

  // Формируем общий список
  const favoriteItems = [
    ...favorites.movies.map(item => ({
      item,
      type: 'movie' as const,
    })),

    ...favorites.tv.map(item => ({
      item,
      type: 'tv' as const,
    })),
  ];

  const filteredItems = favoriteItems
    .filter(({ type }) => {
      if (filter === 'movies') return type === 'movie';

      if (filter === 'tv') return type === 'tv';

      return true;
    })
    .sort((a, b) => b.item.addedAt - a.item.addedAt);

  const isFavoriteEmpty = favoriteItems.length === 0;

  const emptyMessageKey: Record<Exclude<FavoriteFilter, 'all'>, string> = {
    movies: 'favorites.emptyMovies',
    tv: 'favorites.emptySeries',
  };

  const emptyMessage =
    filter !== 'all' && filteredItems.length === 0
      ? t(emptyMessageKey[filter])
      : null;

  // Преобразование в объект, который ожидает MovieCard
  const getContent = (item: FavoriteItem, type: FavoriteType) => {
    const common = {
      id: item.id,
      poster_path: item.poster_path,
      backdrop_path: item.backdrop_path,
      overview: item.overview,
      vote_average: item.vote_average,
      genre_ids: item.genre_ids,
    };

    if (type === 'movie') {
      return {
        ...common,
        title: item.title,
        release_date: item.release_date,
      };
    }

    return {
      ...common,
      name: item.title,
      first_air_date: item.release_date,
    };
  };

  return (
    <section className="mx-auto max-w-[1680px] px-2 sm:px-4 lg:px-6">
      <div
        className="relative flex items-center min-h-50 text-white border-b border-white/10 bg-cover bg-center "
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(2, 8, 13, 0.98) 0%, rgba(2, 8, 13, 0.88) 29%, rgba(2, 8, 13, 0.24) 66%, rgba(2, 8, 13, 0.12) 100%), url(${favoritesBackground})`,
        }}
      >
        <div className="max-w-140">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <Heart
              aria-hidden="true"
              className="size-5 fill-red-500 text-red-500"
            />
            <span>{t('nav.favorites')}</span>
          </div>
          <h1 className="text-2xl font-extrabold leading-tight sm:text-[32px]">
            {t('favorites.title')}
          </h1>
          <p className="mt-1 max-w-110 text-sm leading-5 text-slate-300">
            {t('favorites.description')}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex min-w-19 items-center gap-2.5">
              <Clapperboard
                aria-hidden="true"
                className="size-7 text-slate-200"
              />
              <div>
                <strong className="block text-base leading-4">
                  {favorites.movies.length}
                </strong>
                <span className="text-xs text-slate-300">
                  {t('favorites.movies')}
                </span>
              </div>
            </div>
            <span aria-hidden="true" className="h-8 w-px bg-white/15" />
            <div className="flex min-w-19 items-center gap-2.5">
              <Tv aria-hidden="true" className="size-7 text-slate-200" />
              <div>
                <strong className="block text-base leading-4">
                  {favorites.tv.length}
                </strong>
                <span className="text-xs text-slate-300">
                  {t('favorites.series')}
                </span>
              </div>
            </div>
            <span aria-hidden="true" className="h-8 w-px bg-white/15" />
            <div className="flex min-w-19 items-center gap-2.5">
              <Star aria-hidden="true" className="size-7 text-slate-200" />
              <div>
                <strong className="block text-base leading-4">
                  {favorites.movies.length + favorites.tv.length}
                </strong>
                <span className="text-xs text-slate-300">
                  {t('favorites.total')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!isFavoriteEmpty ? (
        <div className="my-6 flex gap-3">
          <button
            onClick={() => setFilter('all')}
            className={cn(
              'rounded-lg px-5 py-2 transition-colors',
              filter === 'all'
                ? 'bg-red-500 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            )}
          >
            {t('favorites.all')}
          </button>

          <button
            onClick={() => setFilter('movies')}
            className={cn(
              'rounded-lg px-5 py-2 transition-colors',
              filter === 'movies'
                ? 'bg-red-500 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            )}
          >
            {t('favorites.movies')}
          </button>

          <button
            onClick={() => setFilter('tv')}
            className={cn(
              'rounded-lg px-5 py-2 transition-colors',
              filter === 'tv'
                ? 'bg-red-500 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            )}
          >
            {t('favorites.series')}
          </button>
        </div>
      ) : null}

      {isFavoriteEmpty ? (
        <p className="mt-8 text-center text-slate-500 dark:text-slate-400">
          {t('favorites.empty')}
        </p>
      ) : null}

      {emptyMessage && !isFavoriteEmpty ? (
        <p className="mt-8 text-center text-slate-500 dark:text-slate-400">
          {emptyMessage}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-3 mt-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence initial={false} mode="sync">
          {filteredItems.map(({ item, type }) => (
            <motion.div
              key={`${type}-${item.id}`}
              layout
              exit={{
                scale: [1, 0.7, 0.7],
                x: [0, 0, -60],
                opacity: [1, 1, 0],
                filter: ['blur(0px)', 'blur(0px)', 'blur(4px)'],
              }}
              transition={{
                duration: 0.4,
                times: [0, 0.45, 1],
                ease: 'easeInOut',
                layout: {
                  duration: 0.4,
                  ease: 'easeInOut',
                },
              }}
            >
              <MovieCard
                content={getContent(item, type)}
                contentType={type}
                favoriteButtonMode="remove"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
