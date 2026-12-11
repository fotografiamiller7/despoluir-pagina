// Leitura do acabamento da página aberta: respiros das seções, caixas (raio, borda, espaço interno), sobras,
// estouros, alvos de toque pequenos, contraste baixo, linhas longas e alinhamento dos títulos de seção.
// É uma lista de onde olhar, não um veredito: cada item se confere na captura em tamanho real.
// fundoIncerto = o fundo vem de imagem, degradê ou pseudo-elemento; o contraste calculado ali não vale, olhe a captura.
// uso: colar no console / javascript_tool, ou deixar o capturar.cjs rodar (grava <prefixo>-<largura>-acabamento.json).
(() => {
  const raiz = document.querySelector('main') || document.body;
  const px = (v) => Math.round(parseFloat(v) || 0);
  const visivel = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !e.closest('[hidden], details:not([open]) > :not(summary)'); };
  const nome = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '');
  const onde = (e) => { const s = e.closest('section, header, footer'); return (s && s !== e ? nome(s) + ' > ' : '') + nome(e); };
  const amostra = (e) => (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const distintos = (l) => [...new Set(l)].sort((a, b) => a - b);

  // Qualquer cor do CSS vira [r, g, b, a] pintando um ponto.
  const tela = document.createElement('canvas'); tela.width = tela.height = 1;
  const pincel = tela.getContext('2d', { willReadFrequently: true }); const memo = new Map();
  const cor = (c) => { if (!memo.has(c)) { pincel.clearRect(0, 0, 1, 1); pincel.fillStyle = c; pincel.fillRect(0, 0, 1, 1); const d = pincel.getImageData(0, 0, 1, 1).data; memo.set(c, [d[0], d[1], d[2], d[3] / 255]); } return memo.get(c); };
  const sobre = (cima, baixo) => cima.slice(0, 3).map((v, i) => v * cima[3] + baixo[i] * (1 - cima[3]));
  const luz = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const fundo = (e) => { const cadeia = []; for (let x = e; x; x = x.parentElement) cadeia.unshift(x); let f = [255, 255, 255], incerto = false; for (const x of cadeia) { const s = getComputedStyle(x); if (s.backgroundImage !== 'none') incerto = true; for (const p of ['::before', '::after']) { const q = getComputedStyle(x, p); if (q.content !== 'none' && (q.backgroundImage !== 'none' || cor(q.backgroundColor)[3] > 0)) incerto = true; } const c = cor(s.backgroundColor); if (c[3] > 0) f = sobre(c, f); } return { f, incerto }; };

  const secoes = [...raiz.querySelectorAll('section')].filter((s) => visivel(s) && !s.parentElement.closest('section')).map((s) => { const c = getComputedStyle(s); return { secao: nome(s), respiroCima: px(c.paddingTop) + px(c.marginTop), respiroBaixo: px(c.paddingBottom) + px(c.marginBottom), altura: px(s.getBoundingClientRect().height) }; });

  const caixas = new Map(); const sobras = [];
  for (const e of raiz.querySelectorAll('article, li, div, details, figure, aside')) {
    if (!visivel(e)) continue; const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    if (r.width < 120 || r.height < 60 || (px(s.borderTopWidth) === 0 && cor(s.backgroundColor)[3] === 0)) continue;
    const chave = nome(e); const c = caixas.get(chave) || { caixa: chave, quantas: 0, raio: new Set(), borda: new Set(), interno: new Set() };
    c.quantas++; c.raio.add(px(s.borderTopLeftRadius)); c.borda.add(px(s.borderTopWidth)); c.interno.add(`${px(s.paddingTop)} ${px(s.paddingRight)} ${px(s.paddingBottom)} ${px(s.paddingLeft)}`); caixas.set(chave, c);
    const filhos = [...e.children].filter(visivel); if (!filhos.length) continue;
    const sobra = px(r.bottom - px(s.paddingBottom) - Math.max(...filhos.map((f) => f.getBoundingClientRect().bottom)));
    if (sobra > 48) sobras.push({ onde: onde(e), sobraEmBaixo: sobra });
  }
  const listaCaixas = [...caixas.values()].map((c) => ({ caixa: c.caixa, quantas: c.quantas, raio: [...c.raio], borda: [...c.borda], interno: [...c.interno] }));

  const estouros = []; if (document.documentElement.scrollWidth > innerWidth + 1) estouros.push({ onde: 'página', passa: document.documentElement.scrollWidth - innerWidth });
  const toques = [], contrastes = new Map(), linhas = [];
  for (const e of raiz.querySelectorAll('*')) {
    if (!visivel(e)) continue; const s = getComputedStyle(e); const r = e.getBoundingClientRect();
    if (r.right > innerWidth + 1 && r.left < innerWidth && !e.closest('[style*="overflow"], .sr-only')) { let x = e.parentElement, cortado = false; for (; x && x !== document.body; x = x.parentElement) if (getComputedStyle(x).overflowX !== 'visible') { cortado = true; break; } if (!cortado && estouros.length < 12) estouros.push({ onde: onde(e), passa: px(r.right - innerWidth) }); }
    if (e.matches('a, button, summary, [role="tab"], input, select') && innerWidth <= 480 && (r.height < 44 || r.width < 44) && s.display !== 'inline' && toques.length < 20) toques.push({ onde: onde(e), texto: amostra(e), tamanho: `${px(r.width)}×${px(r.height)}` });
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const { f, incerto } = fundo(e); const t = cor(s.color); const la = luz(sobre(t, f)), lb = luz(f); const razao = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    const grande = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && Number(s.fontWeight) >= 700);
    if (razao < (grande ? 3 : 4.5)) { const k = `${s.color}|${Math.round(razao * 10)}|${nome(e)}`; if (!contrastes.has(k)) contrastes.set(k, { onde: onde(e), texto: amostra(e), contraste: Number(razao.toFixed(2)), minimo: grande ? 3 : 4.5, fundoIncerto: incerto }); }
    const porLinha = r.width / (parseFloat(s.fontSize) * 0.5); if (e.matches('p, li, dd') && porLinha > 85 && e.innerText.trim().length > 85 && linhas.length < 12) linhas.push({ onde: onde(e), caracteresPorLinha: Math.round(porLinha) });
  }

  const h2 = [...raiz.querySelectorAll('h2')].filter(visivel).map((h) => ({ titulo: amostra(h), esquerda: px(h.getBoundingClientRect().left) }));
  return JSON.stringify({
    largura: innerWidth,
    respiros: distintos(secoes.flatMap((s) => [s.respiroCima, s.respiroBaixo])),
    raios: distintos(listaCaixas.flatMap((c) => c.raio)),
    esquerdaDosTitulos: distintos(h2.map((h) => h.esquerda)),
    secoes, caixas: listaCaixas.filter((c) => c.quantas > 1 || c.raio.length > 1 || c.interno.length > 1), caixasDesiguais: listaCaixas.filter((c) => c.raio.length > 1 || c.borda.length > 1 || c.interno.length > 1).map((c) => c.caixa),
    sobras: sobras.slice(0, 15), estouros, toquesPequenos: toques, contrastesBaixos: [...contrastes.values()].slice(0, 20), linhasLongas: linhas, titulosDeSecao: h2,
  });
})();
