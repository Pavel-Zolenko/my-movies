import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { usePreferences } from 'services/preferences';
import {
  usePopularMoviesQuery,
  useTopRatedMoviesQuery,
} from 'hooks/useTmdbQueries';
import { ContentSection } from 'components/ContentSection/ContentSection';
import { Pagination } from 'components/Pagination/Pagination';
import { Slider } from 'components/Slider/Slider';
import {
  SliderSkeleton,
  MediaGridSkeleton,
} from 'components/Skeletons/Skeletons';
import { QueryError } from 'components/QueryError/QueryError';

export default function Home() {
  const [page, setPage] = useState(1);

  const { apiLanguage } = usePreferences();
  const { t } = useTranslation();

  const moviesQuery = usePopularMoviesQuery(page, apiLanguage);
  const topRatedQuery = useTopRatedMoviesQuery(page, apiLanguage);

  const movies = moviesQuery.data?.results ?? [];
  const topRated = topRatedQuery.data?.results ?? [];
  const totalPages = moviesQuery.data?.total_pages ?? 1;

  const loadingPopularFilms = t('loadingSection', {
    section: t('popularFilms'),
  });
  const loadingTopRatedFilms = t('loadingSection', {
    section: t('topRatedFilms'),
  });

  return (
    <div className="mx-auto max-w-[1680px] px-4 pb-10 pt-4 sm:px-6 lg:px-9">
      {topRatedQuery.data ? (
        <Slider movies={topRated} contentType="movie" />
      ) : topRatedQuery.isPending ? (
        <SliderSkeleton loadingLabel={loadingTopRatedFilms} />
      ) : topRatedQuery.isError ? (
        <QueryError
          message={t('loadError')}
          retryLabel={t('retry')}
          onRetry={() => {
            void topRatedQuery.refetch();
          }}
        />
      ) : null}

      {moviesQuery.data ? (
        <>
          <ContentSection
            content={movies}
            title={t('popularFilms')}
            contentType="movie"
          />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      ) : moviesQuery.isPending ? (
        <MediaGridSkeleton
          title={t('popularFilms')}
          loadingLabel={loadingPopularFilms}
        />
      ) : moviesQuery.isError ? (
        <QueryError
          message={t('loadError')}
          retryLabel={t('retry')}
          onRetry={() => {
            void moviesQuery.refetch();
          }}
        />
      ) : null}
    </div>
  );
}
