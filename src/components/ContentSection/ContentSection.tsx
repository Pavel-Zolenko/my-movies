import type { ContentType, TMDBContent } from 'types/tmdb';
import { MovieCard } from 'components/MovieCard/MovieCard';

interface ContentSectionProps {
  content: TMDBContent[];
  title: string;
  contentType: ContentType;
}

export function ContentSection({
  content,
  title,
  contentType,
}: ContentSectionProps) {
  return (
    <section className="mt-6">
      <h2 className="border-l-[3px] border-app-accent pl-2 text-xl font-bold tracking-tight sm:text-2xl">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-3 mt-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {content.map(movie => (
          <MovieCard key={movie.id} content={movie} contentType={contentType} />
        ))}
      </div>
    </section>
  );
}
