// 웹 공개판: 한 파일 완성본을 나누어 web/ 에 쓴다. 글과 코드를 먼저 받고, 그림과 영상은 필요할 때 받는다
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const R = path.dirname(path.dirname(fileURLToPath(import.meta.url))), W = path.join(R, 'web'), A = path.join(W, 'assets'), HOST = 'literacy.mathmckay.kr';
fs.mkdirSync(A, { recursive: true }); for (const f of fs.readdirSync(A)) fs.unlinkSync(path.join(A, f));
const put = (b, ext) => { const n = crypto.createHash('sha256').update(b).digest('hex').slice(0, 12) + '.' + ext; fs.writeFileSync(path.join(A, n), b); return 'assets/' + n; };
let s = fs.readFileSync(path.join(R, '갸웃마을-수업.html'), 'utf8'); const EXT = { 'image/webp': 'webp', 'font/woff': 'woff' };
s = s.replace(/data:(image\/webp|font\/woff);base64,([A-Za-z0-9+/=]+)/g, (_, t, d) => put(Buffer.from(d, 'base64'), EXT[t]));
s = s.replace(/(<script type="text\/plain" id="film">)([^<]+)(<\/script>)/, (_, a, d, z) => a + put(Buffer.from(d, 'base64'), 'mp4') + z);
s = s.replace(/<script>([\s\S]*?)<\/script>/g, (_, js) => `<script defer src="${put(js, 'js')}"></script>`);
const D = '유치원부터 고등학교까지, 3D 마을을 걸어 다니며 배우는 한 학기 AI 리터러시 수업';
s = s.replace('<title>갸웃마을 수업</title>', `<title>갸웃마을 수업</title><meta name="visits" content="https://zkbniryzkiuaagaronrk.supabase.co/rest/v1/rpc/gyaut_visit sb_publishable_e_A9p4ecJtEPaaQR0q_YTw_wHxNsjhs"><meta name="description" content="${D}"><link rel="canonical" href="https://${HOST}/"><link rel="icon" href="icon.svg" type="image/svg+xml"><meta property="og:type" content="website"><meta property="og:title" content="갸웃마을"><meta property="og:description" content="${D}"><meta property="og:url" content="https://${HOST}/"><meta property="og:image" content="https://${HOST}/share.jpg"><meta name="twitter:card" content="summary_large_image">`);
s = s.replace('<div id="app"></div>', '<div id="app"><p style="padding:30vh 24px;text-align:center">갸웃마을을 여는 중입니다.</p></div>');
if (/data:(image\/webp|font|video)/.test(s)) throw Error('덜 나뉨');
fs.writeFileSync(path.join(W, 'index.html'), s); fs.writeFileSync(path.join(W, 'CNAME'), HOST + '\n'); fs.writeFileSync(path.join(W, '.nojekyll'), '');
fs.writeFileSync(path.join(W, 'icon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2a5d9c"/><g transform="rotate(-10 32 34)" stroke="#3a2b20" stroke-width="2.6"><path d="M32 16V9" stroke-linecap="round"/><circle cx="32" cy="8" r="3.4" fill="#ffd65c"/><rect x="12" y="16" width="40" height="36" rx="16" fill="#fff3d0"/><path d="M26 41q6 5 12 0" fill="none" stroke-linecap="round"/></g><circle cx="24" cy="35" r="3" fill="#3a2b20"/><circle cx="39" cy="32" r="3" fill="#3a2b20"/></svg>');
fs.writeFileSync(path.join(W, '404.html'), `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>없는 쪽 · 갸웃마을</title></head><body style="font:20px/1.7 'Malgun Gothic',sans-serif;padding:20vh 24px;text-align:center"><p>찾는 쪽이 없습니다.</p><p><a href="/">갸웃마을 첫 화면으로 가기</a></p></body></html>`);
fs.copyFileSync(path.join(R, 'course/media/share.jpg'), path.join(W, 'share.jpg'));
const Z = f => fs.statSync(path.join(W, f)).size, L = fs.readdirSync(A); console.log('웹판', L.length, '개, 처음 받는 것', ((Z('index.html') + L.filter(f => /js$/.test(f)).reduce((a, f) => a + Z('assets/' + f), 0)) / 1e6).toFixed(1) + 'MB, 모두', (L.reduce((a, f) => a + Z('assets/' + f), 0) / 1e6).toFixed(1) + 'MB');
