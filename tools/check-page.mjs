// Быстрая техническая проверка страницы на 4 ширинах. Универсальная версия.
// Usage: node tools/check-page.mjs <page.html> [selector1,selector2,...]
// Example: node tools/check-page.mjs index.html "#hero,#about,#pricing"
// Env: SITE (по умолчанию http://localhost:5173/), REDUCED=1 (prefers-reduced-motion: reduce)
//
// Для каждой ширины (1440x900, 1024x768, 768x1024, 375x812) печатает одну строку JSON:
//   scrollW/viewW   горизонтальный скролл (scrollW больше viewW = ошибка)
//   small16         текстовые блоки мельче 16px (только длиннее 20 знаков)
//   brokenImgs      картинки, которые не загрузились, и картинки без alt
//   sections        для каждого селектора: padding-top/bottom, margin-top, верх и низ на странице и зазор до следующего
//   ERR             ошибки в консоли и необработанные исключения
// Это инструмент для замеров, оценки красоты он не даёт: для этого нужны скриншоты (shot.mjs).
import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  try { return require("playwright"); } catch {}
  for (const root of [path.join(os.homedir(), "AppData", "Local", "npm-cache", "_npx"), path.join(os.homedir(), ".npm", "_npx")]) {
    if (!fs.existsSync(root)) continue;
    for (const d of fs.readdirSync(root)) {
      const p = path.join(root, d, "node_modules", "playwright");
      if (fs.existsSync(p)) return require(p);
    }
  }
  throw new Error("playwright not found: run `npm i -D playwright` and `npx playwright install chromium`");
}
const { chromium } = loadPlaywright();

const [page_, selList = ""] = process.argv.slice(2);
if (!page_) { console.error("usage: node tools/check-page.mjs <page.html> [selectors,comma,separated]"); process.exit(1); }
const selectors = selList.split(",").map(s => s.trim()).filter(Boolean);
const base = process.env.SITE || "http://localhost:5173/";

const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [1024, 768], [768, 1024], [375, 812]]) {
  const pg = await browser.newPage({ viewport: { width: w, height: h } });
  if (process.env.REDUCED === "1") await pg.emulateMedia({ reducedMotion: "reduce" });
  const errs = [];
  pg.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
  pg.on("pageerror", e => errs.push(String(e)));
  await pg.goto(base + page_, { waitUntil: "load" });
  await pg.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); }
    scrollTo(0, 0);
  });
  await pg.waitForTimeout(800);
  const r = await pg.evaluate(sels => {
    const R = e => e.getBoundingClientRect(), Y = e => R(e).top + scrollY, B = e => R(e).bottom + scrollY;
    const out = { scrollW: document.documentElement.scrollWidth, viewW: innerWidth };
    out.small16 = [...document.querySelectorAll("p,li,figcaption,small,td,dd")]
      .filter(e => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 16 && e.textContent.trim().length > 20)
      .map(e => (e.className || e.tagName) + ":" + getComputedStyle(e).fontSize).slice(0, 12);
    out.brokenImgs = [...document.images].filter(i => (i.complete && i.naturalWidth === 0) || !i.hasAttribute("alt")).map(i => i.getAttribute("src") || i.currentSrc).slice(0, 12);
    out.sections = sels.map((s, i) => {
      const e = document.querySelector(s); if (!e) return { sel: s, missing: true };
      const cs = getComputedStyle(e), next = sels[i + 1] && document.querySelector(sels[i + 1]);
      return { sel: s, pt: cs.paddingTop, pb: cs.paddingBottom, mt: cs.marginTop, top: Math.round(Y(e)), bottom: Math.round(B(e)), gapToNext: next ? Math.round(Y(next) - B(e)) : null };
    });
    return out;
  }, selectors);
  console.log(w, JSON.stringify(r), "ERR:", errs.join("|") || "none");
  await pg.close();
}
await browser.close();
