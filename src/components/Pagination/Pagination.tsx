import type { MouseEvent } from 'react';
import {
  Pagination as ShadcnPagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from 'components/shadcn-components/ui/pagination';

interface HomePaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: HomePaginationProps) {
  const visiblePages = Math.min(totalPages, 10);
  const mobilePages: Array<number | 'ellipsis-before' | 'ellipsis-after'> =
    visiblePages <= 6
      ? Array.from({ length: visiblePages }, (_, index) => index + 1)
      : page <= 4
        ? [1, 2, 3, 4, 'ellipsis-after', visiblePages]
        : page >= visiblePages - 3
          ? [
              1,
              'ellipsis-before',
              visiblePages - 3,
              visiblePages - 2,
              visiblePages - 1,
              visiblePages,
            ]
          : [
              1,
              'ellipsis-before',
              page - 1,
              page,
              page + 1,
              'ellipsis-after',
              visiblePages,
            ];
  const goToPage = (event: MouseEvent<HTMLAnchorElement>, nextPage: number) => {
    event.preventDefault();
    onPageChange(nextPage);
  };

  return (
    <ShadcnPagination className="mt-7">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            text=""
            href="#"
            aria-disabled={page <= 1}
            tabIndex={page <= 1 ? -1 : undefined}
            className={page <= 1 ? 'pointer-events-none opacity-50' : undefined}
            onClick={event => goToPage(event, page - 1)}
          />
        </PaginationItem>
        {Array.from({ length: visiblePages }, (_, index) => {
          const pageNumber = index + 1;

          return (
            <PaginationItem
              key={pageNumber}
              className="hidden min-[490px]:block"
            >
              <PaginationLink
                href="#"
                isActive={page === pageNumber}
                className={`h-10 w-10 rounded-lg text-sm font-semibold bg-app-pagination ${page === pageNumber ? 'bg-app-accent text-white hover:bg-app-accent-hover hover:text-white dark:bg-app-accent dark:hover:bg-app-accent-hover' : ''}`}
                aria-label={`Go to page ${pageNumber}`}
                onClick={event => goToPage(event, pageNumber)}
              >
                {pageNumber}
              </PaginationLink>
            </PaginationItem>
          );
        })}
        {mobilePages.map(item => (
          <PaginationItem
            key={item}
            className="min-[490px]:hidden"
          >
            {typeof item === 'number' ? (
              <PaginationLink
                href="#"
                isActive={page === item}
                className={`h-10 w-10 rounded-lg text-sm font-semibold bg-app-pagination ${page === item ? 'bg-app-accent text-white hover:bg-app-accent-hover hover:text-white dark:bg-app-accent dark:hover:bg-app-accent-hover' : ''}`}
                aria-label={`Go to page ${item}`}
                onClick={event => goToPage(event, item)}
              >
                {item}
              </PaginationLink>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            text=""
            href="#"
            aria-disabled={page >= visiblePages}
            tabIndex={page >= visiblePages ? -1 : undefined}
            className={
              page >= visiblePages
                ? 'pointer-events-none opacity-50'
                : undefined
            }
            onClick={event => goToPage(event, page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </ShadcnPagination>
  );
}
