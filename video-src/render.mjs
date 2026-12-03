// node render.mjs <film> <work folder> [puppeteer-core path]. Draws each frame, then joins picture and sound.
import p from 'puppeteer-core'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { spawn, execFileSync } from 'child_process';
import { FILMS } from './films.js';
const [name, work, only] = process.argv.slice(2), F = FILMS[name], here = import.meta.dirname, FPS = 30;
const T = JSON.parse(fs.readFileSync(`${work}/${name}.json`)), total = T.at(-1).start + T.at(-1).dur, W = F.vertical ? 1080 : 1920, H = F.vertical ? 1920 : 1080;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(here, path.normalize(decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(here) || !fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { 'content-type': types[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));
const b = await p.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const g = await b.newPage(); await g.setViewport({ width: W, height: H }); let bad = 0;
g.on('pageerror', e => { console.log('ERR', e.message); bad = 1 }); g.on('console', m => m.type() === 'error' && console.log('LOG', m.text()));
await g.evaluateOnNewDocument(t => { window.__T = t; }, T);
await g.goto(`http://127.0.0.1:${srv.address().port}/film.html?f=${name}`); await g.waitForFunction('window.ready', { timeout: 30000 });
const frame = async t => { await g.evaluate(t => window.seek(t), t); return g.screenshot({ type: 'jpeg', quality: 93, optimizeForSpeed: true }); };
if (only) { fs.mkdirSync(`${work}/st`, { recursive: true }); for (let i = 0; i < T.length; i++) for (const k of [.12, .5, .93]) fs.writeFileSync(`${work}/st/${name}_${String(i).padStart(2, '0')}_${k}.jpg`, await frame(T[i].start + T[i].dur * k)); }
else {
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-vf', 'scale=in_range=full:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', `${work}/${name}_pic.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(total * FPS); for (let i = 0; i < n; i++) { const j = await frame(i / FPS); if (!ff.stdin.write(j)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  const m = execFileSync('sh', ['-c', `ffmpeg -hide_banner -i "${work}/${name}.wav" -af loudnorm=I=-14:TP=-2:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p'`]).toString(), j = JSON.parse(m);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${work}/${name}_pic.mp4`, '-i', `${work}/${name}.wav`, '-af', `loudnorm=I=-14:TP=-2:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=48000,aformat=channel_layouts=stereo`, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-metadata', 'artist=User:Sanskardubeydev (Sanskar Dubey)', '-metadata', 'copyright=© 2026 Sanskar Dubey', '-metadata', 'comment=EduWiki Pathways film', '-movflags', '+faststart', '-t', String(n / FPS), `${work}/${name}.mp4`]);
}
await b.close(); srv.close(); process.exit(bad);
