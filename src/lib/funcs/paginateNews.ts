export function paginateNews<T>(items: T[], page: number, perPage: number) {
  const start = (page - 1) * perPage;
  const end = start + perPage;
  const pagedItems = items.slice(start, end);

  return {
    items: pagedItems,
    totalPages: Math.ceil(items.length / perPage),
  };
}