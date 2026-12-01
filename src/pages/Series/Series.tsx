import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { usePreferences } from 'services/preferences';
import {
  usePopularSeriesQuery,
  useTopRatedTVQuery,
} from 'hooks/useTmdbQueries';
import { Pagination } from 'components/Pagination/Pagination';
import {
  MediaGridSkeleton,
  SliderSkeleton,
} from 'components/Skeletons/Skeletons';
import { ContentSection } from 'components/ContentSection/ContentSection';
import { Slider } from 'components/Slider/Slider';
import { QueryError } from 'components/QueryError/QueryError';

export default function Series() {
  const [page, setPage] = useState(1);

  const { t } = useTranslation();
  const { apiLanguage } = usePreferences();

  const seriesQuery = usePopularSeriesQuery(page, apiLanguage);
  const topRatedQuery = useTopRatedTVQuery(page, apiLanguage);

  const series = seriesQuery.data?.results ?? [];
  const topRated = topRatedQuery.data?.results ?? [];

  const totalPages = seriesQuery.data?.total_pages ?? 1;
  const isLoading = seriesQuery.isLoading;

  const loadingTopRatedTV = t('loadingSection', {
    section: t('topRatedTV'),
  });

  return (
    <div className="mx-auto max-w-[1680px] px-4 py-7 sm:px-6 lg:px-9">
      {topRatedQuery.data ? (
        <Slider movies={topRated} contentType="tv" />
      ) : topRatedQuery.isPending ? (
        <SliderSkeleton loadingLabel={loadingTopRatedTV} />
      ) : topRatedQuery.isError ? (
        <QueryError
          message={t('loadError')}
          retryLabel={t('retry')}
          onRetry={() => {
            void topRatedQuery.refetch();
          }}
        />
      ) : null}

      {isLoading ? (
        <MediaGridSkeleton
          loadingLabel={t('loadingSection', {
            section: t('popularSeries'),
          })}
        />
      ) : (
        <>
          <ContentSection
            content={series}
            title={t('popularSeries')}
            contentType="tv"
          />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
