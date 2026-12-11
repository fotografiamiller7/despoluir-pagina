// Prova de que nada se perdeu: junta todo o texto (inclusive o recolhido e o de cada aba),
// os links e os ids da página ANTES e DEPOIS e lista o que sumiu e o que é novo.
// uso: node comparar-textos.cjs <url-antes> <url-depois> [largura=1280]
// Número solto (contador, métrica ao vivo) é ignorado. Elemento fixo fora da raiz da página
// (barra do celular, botão flutuante) entra, porque a comparação parte do <body>.
const { abrir } = require('./_navegador.cjs');
const colher = () => {
  const textos = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const p = n.parentElement;
    if (!p || p.closest('script,style,svg,noscript')) continue;
    const t = n.textContent.replace(/\s+/g, ' ').trim();
    if (t.length > 1) textos.push(t);
  }
  return textos;
};
async function tudo(browser, url, largura) {
  const ctx = await browser.newContext({ viewport: { width: largura, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(3500);
  const textos = new Set(await page.evaluate(colher));
  const abas = await page.getByRole('tab').all();
  for (const aba of abas) {
    try { await aba.click({ timeout: 2000 }); await page.waitForTimeout(400); } catch { continue; }
    (await page.evaluate(colher)).forEach((t) => textos.add(t));
  }
  const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')))].sort());
  const ids = await page.evaluate(() => [...document.querySelectorAll('[id]')].map((e) => e.id).filter((i) => !/^(radix|:r)/.test(i)).sort());
  await ctx.close();
  return { textos, links, ids };
}
(async () => {
  const [antes, depois, largura = '1280'] = process.argv.slice(2);
  const browser = await abrir();
  const a = await tudo(browser, antes, Number(largura));
  const d = await tudo(browser, depois, Number(largura));
  await browser.close();
  const soNumero = (t) => /\d/.test(t) && !/[a-zà-ú]{4,}/i.test(t);
  const fora = (x, y) => [...x].filter((v) => !(y.has ? y.has(v) : y.includes(v)));
  const lista = (v) => (v.length ? '\n - ' + v.map((t) => t.slice(0, 160)).join('\n - ') : ' nada');
  console.log('TEXTOS antes ' + a.textos.size + ' · depois ' + d.textos.size);
  console.log('TEXTO QUE SUMIU:' + lista(fora(a.textos, d.textos).filter((t) => !soNumero(t))));
  console.log('TEXTO NOVO:' + lista(fora(d.textos, a.textos).filter((t) => !soNumero(t))));
  console.log('LINKS QUE SUMIRAM:' + lista(fora(a.links, d.links)) + '\nLINKS NOVOS:' + lista(fora(d.links, a.links)));
  console.log('IDS QUE SUMIRAM:' + lista(fora(a.ids, d.ids)) + '\nIDS NOVOS:' + lista(fora(d.ids, a.ids)));
})().catch((e) => { console.error(String(e).slice(0, 500)); process.exit(1); });
