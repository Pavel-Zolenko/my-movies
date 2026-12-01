import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/scrollbar';
import Loader from 'components/Loader/Loader';
import { MovieCard } from 'components/MovieCard/MovieCard';
import { contentTitle } from 'services/content';
import { imageUrl } from 'services/api';
import { formatRuntime, getYear } from 'services/formatRuntime';
import { usePreferences } from 'services/preferences';
import type { ContentType, TMDBContent } from 'types/tmdb';
import imagePlaceholder from 'images/no-poster.jpg';
import { useFavoriteItem } from 'hooks/useFavorites';
import {
  useContentByIdQuery,
  useCreditsQuery,
  useScreenshotsQuery,
  useSimilarQuery,
} from 'hooks/useTmdbQueries';
import { normalizeFavorite } from 'services/favorites';
import { AnimateIcon } from '@animate-ui/react/icons';
import { Heart } from 'components/shadcn-components/animate-ui/icons/heart';
import { Trash } from 'components/shadcn-components/animate-ui/icons/trash';
import { MoveLeft } from 'components/shadcn-components/animate-ui/icons/move-left';
import Trailer from 'components/Trailer/Trailer';
import {
  FiClock,
  FiGlobe,
  FiMessageSquare,
  FiStar,
  FiUsers,
} from 'react-icons/fi';

interface MovieDetailsProps {
  contentType: ContentType;
}

