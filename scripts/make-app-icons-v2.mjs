#!/usr/bin/env node
/* Sinh bộ biểu tượng cài app bản v2 (15/12/2026) của «Le Domaine de Hương»: Hương chèo xuồng hái sen cắt rời có
   viền kem mảnh, nền xanh đầm sen, dòng «Le Domaine de Hương» màu kem nằm MỘT dòng bên dưới.

   Vì sao đổi: bản v1 là con dấu chữ D nền đất nung; app Android dựng trước đó còn mang chân dung Hương. Cả hai
   đều dễ lẫn với biểu tượng của jemappellehuong.com (chân dung trên nền đất nung). Bản này khác cả màu lẫn hình.
   favicon.ico vẫn là con dấu chữ D: ở 16 px chiếc xuồng không đọc được.

   Dựng bằng Chromium (Playwright), không sửa tay tệp ảnh.
     node scripts/make-app-icons-v2.mjs            ghi ra .icon-preview/ để xem trước
     node scripts/make-app-icons-v2.mjs --apply    ghi vào icons/ (tệp -v2; các bản cũ giữ nguyên)
     ... --phong <thư mục>                          nơi có bốn tệp lora-400i-*.woff2 và lora-600-*.woff2

   Phông Lora (SIL OFL 1.1) KHÔNG nằm trong kho này: chỉ dùng lúc dựng ảnh, lấy từ kho trang chính nằm cạnh
   (../je-mappelle-huong/assets/fonts). Thiếu phông thì script dừng chứ không lặng lẽ dùng phông khác.

   Hai dạng:
     any       192, 512 và apple-touch-icon 180. Kín khung, không có kênh trong suốt (iOS ghép nền đen nếu có).
     maskable  192, 512. Android cắt tròn hoặc bo góc tới 20 % mỗi bên, nên xuồng và dòng tên nằm gọn trong
               vòng an toàn bán kính 40 % quanh tâm; script tự kiểm điều này và dừng nếu chữ lọt ra ngoài. */
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url'; import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const GOC = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const u = p => pathToFileURL(path.join(GOC, p)).href;
const iP = process.argv.indexOf('--phong');
const PHONG = path.resolve(iP > 0 ? process.argv[iP + 1] : path.join(GOC, '..', 'je-mappelle-huong', 'assets', 'fonts'));
const TEP_PHONG = ['lora-400i-latin.woff2', 'lora-400i-vietnamese.woff2', 'lora-600-latin.woff2', 'lora-600-vietnamese.woff2'];
for (const t of TEP_PHONG) if (!fs.existsSync(path.join(PHONG, t))){ console.error('Thiếu phông ' + path.join(PHONG, t) + ' (dùng --phong <thư mục>)'); process.exit(1); }
const f = t => pathToFileURL(path.join(PHONG, t)).href;
const VN = 'U+0102-0103,U+0110-0111,U+01A0-01A1,U+01AF-01B0,U+0300-0323,U+1EA0-1EF9';
const HTML = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:LoraI;font-style:italic;font-weight:400;src:url('${f(TEP_PHONG[0])}') format('woff2')}
@font-face{font-family:LoraI;font-style:italic;font-weight:400;src:url('${f(TEP_PHONG[1])}') format('woff2');unicode-range:${VN}}
@font-face{font-family:LoraB;font-weight:600;src:url('${f(TEP_PHONG[2])}') format('woff2')}
@font-face{font-family:LoraB;font-weight:600;src:url('${f(TEP_PHONG[3])}') format('woff2');unicode-range:${VN}}
html,body{margin:0}
.i{width:512px;height:512px;position:relative;overflow:hidden;
  background:radial-gradient(circle at 50% 42%,rgba(214,240,226,.34) 0%,rgba(214,240,226,.1) 34%,transparent 56%),
             radial-gradient(120% 100% at 50% 30%,#4f9486 0%,#34776b 48%,#24574f 100%)}
.nguoi{position:absolute;left:50%;transform:translateX(-50%);aspect-ratio:851/820;background:url('${u('assets/img/huong-ai-thuyen-v3.webp')}') center top/100% no-repeat;
  filter:drop-shadow(2px 0 0 #fff6e8) drop-shadow(-2px 0 0 #fff6e8) drop-shadow(0 2px 0 #fff6e8) drop-shadow(0 -2px 0 #fff6e8) drop-shadow(0 0 .6px #fff6e8) drop-shadow(0 8px 10px rgba(8,30,26,.35))}
.ten{position:absolute;left:0;right:0;text-align:center;white-space:nowrap;font-family:LoraI,serif;font-style:italic;letter-spacing:.2px;
  color:#fffaf0;text-shadow:0 1px 0 rgba(10,40,36,.55),0 2px 3px rgba(10,30,28,.5)}
.ten b{font-family:LoraB,serif;font-style:normal;font-weight:600}
.any .nguoi{width:392px;top:36px}.any .ten{top:420px;font-size:44px}
.maskable .nguoi{width:292px;top:70px}.maskable .ten{top:356px;font-size:28px}
</style><body></body>`;
const RA = [['icon-192-v2.png', 192, 'any'], ['icon-512-v2.png', 512, 'any'], ['apple-touch-icon-v2.png', 180, 'any'],
            ['icon-maskable-192-v2.png', 192, 'maskable'], ['icon-maskable-512-v2.png', 512, 'maskable']];
const apDung = process.argv.includes('--apply'); const thuMuc = path.join(GOC, apDung ? 'icons' : '.icon-preview'); fs.mkdirSync(thuMuc, { recursive: true });
const tam = path.join(GOC, '.icon-preview'); fs.mkdirSync(tam, { recursive: true }); const tep = path.join(tam, 'mau-v2.html'); fs.writeFileSync(tep, HTML);
const b = await chromium.launch(); let loi = 0;
for (const [ten, canh, dang] of RA){
  const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: canh / 512 });
  await p.goto(pathToFileURL(tep).href);
  await p.evaluate(d => { document.body.innerHTML = `<div class="i ${d}"><div class="nguoi"></div><div class="ten"><b>Le Domaine</b> de Hương</div></div>`; }, dang);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const k = await p.evaluate(() => { const t = document.querySelector('.ten'), g = document.createRange(); g.selectNodeContents(t); const q = g.getBoundingClientRect(), n = document.querySelector('.nguoi').getBoundingClientRect();
    return { chu: [q.left, q.right, q.top, q.bottom], dong: q.height, nguoi: [n.left, n.right, n.top, n.bottom], phong: [...document.fonts].filter(f => f.status === 'loaded').length }; });
  const trongVong = (x, y) => Math.hypot(x - 256, y - 256) <= 205;
  const goc = r => [[r[0], r[2]], [r[1], r[2]], [r[0], r[3]], [r[1], r[3]]];
  const dat = k.dong < 70 && k.phong >= 2 && (dang === 'any' ? k.chu[0] >= 24 && k.chu[1] <= 488 : goc(k.chu).every(([x, y]) => trongVong(x, y)));
  if (!dat) loi++;
  await p.screenshot({ path: path.join(thuMuc, ten), omitBackground: false }); await p.close();
  console.log((dat ? 'ĐẠT  ' : 'HỎNG ') + ten.padEnd(28), canh + '×' + canh, dang.padEnd(8), 'chữ một dòng, x ' + Math.round(k.chu[0]) + '–' + Math.round(k.chu[1]) + ', y ' + Math.round(k.chu[2]) + '–' + Math.round(k.chu[3]) + ', phông đã nạp ' + k.phong);
}
await b.close(); fs.rmSync(tep); if (!apDung) console.log('xem trước ở ' + path.relative(GOC, thuMuc) + '/'); else fs.rmSync(tam, { recursive: true, force: true });
console.log(loi ? loi + ' tệp hỏng' : 'xong, ghi vào ' + path.relative(GOC, thuMuc) + '/'); process.exit(loi ? 1 : 0);
