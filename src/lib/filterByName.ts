/** Case-insensitive name filter over items already loaded; never fetches or invents data. */
export function filterByName<T extends { readonly name: string }>(items: readonly T[], query: string): T[] {
    const q = query.trim().toLowerCase();
    return q === '' ? [...items] : items.filter((i) => i.name.toLowerCase().includes(q));
}
