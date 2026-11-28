/**
 * Downloads a video while reporting progress (0..1), then returns an object URL
 * for it. With the whole film in memory, scroll-scrubbing never waits on the
 * network mid-scroll. Repeat visits are served from the browser cache.
 *
 * `expectedBytes` is used when the server doesn't send a Content-Length.
 */
export async function loadVideoWithProgress(
  url: string,
  expectedBytes: number,
  onProgress: (fraction: number) => void,
  signal: AbortSignal
): Promise<string> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Video request failed: ${res.status}`);

  if (!res.body) {
    const blob = await res.blob();
    onProgress(1);
    return URL.createObjectURL(blob);
  }

  const total = Number(res.headers.get('content-length')) || expectedBytes;
  const reader = res.body.getReader();
  const chunks: BlobPart[] = [];
  let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.byteLength;
    onProgress(Math.min(0.99, loaded / total));
  }
  onProgress(1);
  return URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
}
