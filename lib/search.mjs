// Keep paths intact for pasted links and make a space-separated slug searchable too.
/**
 * @template {{ title: string, href: string, category: string, keywords?: string }} T
 * @param {T[]} links
 * @param {string} query
 */
export function filterDestinations(links, query) {
  const terms = query.trim().toLowerCase().split(/\s+/);
  return links.filter(({title, category, keywords, href}) => {
    const text = [title, category, keywords, href].join(" ").toLowerCase();
    const spaced = text.replaceAll("-", " ");
    return terms.every(term => text.includes(term) || spaced.includes(term.replaceAll("-", " ")));
  });
}
