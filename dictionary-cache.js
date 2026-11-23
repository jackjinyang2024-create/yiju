export const DICTIONARY_CACHE = 'yiju-dictionary-v1';
let manifestPromise;
export function dictionaryManifest() {
  manifestPromise ||= fetch(new URL('./dictionary/manifest.json', import.meta.url)).then(response => {
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw new Error('词典目录无法加载，请联网后重试。');
    return response.json();
  }).catch(error => { manifestPromise = null; throw error; });
  return manifestPromise;
}

export async function dictionaryFile(meta, signal) {
  const url = new URL(meta.path, import.meta.url).href;
  let cache;
  try { cache = await caches.open(DICTIONARY_CACHE); } catch { /* Online lookup can still work without caching. */ }
  const existing = await cache?.match(url);
  if (existing?.headers.get('x-yiju-sha256') === meta.sha256) return existing;
  const response = await fetch(url, { signal, credentials: 'same-origin' });
  if (!response.ok || response.redirected || response.headers.get('content-type')?.includes('text/html')) throw new Error('词典资源暂时无法下载。请联网并确认已登录私人网页。');
  const bytes = await response.arrayBuffer();
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), b => b.toString(16).padStart(2, '0')).join('');
  if (digest !== meta.sha256) throw new Error('词典下载不完整，未缓存这个分包。请重试。');
  const verified = new Response(bytes, { headers: { 'Content-Type': 'application/gzip', 'x-yiju-sha256': digest } });
  if (cache) {
    try { await cache.put(url, verified.clone()); }
    catch (error) { if (signal) throw new Error('手机空间不足，无法保存离线词典。已下载的分包会保留，可稍后继续。'); }
  } else if (signal) throw new Error('当前浏览器不支持离线缓存，请在 Safari 普通浏览模式使用。');
  return verified;
}

export async function dictionaryProgress() {
  const manifest = await dictionaryManifest();
  const cache = await caches.open(DICTIONARY_CACHE);
  let bytes = 0, complete = 0;
  const ids = [];
  for (const meta of manifest.files) {
    const response = await cache.match(new URL(meta.path, import.meta.url));
    if (response?.headers.get('x-yiju-sha256') === meta.sha256) { complete++; bytes += meta.bytes; ids.push(meta.id); }
  }
  return { complete, bytes, ids, total: manifest.files.length, totalBytes: manifest.bytes, entries: manifest.entries };
}

export async function downloadDictionary(signal, onProgress) {
  const manifest = await dictionaryManifest();
  let progress = await dictionaryProgress();
  const complete = new Set(progress.ids);
  const remaining = manifest.files.filter(meta => !complete.has(meta.id));
  onProgress(progress);
  const run = async () => {
    while (remaining.length && !signal.aborted) {
      const meta = remaining.shift();
      await dictionaryFile(meta, signal);
      complete.add(meta.id);
      progress = { ...progress, complete: complete.size, bytes: progress.bytes + meta.bytes, ids: [...complete] };
      onProgress(progress);
    }
  };
  await Promise.all([run(), run()]);
  if (signal.aborted) throw new DOMException('下载已暂停', 'AbortError');
  return progress;
}
