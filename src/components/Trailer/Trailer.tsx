import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { FiX } from 'react-icons/fi';
import { AnimateIcon } from '@animate-ui/react/icons';
import { Play } from 'components/shadcn-components/animate-ui/icons/play';
import { QueryError } from 'components/QueryError/QueryError';
import { useVideosQuery } from 'hooks/useTmdbQueries';
import { usePreferences } from 'services/preferences';
import type { ContentType } from 'types/tmdb';

interface TrailerProps {
  contentType: ContentType;
  id: string | undefined;
}

export default function Trailer({ contentType, id }: TrailerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const { t } = useTranslation();
  const { apiLanguage } = usePreferences();

  const videosQuery = useVideosQuery(contentType, id, apiLanguage);

  const trailer =
    videosQuery.data?.results.find(
      video => video.site === 'YouTube' && video.type === 'Trailer'
    ) ?? null;

  useEffect(() => {
    setIsOpen(false);
  }, [apiLanguage, contentType, id]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {videosQuery.isError ? (
        <QueryError
          message={t('loadError')}
          retryLabel={t('retry')}
          onRetry={() => {
            void videosQuery.refetch();
          }}
        />
      ) : (
        <AnimateIcon animateOnHover>
          <button
            type="button"
            disabled={videosQuery.isPending || !trailer}
            onClick={() => setIsOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-app-surface px-4 py-3 text-sm font-medium shadow-sm transition hover:border-app-accent hover:text-app-accent-text disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/6"
          >
            <Play size={18} />
            {videosQuery.isPending
              ? t('loadingSection', { section: t('trailer') })
              : trailer
                ? t('trailer')
                : t('noTrailer')}
          </button>
        </AnimateIcon>
      )}

      <AnimatePresence>
        {isOpen && trailer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={t('trailer')}
            onClick={event => {
              if (event.target === event.currentTarget) {
                setIsOpen(false);
              }
            }}
          >
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-black shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close trailer"
                className="absolute right-0.5 top-2 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-app-accent"
              >
                <FiX />
              </button>
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1`}
                title={trailer.name}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
