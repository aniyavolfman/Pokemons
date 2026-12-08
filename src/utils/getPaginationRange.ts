export type PaginationItem = number | 'ellipsis-start' | 'ellipsis-end';

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/**
 * Page numbers to show, always 7 items or fewer:
 * the first and last page, the current page with one neighbour on each side,
 * and ellipsis markers for the gaps.
 * Example (page 6 of 68): [1, 'ellipsis-start', 5, 6, 7, 'ellipsis-end', 68].
 */
export const getPaginationRange = (currentPage: number, totalPages: number): PaginationItem[] => {
  if (totalPages <= 7) return range(1, totalPages);

  if (currentPage <= 4) return [...range(1, 5), 'ellipsis-end', totalPages];

  if (currentPage >= totalPages - 3) {
    return [1, 'ellipsis-start', ...range(totalPages - 4, totalPages)];
  }

  return [1, 'ellipsis-start', ...range(currentPage - 1, currentPage + 1), 'ellipsis-end', totalPages];
};
