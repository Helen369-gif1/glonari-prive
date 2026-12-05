// Скриншоты страницы через Playwright (headless Chromium). Универсальная версия.
// Usage: node tools/shot.mjs <page.html> <width> <selector[@start|@end|@0.5]|-> <out-name> [height]
// Example: node tools/shot.mjs index.html 1440 .hero home-hero-1440 900
//
// Нужно, чтобы сайт был запущен, по умолчанию на http://localhost:5173/
//   (python -m http.server 5173 --directory docs).
// Настройки через переменные окружения (все необязательные):
//   SITE      адрес сайта с / на конце (по умолчанию http://localhost:5173/)
//   HEADER_H  высота фиксированной шапки в px, чтобы блок не прятался под ней (по умолчанию 92)
//   WAIT      сколько мс ждать после прокрутки, пока отработают анимации (по умолчанию 5500)
//   REDUCED=1 включить режим prefers-reduced-motion: reduce (проверка статичной версии)
// Позиции после @: start = верх блока под шапкой, end = низ блока у низа экрана, 0.5 = эта доля блока по центру.
// Результат: review/<out-name>.png (viewport-скриншот, не full-page: full-page в headless часто выходит пустым).
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  try { return require("playwright"); } catch {}
  // запасной поиск в кэше npx (Windows, macOS, Linux)
  const roots = [
    path.join(os.homedir(), "AppData", "Local", "npm-cache", "_npx"),
    path.join(os.homedir(), ".npm", "_npx"),
  ];
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    for (const d of fs.readdirSync(root)) {
      const p = path.join(root, d, "node_modules", "playwright");
      if (fs.existsSync(p)) return require(p);
    }
  }
  throw new Error("playwright not found: run `npm i -D playwright` and `npx playwright install chromium`");
}
const { chromium } = loadPlaywright();

const [page_, width, sel = "-", name, height = "900"] = process.argv.slice(2);
if (!page_ || !width || !name) {
  console.error("usage: node tools/shot.mjs <page> <width> <selector[@pos]|-> <name> [height]");
  process.exit(1);
}
const base = process.env.SITE || "http://localhost:5173/";
const hdr = Number(process.env.HEADER_H || 92);
const wait = Number(process.env.WAIT || 5500);

fs.mkdirSync("review", { recursive: true });
const browser = await chromium.launch();
const pg = await browser.newPage({ viewport: { width: +width, height: +height } });
if (process.env.REDUCED === "1") await pg.emulateMedia({ reducedMotion: "reduce" });
await pg.goto(base + page_, { waitUntil: "load" });
// прокрутить страницу до конца и назад, чтобы подгрузились ленивые картинки и сработали reveal
await pg.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); }
  scrollTo(0, 0);
});
await pg.evaluate(() => document.fonts.ready);
if (sel !== "-") {
  const [css, pos = "start"] = sel.split("@");
  await pg.evaluate(([css, pos, hdr]) => {
    const e = document.querySelector(css);
    if (!e) throw new Error("no element for selector " + css);
    const r = e.getBoundingClientRect(), top = r.top + scrollY;
    const y = pos === "start" ? top - hdr - 24
            : pos === "end" ? top + r.height - innerHeight
            : top + r.height * parseFloat(pos) - innerHeight / 2;
    scrollTo(0, Math.max(0, y));
  }, [css, pos, hdr]);
}
await pg.waitForTimeout(wait);
const out = path.join("review", name + ".png");
await pg.screenshot({ path: out });
await browser.close();
console.log(out);
