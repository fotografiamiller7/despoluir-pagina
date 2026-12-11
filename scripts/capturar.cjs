// Captura a página inteira em 390, 833 e 1280 px e guarda, de cada largura, a leitura (seções, palavras, letras)
// e o acabamento (respiros, caixas, sobras, estouros, toques pequenos, contraste).
// uso: node capturar.cjs <prefixo> <url> <pasta-de-saida>      (ver _navegador.cjs para as variáveis)
const fs = require('fs');
const path = require('path');
const { abrir } = require('./_navegador.cjs');
const [prefixo, url, saida] = process.argv.slice(2);
const leitor = fs.readFileSync(path.join(__dirname, 'ler-pagina.js'), 'utf8');
const acabamento = fs.readFileSync(path.join(__dirname, 'ler-acabamento.js'), 'utf8');
(async () => {
  const browser = await abrir();
  for (const w of [390, 833, 1280]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    // Rola a página toda antes: conteúdo que só aparece na rolagem precisa estar na captura.
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); } scrollTo(0, 0); });
    await page.waitForTimeout(800);
    const leitura = await page.evaluate(leitor);
    fs.writeFileSync(path.join(saida, `${prefixo}-${w}.json`), leitura);
    const l = JSON.parse(leitura);
    console.log(`LEITURA ${w}px · ${l.palavrasAVista} palavras à vista · ${l.altura} px · ${l.tamanhos.length} tamanhos de letra · famílias: ${l.familias.join(', ')}`);
    const bruto = await page.evaluate(acabamento);
    fs.writeFileSync(path.join(saida, `${prefixo}-${w}-acabamento.json`), bruto);
    const a = JSON.parse(bruto);
    console.log(`ACABAMENTO ${w}px · respiros: ${a.respiros.join(', ')} · raios: ${a.raios.join(', ')} · caixas desiguais: ${a.caixasDesiguais.length} · sobras: ${a.sobras.length} · estouros: ${a.estouros.length} · toques pequenos: ${a.toquesPequenos.length} · contraste baixo: ${a.contrastesBaixos.length} · linhas longas: ${a.linhasLongas.length}`);
    await page.screenshot({ path: path.join(saida, `${prefixo}-${w}.png`), fullPage: true });
    await ctx.close();
  }
  await browser.close();
})().catch((e) => { console.error(String(e).slice(0, 600)); process.exit(1); });
