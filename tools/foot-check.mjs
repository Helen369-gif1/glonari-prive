// Проверка футера: отступы, перекрытие пилюлей Gia, клик «Talk with Gia», консоль, скриншоты.
// Usage: node tools/foot-check.mjs <page.html> [REDUCED=1]
import { createRequire } from "node:module";
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch {
  const root = path.join(os.homedir(), "AppData", "Local", "npm-cache", "_npx");
  for (const d of fs.readdirSync(root)) { const p = path.join(root, d, "node_modules", "playwright"); if (fs.existsSync(p)) { pw = require(p); break; } } }
const page_ = process.argv[2] || "faq.html";
const reduced = process.env.REDUCED === "1";
const b = await pw.chromium.launch();
for (const [w, h] of [[1440, 900], [1080, 800], [700, 900], [375, 800]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: reduced ? "reduce" : "no-preference" });
  const p = await ctx.newPage(); const errs = [];
  p.on("console", m => { if (["error", "warning"].includes(m.type())) errs.push(m.text()); }); p.on("pageerror", e => errs.push(String(e)));
  await p.goto(`http://localhost:5173/${page_}`, { waitUntil: "load" });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const f = document.querySelector(".foot-cta"); if (f) f.scrollIntoView({ block: "center" }); });
  await p.waitForTimeout(2500);
  const m = await p.evaluate(() => {
    const r = s => document.querySelector(s)?.getBoundingClientRect();
    const sy = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--section-y")) || null;
    const foot = r(".foot"), cta = r(".foot-cta"), big = r(".foot-big"), cs = document.querySelector(".foot-cta") && getComputedStyle(document.querySelector(".foot-cta"));
    const eye = r(".fc-k"), acts = [...document.querySelectorAll(".fc-acts .btn")].map(e => e.getBoundingClientRect()), pill = r("#gia-launch"), h2 = [...document.querySelectorAll(".fc-h")].find(e => e.offsetParent)?.getBoundingClientRect();
    const hit = acts.some(a => !(a.right < pill.left || a.left > pill.right || a.bottom < pill.top || a.top > pill.bottom));
    return { sectionY: getComputedStyle(document.querySelector(".foot")).paddingTop, ctaVisible: !!cta && cta.height > 0,
      topGap: cta && cta.height ? eye.top - foot.top : null, bottomPad: cs && cs.paddingBottom, afterLine: cta && cta.height ? big.top - cta.bottom : null, marginBottom: cs && cs.marginBottom,
      h2: h2 && [Math.round(h2.left), Math.round(h2.right), Math.round(h2.bottom)], btnBottom: acts.length && Math.round(Math.max(...acts.map(a => a.bottom))), btnCols: new Set(acts.map(a => Math.round(a.left))).size, pillOverlapsButtons: hit,
      hscroll: document.documentElement.scrollWidth > innerWidth, tagRow: (() => { const a = r(".foot-line"), c = r(".foot-cons"); return [Math.round(a.top), Math.round(c.top), Math.round(c.right)]; })() };
  });
  console.log(w, JSON.stringify(m));
  fs.mkdirSync("review", { recursive: true });
  await p.screenshot({ path: `review/foot-${page_.replace(".html", "")}-${w}${reduced ? "-rm" : ""}.png` });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(600);
  await p.screenshot({ path: `review/foot-${page_.replace(".html", "")}-${w}-bottom${reduced ? "-rm" : ""}.png` });
  if (w === 1440) {
    const btn = p.locator(".fc-acts [data-gia-open]");
    if (await btn.count() && await btn.isVisible()) { await btn.click(); await p.waitForTimeout(500); console.log("gia panel open:", await p.evaluate(() => !document.querySelector("#gia-panel").hidden)); }
  }
  console.log("console:", errs.length ? errs : "clean");
  await ctx.close();
}
await b.close();
