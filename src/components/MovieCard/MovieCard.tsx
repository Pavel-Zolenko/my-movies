import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { FiStar } from 'react-icons/fi';
import type { ContentType, TMDBContent } from 'types/tmdb';
import { imageUrl } from 'services/api';
import { getYear } from 'services/formatRuntime';
import { getGenreNames } from 'services/genres';
import { usePreferences } from 'services/preferences';
import { useGenresQuery } from 'hooks/useTmdbQueries';
import imagePlaceholder from 'images/no-poster.jpg';
import { AnimateIcon } from '@animate-ui/react/icons';
import { Trash } from 'components/shadcn-components/animate-ui/icons/trash';
import { IconHeart } from 'components/shadcn-components/animate-ui/icons/heart-particles';

import { normalizeFavorite } from '../../services/favorites';
import { useFavoriteItem } from 'hooks/useFavorites';
import { contentTitle } from 'services/content';

interface MovieCardProps {
  content: TMDBContent;
  contentType: ContentType;
  favoriteButtonMode?: 'toggle' | 'remove';
  compact?: boolean;
}

export function MovieCard({
  content,
  contentType,
  favoriteButtonMode = 'toggle',
  compact = false,
}: MovieCardProps) {
  const { apiLanguage } = usePreferences();

  const { data: genresResponse } = useGenresQuery(contentType, apiLanguage);
  const genres = getGenreNames(genresResponse, content);

  const { favorite, toggle } = useFavoriteItem(contentType, content.id);
  const handleFavoriteClick = (content: TMDBContent) => {
    const favoriteItem = normalizeFavorite(content, contentType);
    toggle(favoriteItem);
  };

  const destination =
    contentType === 'tv' ? `/series/${content.id}` : `/movies/${content.id}`;

  const image = imageUrl(content.backdrop_path, compact ? 'w342' : 'w780');

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Link
        to={destination}
        className="group relative flex h-full min-h-55 flex-col overflow-hidden rounded-xl border border-slate-200 bg-app-surface  shadow-[0_12px_26px_rgba(0,0,0,.08)] transition-colors hover:border-app-accent/35 dark:border-white/5 dark:shadow-[0_12px_26px_rgba(0,0,0,.18)]"
      >
        <div
          className={`${compact ? 'h-44' : 'h-34 sm:h-38'} relative overflow-hidden`}
        >
          <img
            src={image || imagePlaceholder}
            alt={contentTitle(content)}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-app-surface to-transparent" />
          {content.vote_average > 0 && (
            <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-app-surface-muted/90 px-2 py-1 text-xs font-bold text-white shadow">
              <FiStar className="fill-yellow-400 text-yellow-400" />
              {content.vote_average.toFixed(1)}
            </span>
          )}
        </div>

        <div className="relative flex flex-1 flex-col px-3 pb-3">
          <h3 className="line-clamp-1 text-sm font-bold uppercase tracking-tight text-slate-900 dark:text-slate-100">
            {contentTitle(content)}
          </h3>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {getYear(content.release_date ?? content.first_air_date)}
            {genres ? ` · ${genres}` : ''}
          </p>

          <div className="flex items-end justify-between mt-0.5">
            {!compact && (
              <p className="line-clamp-2 pr-3 text-xs leading-4 text-slate-600 dark:text-slate-300">
                {content.overview || '—'}
              </p>
            )}

            {!compact && (
              <div
                onClick={event => {
                  event.preventDefault();
                  event.stopPropagation();
                  handleFavoriteClick(content);
                }}
              >
                {favoriteButtonMode === 'remove' ? (
                  <AnimateIcon animateOnHover>
                    <div
                      className={`rounded-lg border p-1.5 transition-colors ${
                        favorite
                          ? 'bg-app-accent/10 text-app-accent-text'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-app-accent/40  dark:border-white/7 dark:bg-white/4 dark:text-slate-300'
                      }`}
                    >
                      <Trash size={20} />
                    </div>
                  </AnimateIcon>
                ) : (
                  <IconHeart favorite={favorite} />
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
