import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
      <p className="text-7xl font-black text-app-accent-text">404</p>
      <h1 className="mt-4 text-2xl font-bold">Сторінку не знайдено</h1>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-app-accent px-5 py-3 font-semibold text-white hover:bg-app-accent-hover"
      >
        До фільмів
      </Link>
    </section>
  );
}
