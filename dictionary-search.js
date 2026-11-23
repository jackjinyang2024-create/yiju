// Chinese meaning search runs in the dictionary worker, using licensed ECDICT data.
export const isChineseQuery = value => /\p{Script=Han}/u.test(String(value ?? ''));
const text = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');

export function chineseMatches(rows, raw, limit = 24) {
  const query = text(raw);
  if (!isChineseQuery(query) || !query || String(raw).trim().length > 80 || limit < 1) return [];
  const matches = [], flat = typeof rows[0] === 'string';
  const compare = (a, b) => a.rank - b.rank || a.network - b.network || (Number(a.row[2]) || 9999999) - (Number(b.row[2]) || 9999999)
    || a.row[0].length - b.row[0].length || a.row[0].localeCompare(b.row[0], 'en');
  for (let i = 0; i < rows.length; i += flat ? 3 : 1) {
    const translation = (flat ? rows[i + 1] : rows[i][1]) || '';
    if (!translation.includes(query)) continue;
    const row = flat ? [rows[i], rows[i + 1], rows[i + 2]] : rows[i];
    const meanings = translation.match(/[\p{Script=Han}]+/gu) || [];
    const rank = meanings.some(meaning => meaning === query || meaning.replace(/的$/, '') === query) ? 0
      : meanings.some(meaning => meaning.startsWith(query)) ? 1 : 2;
    const candidate = { row, rank, network: Number(/^\s*\[网络\]/.test(translation)) }, word = row[0].trim().toLowerCase();
    const existing = matches.findIndex(item => item.row[0].trim().toLowerCase() === word);
    if (existing >= 0) {
      if (compare(candidate, matches[existing]) >= 0) continue;
      matches.splice(existing, 1);
    }
    if (matches.length >= limit && compare(candidate, matches.at(-1)) >= 0) continue;
    matches.push(candidate);
    matches.sort(compare);
    if (matches.length > limit) matches.pop();
  }
  return matches.map(({ row }) => {
    const translation = row[1].split('\n').find(line => text(line).includes(query)) || row[1];
    return { word: row[0], translation: translation.slice(0, 160) };
  });
}
