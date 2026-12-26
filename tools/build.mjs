// 한 파일로 묶기: node tools/build.mjs → 갸웃마을.html
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), rd = f => fs.readFileSync(path.join(R, 'src', f), 'utf8');
const cut = s => s.replace(/^if \(typeof module.*$/m, '');
const js = [...['cases', 'learn', 'secret', 'more', 'rules', 'world'].map(f => cut(rd(f + '.js'))), rd('app.js') + rd('village.js') + rd('play.js')], css = rd('style.css');
const PY = process.env.PY || path.join(os.homedir(), 'AppData/Local/Programs/Python/Python312/python.exe');
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'gyaut-')), txt = path.join(T, 't.txt');
fs.writeFileSync(txt, js.join('') + ' 0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.,?!()%~:·“”‘’『』');
const font = (f, n) => { const o = path.join(T, n + '.woff'); execFileSync(PY, ['-m', 'fontTools.subset', path.join(R, 'src/font', f), '--text-file=' + txt, '--flavor=woff', '--output-file=' + o]);
  return `@font-face{font-family:"${n}";src:url(data:font/woff;base64,${fs.readFileSync(o).toString('base64')}) format("woff");font-display:swap}`; };
const fonts = font('GowunDodum.ttf', 'Dodum') + font('GowunBatang.ttf', 'Batang');
const img = Object.fromEntries(fs.readdirSync(path.join(R, 'src/img')).filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), 'data:image/webp;base64,' + fs.readFileSync(path.join(R, 'src/img', f)).toString('base64')]));
new (await import('node:vm')).Script(js.join('\n')); // 문법이 틀리면 여기서 멈춘다
const html = `<!DOCTYPE html>\n<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>갸웃마을</title><style>${fonts}${css}</style></head><body><div id="app"></div><noscript>자바스크립트를 켜면 마을에 들어갈 수 있어요.</noscript><script>const IMG=${JSON.stringify(img)};\n${js.join('\n')}</script></body></html>`;
fs.writeFileSync(path.join(R, '갸웃마을.html'), html); fs.rmSync(T, { recursive: true });
console.log('묶음 완료', (html.length / 1048576).toFixed(1) + 'MB', '그림', Object.keys(img).length);
