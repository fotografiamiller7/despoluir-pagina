// ler-pagina.js — leitura da página para a skill despoluir-pagina. Só lê; não altera nada.
// Uso: rodar este arquivo inteiro na página aberta (console, page.evaluate do Playwright ou a
// ferramenta de JavaScript do navegador). Devolve um JSON com:
//   secoes: cada bloco de primeiro nível do <main>, com palavras à vista, títulos e ações
//   letras: censo de tamanho · família · peso, com exemplos de onde cada combinação aparece
(() => {
  const raiz = document.querySelector('main') || document.body;
  const palavras = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
  const visivel = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const nome = (e) => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '');

  const secoes = [...raiz.children].filter(visivel).map((s) => ({
    id: s.id || null,
    classe: nome(s),
    altura: Math.round(s.getBoundingClientRect().height),
    palavrasAVista: palavras(s.innerText),
    palavrasComORecolhido: palavras(s.textContent),
    titulos: [...s.querySelectorAll('h1, h2, h3')].filter(visivel).map((h) => h.innerText.replace(/\s+/g, ' ').trim().slice(0, 60)),
    acoes: [...s.querySelectorAll('a[href], button')].filter(visivel).map((a) => (a.innerText.replace(/\s+/g, ' ').trim().slice(0, 30) || a.getAttribute('aria-label') || '?')),
  }));

  const censo = new Map();
  for (const e of raiz.querySelectorAll('*')) {
    if (!visivel(e)) continue;
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const s = getComputedStyle(e);
    const chave = `${parseFloat(s.fontSize)}|${s.fontFamily.split(',')[0].replace(/"/g, '').trim()}|${s.fontWeight}`;
    if (!censo.has(chave)) censo.set(chave, new Set());
    censo.get(chave).add(`${nome(e.parentElement)} > ${nome(e)}`);
  }
  const letras = [...censo.entries()]
    .map(([chave, onde]) => { const [tamanho, familia, peso] = chave.split('|'); return { tamanho: Number(tamanho), familia, peso, onde: [...onde].slice(0, 6) }; })
    .sort((a, b) => b.tamanho - a.tamanho);

  return JSON.stringify({
    largura: innerWidth,
    altura: document.documentElement.scrollHeight,
    palavrasAVista: palavras(raiz.innerText),
    familias: [...new Set(letras.map((l) => l.familia))],
    tamanhos: [...new Set(letras.map((l) => l.tamanho))],
    secoes,
    letras,
  });
})();
