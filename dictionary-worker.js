import { dictionaryManifest, dictionaryFile } from './dictionary-cache.js';
import { isChineseQuery, chineseMatches } from './dictionary-search.js';
const shards = new Map(), loading = new Map();
let commonPromise, chinesePromise;
const normalize = value => String(value).trim().toLowerCase();
const bucket = value => /^[a-z]/.test(value) ? value[0] : '_';
const entry = row => row ? { word: row[0], phonetic: row[1] || '', translation: row[2] || '', definition: row[3] || '', exchange: row[4] || '' } : null;
const common = () => commonPromise ||= fetch(new URL('./dictionary/common.json', import.meta.url)).then(r => { if (!r.ok) throw new Error('常用词索引暂不可用。'); return r.json(); }).catch(e => { commonPromise = null; throw e; });
async function chineseSearch(raw, limit = 24) {
  if (!isChineseQuery(raw) || normalize(raw).length > 80) return [];
  chinesePromise ||= (async () => {
    if (!globalThis.DecompressionStream) throw new Error('系统版本较旧，无法打开离线词典。请更新系统后重试。');
    const manifest = await dictionaryManifest();
    const response = await dictionaryFile(manifest.files.find(meta => meta.id === 'zh'));
    return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
  })().catch(error => { chinesePromise = null; throw new Error('中文搜索索引暂不可用。请联网后重试，或在设置中补齐离线词典。'); });
  return chineseMatches(await chinesePromise, raw, limit);
}
async function shard(id) {
  if (shards.has(id)) { const data = shards.get(id); shards.delete(id); shards.set(id, data); return data; }
  if (loading.has(id)) return loading.get(id);
  const promise = (async () => {
    if (!globalThis.DecompressionStream) throw new Error('系统版本较旧，无法打开离线词典。请更新 iOS 后重试。');
    const manifest = await dictionaryManifest();
    const response = await dictionaryFile(manifest.files.find(meta => meta.id === id));
    const data = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
    const result = { entries: data.entries, byWord: new Map(data.entries.map(row => [normalize(row[0]), row])), aliases: new Map(data.aliases.map(([alias, word]) => [normalize(alias), normalize(word)])) };
    shards.set(id, result);
    while (shards.size > 3) shards.delete(shards.keys().next().value);
    return result;
  })().finally(() => loading.delete(id));
  loading.set(id, promise); return promise;
}
async function lookup(raw) {
  const query = normalize(raw);
  if (!query || query.length > 160) return null;
  const source = await shard(bucket(query));
  let row = source.byWord.get(query);
  if (row) {
    const lemma = (row[4] || '').split('/').find(item => item.startsWith('0:'))?.slice(2);
    if (lemma && lemma !== query) row = (await shard(bucket(lemma))).byWord.get(lemma) || row;
  } else {
    const base = source.aliases.get(query);
    if (base) row = (await shard(bucket(base))).byWord.get(base);
  }
  return entry(row);
}
async function suggestions(raw) {
  const query = normalize(raw);
  if (!query || query.length > 80) return [];
  if (isChineseQuery(query)) return chineseSearch(query, 6);
  const source = shards.get(bucket(query));
  const rows = source ? source.entries.filter(row => normalize(row[0]).startsWith(query)).map(row => [row[0], (row[2] || '').split('\n')[0], row[5]]) : (await common()).filter(row => normalize(row[0]).startsWith(query));
  return rows.sort((a, b) => Number(normalize(b[0]) === query) - Number(normalize(a[0]) === query) || Number(/[ -]/.test(a[0])) - Number(/[ -]/.test(b[0])) || a[2] - b[2] || a[0].length - b[0].length).slice(0, 6).map(row => ({ word: row[0], translation: row[1] }));
}
self.onmessage = async ({ data: { id, type, query } }) => {
  try {
    const result = type === 'search' ? await chineseSearch(query) : type === 'lookup' ? await lookup(query) : await suggestions(query);
    self.postMessage({ id, type, result });
    if (type === 'suggest' && query && !isChineseQuery(query) && !shards.has(bucket(normalize(query)))) {
      await shard(bucket(normalize(query)));
      self.postMessage({ id, type, result: await suggestions(query) });
    }
  } catch (error) { self.postMessage({ id, type, error: error.message || '词典暂时无法使用。' }); }
};
