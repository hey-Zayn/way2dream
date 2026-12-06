export type PaginationResult<T> = { items: T[]; page: number; totalPages: number };

export function paginate<T>(items: T[], page: number, size: number): PaginationResult<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  return { items: items.slice((currentPage - 1) * size, currentPage * size), page: currentPage, totalPages };
}

export function getPageRange(page: number, total: number, siblings = 1): (number | "ellipsis")[] {
  if (total <= 1) return [1];
  const pages = new Set<number>([1, total]);
  for (let value = page - siblings; value <= page + siblings; value += 1) {
    if (value > 1 && value < total) pages.add(value);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  return sorted.flatMap((value, index) => {
    const previous = sorted[index - 1];
    return index > 0 && value - previous > 1 ? ["ellipsis", value] : [value];
  });
}
