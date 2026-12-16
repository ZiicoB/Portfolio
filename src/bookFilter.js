const titles = ['Dom Casmurro', 'Frankenstein', 'The Art of Software Testing'];

/** @param {string} query */
export function filterTitles(query) {
  const term = query.trim().toLowerCase();
  return titles.filter(title => title.toLowerCase().includes(term));
}
