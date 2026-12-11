// Captura cada seção da página em separado, para comparar antes × depois do polimento em tamanho real.
// uso: node capturar-secoes.cjs <prefixo> <url> <pasta-de-saida> [largura=1280]
// grava <prefixo>-<largura>-<n>-<id-ou-classe>.png, uma por <section> de primeiro nível dentro de <main>.
const path = require('path');
const { abrir } = require('./_navegador.cjs');
const [prefixo, url, saida, largura = '1280'] = process.argv.slice(2);
(async () => {
  const browser = await abrir();
  const ctx = await browser.newContext({ viewport: { width: Number(largura), height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); } scrollTo(0, 0); });
  // Elementos fixos (barra do celular, botão flutuante) cobrem a seção na captura: saem de cena.
  await page.addStyleTag({ content: '*{animation:none!important;transition:none!important}' });
  await page.evaluate(() => { for (const e of document.querySelectorAll('body *')) { const p = getComputedStyle(e).position; if ((p === 'fixed' || p === 'sticky') && !e.closest('main')) e.style.setProperty('visibility', 'hidden', 'important'); } });
  const nomes = await page.evaluate(() => [...document.querySelectorAll('main section')].filter((s) => !s.parentElement.closest('section') && s.getBoundingClientRect().height > 0).map((s, i) => { s.setAttribute('data-captura', String(i)); return s.id || (typeof s.className === 'string' && s.className.trim().split(/\s+/)[0]) || 'secao'; }));
  for (let i = 0; i < nomes.length; i++) {
    const arquivo = `${prefixo}-${largura}-${String(i + 1).padStart(2, '0')}-${nomes[i]}.png`;
    await page.locator(`[data-captura="${i}"]`).screenshot({ path: path.join(saida, arquivo) });
    console.log(arquivo);
  }
  await browser.close();
})().catch((e) => { console.error(String(e).slice(0, 600)); process.exit(1); });