const InfoRow = ({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) => (
  <div className="flex items-start gap-3 text-sm">
    <span className="mt-0.5 text-slate-500 dark:text-slate-300">{icon}</span>
    <p>
      <span className="mr-1 text-slate-500 dark:text-slate-400">{label}:</span>
      <span className="text-slate-800 dark:text-slate-100">{children}</span>
    </p>
  </div>
);

export default function MovieDetails({ contentType }: MovieDetailsProps) {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const { apiLanguage } = usePreferences();

  const contentQuery = useContentByIdQuery(contentType, id, apiLanguage);
  const creditsQuery = useCreditsQuery(contentType, id, apiLanguage);
  const screenshotsQuery = useScreenshotsQuery(contentType, id, apiLanguage);
  const similarQuery = useSimilarQuery(contentType, id, apiLanguage);

  const content = contentQuery.data ?? null;
  const credits = creditsQuery.data ?? null;
  const screenshots = (screenshotsQuery.data?.backdrops ?? [])
    .slice(0, 8)
    .map(image => image.file_path);
  const similar = (similarQuery.data?.results ?? []).slice(0, 5);
  const isLoading =
    contentQuery.isLoading ||
    creditsQuery.isLoading ||
    screenshotsQuery.isLoading ||
    similarQuery.isLoading;
  const hasError =
    contentQuery.isError ||
    creditsQuery.isError ||
    screenshotsQuery.isError ||
    similarQuery.isError;

  const { favorite, toggle } = useFavoriteItem(contentType, Number(id));

  const handleFavoriteClick = (content: TMDBContent) => {
    const favoriteItem = normalizeFavorite(content, contentType);
    toggle(favoriteItem);
  };

  useEffect(() => {
    if (content) document.title = `${contentTitle(content)}`;
    return () => {
      document.title = 'CineVerse';
    };
  }, [content]);

  if (isLoading) return <Loader />;
  if (hasError || !content)
    return (
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="text-2xl font-bold">Не вдалося завантажити сторінку</h1>
        <Link
          to="/"
          className="mt-5 inline-flex text-app-accent-text hover:underline"
        >
          {t('back')}
        </Link>
      </section>
    );

  const title = contentTitle(content);
  const releaseDate = content.release_date ?? content.first_air_date;
  const runtime = content.runtime ?? content.episode_run_time?.[0];
  const seasons = content.number_of_seasons
    ? `${content.number_of_seasons} ${t('seasons')}`
    : '—';
  const director = credits?.crew.find(
    person => person.job === 'Director' || person.job === 'Creator'
  );
  const cast =
    credits?.cast
      .slice(0, 4)
      .map(person => person.name)
      .join(', ') || '—';
  const rating = content.vote_average.toFixed(1);
  const backDestination = contentType === 'tv' ? '/series' : '/';
  const poster = imageUrl(content.poster_path, 'w500') || imagePlaceholder;

  return (
    <>
      <section className="relative overflow-hidden">
        {content.backdrop_path && (
          <div
            className="absolute inset-x-0 top-0 h-130 opacity-20"
            style={{
              backgroundImage: `url(${imageUrl(content.backdrop_path, 'w1280')})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
            }}
          />
        )}

        <div className="absolute inset-x-0 top-0 h-130 bg-linear-to-b from-app-bg/30 via-app-bg/80 to-app-bg" />

        <div className="relative mx-auto max-w-310 px-4 pb-8 pt-4 sm:px-6 lg:px-0">
          <AnimateIcon animateOnHover>
            <Link
              to={backDestination}
              className="inline-flex items-center gap-2 py-3 text-xs text-slate-500 transition hover:text-app-accent-text dark:text-slate-400"
            >
              <MoveLeft size={17} /> {t('back')}
            </Link>
          </AnimateIcon>

          <div className="mt-2 grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)_280px] lg:gap-10">
            <div className="relative mx-auto w-full max-w-67.5 lg:mx-0">
              <img
                src={poster}
                alt={title}
                className="aspect-2/3 w-full rounded-lg object-cover shadow-2xl"
              />
              {content.vote_average > 0 && (
                <span className="absolute bottom-3 right-3 grid h-14 w-14 place-items-center rounded-full border-2 border-yellow-400 bg-[#08111a] text-sm font-bold text-white shadow-lg">
                  {rating}
                </span>
              )}
            </div>

            <div className="pt-1">
              <h1 className="text-3xl font-black leading-tight sm:text-4xl">
                {title}
              </h1>
              <p className="mt-2 text-sm text-app-text-muted">
                {getYear(releaseDate)} ·{' '}
                {content.genres?.map(genre => genre.name).join(', ') || '—'} ·{' '}
                {runtime ? formatRuntime(runtime) : seasons}
              </p>
              <div className="mt-7 space-y-4">
                <InfoRow icon={<FiGlobe />} label={t('director')}>
                  {director?.name || '—'}
                </InfoRow>
                <InfoRow icon={<FiUsers />} label={t('cast')}>
                  {cast}
                </InfoRow>
                <InfoRow icon={<FiClock />} label={t('duration')}>
                  {runtime ? formatRuntime(runtime) : seasons}
                </InfoRow>
                <InfoRow icon={<FiMessageSquare />} label={t('language')}>
                  {content.spoken_languages
                    ?.slice(0, 2)
                    .map(language => language.name)
                    .join(', ') ||
                    content.original_language?.toUpperCase() ||
                    '—'}
                </InfoRow>
              </div>
            </div>

            <aside className="flex flex-col gap-2">
              <div className="rounded-lg border border-slate-200 bg-app-surface p-5 shadow-sm backdrop-blur dark:border-white/6">
                <div className="flex items-center gap-3">
                  <FiStar className="h-7 w-7 fill-yellow-400 text-yellow-400" />
                  <strong className="text-2xl">
                    {rating}
                    <small className="ml-1 text-xs font-normal text-slate-500 dark:text-slate-400">
                      /10
                    </small>
                  </strong>
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {t('rating')}
                  <br />
                  {content.vote_count?.toLocaleString() ?? 0} {t('votes')}
                </p>
              </div>

              <Trailer contentType={contentType} id={id} />

              <AnimateIcon animateOnHover>
                <button
                  type="button"
                  onClick={event => {
                    handleFavoriteClick(content);
                  }}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-app-surface px-4 py-3 text-sm font-medium shadow-sm transition hover:border-app-accent hover:text-app-accent-text dark:border-white/6 ${
                    favorite ? 'text-app-accent-text' : ''
                  }`}
                >
                  {favorite ? <Trash size={18} /> : <Heart size={18} />}
                  {favorite ? t('removefavorite') : t('addfavorite')}
                </button>
              </AnimateIcon>
            </aside>
          </div>

          <div className="mt-6 rounded-lg border border-slate-200 bg-app-surface p-5 shadow-sm backdrop-blur dark:border-white/6">
            <h2 className="font-bold">{t('about')}</h2>
            <p className="mt-3 max-w-5xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              {content.overview || '—'}
            </p>
          </div>

          {screenshots.length > 0 && (
            <section className="mt-6">
              <h2 className="border-l-[3px] border-app-accent pl-2 text-lg font-bold">
                {t('frames')}
              </h2>
              <Swiper
                modules={[Scrollbar]}
                slidesPerView="auto"
                spaceBetween={12}
                grabCursor
                scrollbar={{ draggable: true }}
                className="screenshots-swiper mt-3 pb-2"
              >
                {screenshots.map((path, index) => (
                  <SwiperSlide key={path} className="w-auto!">
                    <motion.img
                      whileHover={{ scale: 1.03 }}
                      src={imageUrl(path, 'w780')}
                      alt={`${title} screenshot ${index + 1}`}
                      className="aspect-video h-32 rounded-md object-cover sm:h-36"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </section>
          )}

          {similar.length > 0 && (
            <section className="mt-6">
              <h2 className="border-l-[3px] border-app-accent pl-2 text-lg font-bold">
                {t('similar')}
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {similar.map(item => (
                  <MovieCard
                    key={item.id}
                    content={item}
                    contentType={contentType}
                    compact
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </>
  );
}
