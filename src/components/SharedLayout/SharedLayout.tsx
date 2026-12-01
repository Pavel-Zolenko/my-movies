import { useTranslation } from 'react-i18next';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiChevronDown, FiMoon, FiSearch, FiSun } from 'react-icons/fi';
import { contentTitle } from 'services/content';
import { usePreferences } from 'services/preferences';
import { imageUrl } from 'services/api';
import type { TMDBContent } from 'types/tmdb';
import { getYear } from 'services/formatRuntime';
import imagePlaceholder from 'images/no-poster.jpg';
import { useMovieSearchQuery } from 'hooks/useTmdbQueries';
import { AnimateIcon } from '@animate-ui/react/icons';
import { UserRound } from 'components/shadcn-components/animate-ui/icons/user-round';

const navigationLink = ({ isActive }: { isActive: boolean }) =>
  `relative px-1 py-3 text-sm font-semibold transition-colors after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:bg-app-accent after:transition-all hover:text-app-text md:py-5 md:after:bottom-2 ${
    isActive
      ? 'text-slate-900 after:w-full dark:text-white'
      : 'text-slate-500 dark:text-slate-400'
  }`;

export function SharedLayout() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isSuggestionsOpen, setSuggestionsOpen] = useState(false);
  const [isLanguageMenuOpen, setLanguageMenuOpen] = useState(false);

  const { t } = useTranslation();
  const navigate = useNavigate();
  const { language, setLanguage, theme, toggleTheme, apiLanguage } =
    usePreferences();

  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  const searchQuery = useMovieSearchQuery(debouncedQuery, apiLanguage);

  const suggestions = isSuggestionsOpen
    ? (searchQuery.data?.results ?? []).slice(0, 6)
    : [];

  useEffect(() => {
    const cleanedQuery = query.trim();
    if (cleanedQuery.length < 2) {
      setDebouncedQuery('');
      return;
    }

    const timer = window.setTimeout(() => setDebouncedQuery(cleanedQuery), 300);

    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const closeMenus = (event: MouseEvent) => {
      if (!searchRef.current?.contains(event.target as Node))
        setSuggestionsOpen(false);
      if (!languageRef.current?.contains(event.target as Node))
        setLanguageMenuOpen(false);
    };
    document.addEventListener('mousedown', closeMenus);
    return () => document.removeEventListener('mousedown', closeMenus);
  }, []);

  const runSearch = () => {
    const cleanedQuery = query.trim();
    if (!cleanedQuery) return;
    navigate(`/movies?query=${encodeURIComponent(cleanedQuery)}`);
    setSuggestionsOpen(false);
  };

  const chooseSuggestion = (content: TMDBContent) => {
    navigate(`/movies/${content.id}`);
    setQuery('');
    setSuggestionsOpen(false);
    searchInputRef.current?.blur();
  };

  const lightTheme = theme === 'light';

  return (
    <div className="min-h-screen bg-app-bg text-app-text">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-app-surface/95 backdrop-blur dark:border-white/6">
        <div className="mx-auto grid min-h-14 max-w-[1600px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 px-4 pt-2 sm:px-6 lg:px-9 md:grid-cols-[auto_auto_minmax(0,1fr)_auto]">
          <Link
            to="/"
            className="col-start-1 row-start-1 shrink-0 text-xl font-extrabold tracking-[-1.3px] text-slate-900 dark:text-white"
          >
            <span className="text-app-accent">Cine</span>Verse
          </Link>

          <nav className="col-span-3 row-start-2 flex w-full items-center justify-center gap-6 md:col-span-1 md:col-start-2 md:row-start-1">
            <NavLink end to="/" className={navigationLink}>
              {t('nav.films')}
            </NavLink>
            <NavLink to="/series" className={navigationLink}>
              {t('nav.series')}
            </NavLink>
            <NavLink to="/favorites" className={navigationLink}>
              {t('nav.favorites')}
            </NavLink>
          </nav>

          <div
            ref={searchRef}
            className="relative col-start-2 row-start-1 mx-auto w-full max-w-85 md:col-start-3 
              max-[400px]:focus-within:absolute
              max-[400px]:focus-within:left-1/2
              max-[400px]:focus-within:top-2
              max-[400px]:focus-within:z-50
              max-[400px]:focus-within:w-[90vw]
              max-[400px]:focus-within:max-w-none
              max-[400px]:focus-within:-translate-x-1/2
              max-[400px]:focus-within:drop-shadow-lg/50
              transition-[width,transform] duration-300 ease-in-out"
          >
            <form
              onSubmit={event => {
                event.preventDefault();
                runSearch();
              }}
            >
              <label className="sr-only" htmlFor="header-search">
                {t('search')}
              </label>
              <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                ref={searchInputRef}
                id="header-search"
                value={query}
                onBlur={() => {
                  setQuery('');
                  setSuggestionsOpen(false);
                }}
                onChange={event => {
                  const nextQuery = event.target.value;
                  setQuery(nextQuery);
                  setSuggestionsOpen(nextQuery.trim().length >= 2);
                }}
                placeholder={t('search')}
                className={
                  lightTheme
                    ? 'h-9 w-full rounded-lg border border-slate-200 bg-app-surface-muted pl-9 pr-3 text-sm outline-none transition focus:border-app-accent focus:ring-2 focus:ring-red-100'
                    : 'h-9 w-full rounded-lg border border-white/5 bg-app-surface-muted pl-9 pr-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-app-accent/70 focus:ring-2 focus:ring-red-500/15'
                }
              />
            </form>
            <AnimatePresence>
              {suggestions.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute top-11 z-50 w-full overflow-hidden rounded-xl border border-slate-200 bg-app-surface p-1 shadow-xl dark:border-white/8 dark:shadow-2xl"
                >
                  {suggestions.map(item => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onPointerDown={event => event.preventDefault()}
                        onClick={() => chooseSuggestion(item)}
                        className={
                          lightTheme
                            ? 'flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-slate-100'
                            : 'flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-white/6'
                        }
                      >
                        <img
                          className="h-12 w-8 rounded object-cover"
                          src={
                            imageUrl(item.poster_path, 'w185') ||
                            imagePlaceholder
                          }
                          alt=""
                        />
                        <span className="min-w-0">
                          <strong className="block truncate text-sm">
                            {contentTitle(item)}
                          </strong>
                          <small className="text-slate-400">
                            {getYear(item.release_date)}
                          </small>
                        </span>
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <div className="col-start-3 row-start-1 ml-auto flex items-center gap-1.5 sm:gap-3 md:col-start-4">
            <div ref={languageRef} className="relative">
              <button
                type="button"
                aria-expanded={isLanguageMenuOpen}
                onClick={() => setLanguageMenuOpen(value => !value)}
                className="flex items-center gap-1 rounded-md px-2 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/6"
              >
                {language === 'uk' ? 'UA' : 'EN'} <FiChevronDown />
              </button>
              <AnimatePresence>
                {isLanguageMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="absolute right-0 top-10 w-28 rounded-lg border border-slate-200 bg-app-surface p-1 shadow-lg dark:border-white/10"
                  >
                    {(['uk', 'en'] as const).map(code => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setLanguage(code);
                          setLanguageMenuOpen(false);
                        }}
                        className={`w-full rounded px-2 py-1.5 text-left text-xs font-bold ${language === code ? 'bg-app-accent text-white' : 'hover:bg-white/10'}`}
                      >
                        {code === 'uk' ? 'Українська' : 'English'}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle colour theme"
              className="rounded-full border border-slate-200 bg-app-surface p-2 text-slate-700 transition hover:border-app-accent hover:text-app-accent-text dark:border-white/8 dark:bg-white/4 dark:text-slate-200 dark:hover:text-white"
            >
              {lightTheme ? <FiSun /> : <FiMoon />}
            </button>
            <AnimateIcon animateOnHover>
              <button
                type="button"
                aria-label="Account"
                className="rounded-full border border-amber-400/70 p-2 text-slate-700 transition hover:bg-amber-400/10 dark:text-slate-200"
              >
                <UserRound size={16} />
              </button>
            </AnimateIcon>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
