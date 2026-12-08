import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { join } from 'node:path';
import { Readable } from 'node:stream';

// Serves film files that are not built into the site (they are kept out of
// Git). next.config.mjs sends /videos/<name>.mp4 here only when no file in
// public/ matches. Files are read from VIDEO_DIR on the server.
const NAME = /^[a-z0-9][a-z0-9-]{0,60}\.mp4$/;
const missing = () => new Response('Not found', { status: 404 });

export async function GET(req, { params }) {
  const { file } = await params;
  const dir = process.env.VIDEO_DIR;
  if (!dir || !NAME.test(file)) return missing();
  const path = join(dir, file);
  let size;
  try {
    const info = await stat(path);
    if (!info.isFile()) return missing();
    size = info.size;
  } catch {
    return missing();
  }

  const headers = {
    'Content-Type': 'video/mp4',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=86400',
  };
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!range) {
    return new Response(Readable.toWeb(createReadStream(path)), {
      headers: { ...headers, 'Content-Length': String(size) },
    });
  }
  let start = range[1] === '' ? size - Number(range[2]) : Number(range[1]);
  let end = range[1] !== '' && range[2] !== '' ? Number(range[2]) : size - 1;
  if (range[1] === '' && range[2] === '') return missing();
  start = Math.max(0, start);
  end = Math.min(end, size - 1);
  if (start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  }
  return new Response(Readable.toWeb(createReadStream(path, { start, end })), {
    status: 206,
    headers: {
      ...headers,
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
    },
  });
}
