import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { preload } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import type { ContentType, TMDBContent } from 'types/tmdb';
import { useTranslation } from 'react-i18next';
import { imageUrl } from 'services/api';
import { LiaImdb } from 'react-icons/lia';
import { contentTitle } from 'services/content';
import { getGenreNames } from 'services/genres';
import { getYear } from 'services/formatRuntime';
import { usePreferences } from 'services/preferences';
import { AnimateIcon } from '@animate-ui/react/icons';
import { useGenresQuery } from 'hooks/useTmdbQueries';
import { Play } from 'components/shadcn-components/animate-ui/icons/play';
import { ChevronLeft } from 'components/shadcn-components/animate-ui/icons/chevron-left';
import { ChevronRight } from 'components/shadcn-components/animate-ui/icons/chevron-right';

interface HomeSliderProps {
  movies: TMDBContent[];
  contentType: ContentType;
}

const getSlide = (items: TMDBContent[], position: number) =>
  items[(position + items.length) % items.length];

export function Slider({ movies, contentType }: HomeSliderProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const { t } = useTranslation();
  const { apiLanguage } = usePreferences();

  const { data: genresResponse } = useGenresQuery(contentType, apiLanguage);

  const featured = movies.slice(0, 9);

  const firstImage = imageUrl(
    featured[0]?.backdrop_path ?? featured[0]?.poster_path,
    'w780'
  );

  if (firstImage) {
    preload(firstImage, { as: 'image', fetchPriority: 'high' });
  }

  useEffect(() => setActiveSlide(0), [movies]);

  useEffect(() => {
    if (featured.length < 2) return;
    const timer = window.setInterval(
      () => setActiveSlide(current => (current + 1) % featured.length),
      6500
    );
    return () => window.clearInterval(timer);
  }, [featured.length]);

  if (!featured.length) return null;

  const selectPrevious = () =>
    setActiveSlide(
      current => (current - 1 + featured.length) % featured.length
    );

  const selectNext = () =>
    setActiveSlide(current => (current + 1) % featured.length);

  const center = featured[activeSlide];

  const previous = getSlide(featured, activeSlide - 1);
  const next = getSlide(featured, activeSlide + 1);

  const sideSlide = (movie: TMDBContent, side: 'left' | 'right') => (
    <motion.div
      key={movie.id}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 0.62, scale: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative z-1 min-w-0 hidden overflow-hidden md:block"
    >
      <img
        src={imageUrl(movie.backdrop_path ?? movie.poster_path, 'w780')}
        alt=""
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div
        className={`absolute bottom-11 text-white ${
          side === 'right' ? 'left-14 right-7' : 'inset-x-7'
        }`}
      >
        <p className="text-xl font-bold uppercase leading-tight">
          {contentTitle(movie)}
        </p>
        <p className="inline-flex items-center justify-center gap-1.5 mt-3 text-sm text-slate-200">
          <span>{getYear(movie.release_date || movie.first_air_date)} · </span>
          <span>{getGenreNames(genresResponse, movie)} ·</span>
          <span>
            <LiaImdb size={22} />
          </span>
          <span> {movie.vote_average.toFixed(1)}</span>
        </p>
      </div>
    </motion.div>
  );

  return (
    <section className="relative isolate overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-2xl dark:border-white/6">
      <div className="grid h-80 grid-cols-1 md:h-90 md:grid-cols-[1.2fr_1fr_1.2fr]">
        {sideSlide(previous, 'left')}

        <div className="relative z-2 min-w-0 overflow-hidden md:mx-[-34%] md:[clip-path:polygon(20%_0,100%_0,80%_100%,0_100%)] bg-app-accent">
          <div className="relative h-full min-w-0 overflow-hidden md:[clip-path:polygon(21%_0,99%_0,79%_100%,1%_100%)] bg-black">
            <AnimatePresence mode="wait">
              <motion.div
                key={center.id}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -28 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="relative h-full"
              >
                <img
                  src={imageUrl(
                    center.backdrop_path ?? center.poster_path,
                    'w780'
                  )}
                  alt={contentTitle(center)}
                  loading="eager"
                  fetchPriority="high"
                  className=" h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/30" />

                <div className="absolute inset-x-18 bottom-8 text-white xl:inset-x-24">
                  <span className="mb-1 inline-block rounded-md bg-app-accent px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide">
                    {t(contentType === 'tv' ? 'topRatedTV' : 'topRatedFilms')}
                  </span>
                  <h1 className="text-4xl font-black uppercase leading-none sm:text-2xl">
                    {contentTitle(center)}
                  </h1>
                  <p className="inline-flex items-center justify-center gap-1.5 mt-3 text-sm text-slate-200">
                    <span>
                      {getYear(center.release_date || center.first_air_date)}{' '}
                      ·{' '}
                    </span>
                    <span>
                      {getGenreNames(genresResponse, center) ||
                        t(
                          contentType === 'tv' ? 'nav.series' : 'nav.films'
                        )}{' '}
                      ·
                    </span>
                    <span>
                      <LiaImdb size={22} />
                    </span>
                    <span> {center.vote_average.toFixed(1)}</span>
                  </p>

                  <div className="mt-4 flex gap-2">
                    <AnimateIcon animateOnHover>
                      <Link
                        to={`/${contentType === 'tv' ? 'series' : 'movies'}/${center.id}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-app-accent px-4 py-2 text-sm font-bold transition hover:bg-app-accent-hover"
                      >
                        <Play size={18} /> {t('watch')}
                      </Link>
                    </AnimateIcon>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {sideSlide(next, 'right')}
      </div>

      <AnimateIcon animateOnHover>
        <button
          type="button"
          onClick={selectPrevious}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-app-surface-muted/70 p-3 text-white transition hover:bg-app-accent"
        >
          <ChevronLeft size={22} />
        </button>
      </AnimateIcon>

      <AnimateIcon animateOnHover>
        <button
          type="button"
          onClick={selectNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-app-surface-muted/70 p-3 text-white transition hover:bg-app-accent"
        >
          <ChevronRight size={22} />
        </button>
      </AnimateIcon>

      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-3">
        {featured.map((movie, index) => (
          <button
            key={movie.id}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all ${index === activeSlide ? 'w-6 bg-app-accent' : 'w-3 bg-white  hover:bg-slate-400/70'}`}
          />
        ))}
      </div>
    </section>
  );
}
