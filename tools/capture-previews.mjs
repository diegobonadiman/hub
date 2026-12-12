// Gera assets/previews/*.jpg com screenshots reais. Uso: npm i -D playwright && npx playwright install chromium && node tools/capture-previews.mjs
import { chromium } from "playwright";
const pages = {
  pararchmetric: "https://diegobonadiman.github.io/pararchmetricdata/",
  substack: "https://insanidadeartificial.substack.com",
  behance: "https://www.behance.net/diegoreverso"
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
for (const [key, url] of Object.entries(pages)) {
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `assets/previews/${key}.jpg`, type: "jpeg", quality: 80, clip: { x: 0, y: 0, width: 1440, height: 2800 }, fullPage: true });
    console.log("ok", key);
  } catch (e) { console.warn("falhou", key, e.message, "→ faça o print manualmente (1440 px de largura)"); }
}
await browser.close();
