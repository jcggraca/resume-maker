interface Ordered {
  id: string;
  order: number;
}

const reindex = <T extends Ordered>(items: T[]): T[] =>
  items.map((item, index) => ({ ...item, order: index }));

export function updateOrdered<T extends Ordered>(
  items: T[],
  data: Partial<T>,
): T[] {
  const current = items.find((item) => item.id === data.id);
  if (!current) return items;

  const updated = items.map((item) => {
    if (item.id === current.id) return { ...item, ...data };
    if (data.order !== undefined && item.order === data.order)
      return { ...item, order: current.order };
    return item;
  });

  return reindex(updated.sort((a, b) => a.order - b.order));
}

export function removeOrdered<T extends Ordered>(items: T[], id: string): T[] {
  return reindex(items.filter((item) => item.id !== id));
}
