# Letra: hierarquia e fonte

Referência da etapa 5 da skill `despoluir-pagina`. O censo de `scripts/ler-pagina.js` dá tamanho · família · peso · onde.

- **Um papel por família, três no máximo:** títulos · texto · número, código e rótulo.
- **Degraus que se enxergam:** título da página › título de seção › título de bloco › subtítulo › texto › apoio › rótulo. Cada degrau de título pelo menos 1,2× o de baixo. Títulos do mesmo nível com o mesmo tamanho em toda a página.
- **Fonte genérica sai dos títulos** (Mediana e Radical): Inter, Roboto, Arial, `system-ui`, Space Grotesk, ou monoespaçada em título grande. Entra uma fonte com caráter que combine com o tema. Primeira escolha: a fonte de título que a marca já usa em página aprovada pelo dono; só depois uma nova.
- **Só propriedades de letra:** `font-family`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `font-style`. Num arquivo próprio, escopado na raiz da página, para não vazar para outras telas.
- Tamanho vale por largura de tela: regra nova de tamanho não pode passar por cima do tamanho menor que a página já usa no celular. Limite a revisão dos tamanhos pequenos às telas largas e confira o celular.
- Serifada estreita pede tamanho maior que a monoespaçada que ela substitui, para ocupar a mesma largura.
- Fonte que vaza de regra global para dentro da página (um `h3` herdando outra família) entra na correção.
- O censo mostra a família declarada, não a que foi desenhada. Antes de contar com uma fonte, confira que ela chega à página (o `@font-face` ou o link dela é carregado nessa rota).
- Página que divide o tema com outra tela (um guia que usa o estilo da área logada, por exemplo): limite a letra à raiz desta página e avise na entrega que a tela irmã ficou com a letra antiga.
- Botão e ação seguem a família do texto, em peso forte. Rótulo em caixa-alta, número e código seguem a monoespaçada.

## Por intensidade

- **Sutil:** tamanhos e pesos; fonte que vaza de regra global sai.
- **Mediana:** mais a troca da fonte dos títulos.
- **Radical:** mais a revisão dos tamanhos pequenos e dos rótulos.
