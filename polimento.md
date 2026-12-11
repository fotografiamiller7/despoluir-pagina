# Polimento visual das seções

Referência da etapa 6 da skill `despoluir-pagina`. Polir é acabamento: a seção continua a mesma, só fica bem resolvida.

## O teste

Ponha o recorte do antes ao lado do depois, em tamanho real. Quem conhece a página tem de dizer «é a mesma seção, mais bem acabada». Se disser «mudou», passou do ponto: desfaça.

## O que é polimento, por frente

| Frente | O que acertar |
|--------|---------------|
| Buraco do corte | Texto saiu e ficou cartão com sobra, coluna vazia, grade manca ou bloco solto. Fechar o espaço, igualar as alturas, reequilibrar as colunas. |
| Quebrado | Estouro, rolagem lateral, aba ou número que não cabe, texto colado na borda, peça desalinhada à vista. |
| Respiro | Espaço entre seções numa escala curta (dois ou três valores). Espaço entre título, texto e ação igual nas seções do mesmo tipo. |
| Peças iguais | Mesmo tipo de peça com o mesmo espaço interno, raio, borda e sombra. Botões do mesmo nível iguais. Ícones do mesmo tamanho e traço. |
| Alinhamento | Títulos de seção na mesma margem. Em cartões vizinhos, preço e botão na mesma linha. Rótulo e valor na mesma base. |
| Leitura | Texto corrido entre 45 e 75 caracteres por linha. Contraste do texto de 4,5:1 para cima (3:1 em letra grande). |
| Destaque | Uma ação principal por seção. No máximo uma peça «acesa» por grade. O resto em segundo plano. |
| Uso | Foco de teclado visível em tudo que clica. No celular, alvo de toque de 44 px para cima. |

## O que não é polimento

Trocar componente (cartão por lista, aba por sanfona) · mudar a grade ou o número de colunas · mudar a paleta ou criar cor · tirar ou pôr moldura, fundo ou sombra numa seção inteira · trocar imagem, ícone ou ilustração · acrescentar animação, enfeite ou bloco novo · mudar o estilo do botão.

Qualquer um desses é redesenho. Se a página pede, vai para a lista do dono como sugestão, com o motivo.

## Por intensidade

- **Sutil:** as frentes «Buraco do corte» e «Quebrado». Nada mais.
- **Mediana:** mais «Respiro» e «Peças iguais».
- **Radical:** todas as frentes.

## Como fazer

1. Rode `capturar.cjs` e abra `<prefixo>-<largura>-acabamento.json` nas três larguras. Ele lista onde olhar: `respiros`, `caixasDesiguais`, `sobras`, `estouros`, `toquesPequenos`, `contrastesBaixos`, `linhasLongas`, `esquerdaDosTitulos`.
2. Confira cada item na captura em tamanho real antes de mexer. O leitor erra: título dentro de moldura tem margem própria de propósito, e item com `fundoIncerto` (fundo de imagem, degradê ou pseudo-elemento) tem contraste calculado errado.
3. Olhe também o que o leitor não vê: linhas de base, equilíbrio das colunas, peso visual, ícones.
4. Uma seção por vez: ajuste, capture com `node scripts/capturar-secoes.cjs <prefixo> <url> <pasta> [largura]` (uma imagem por seção), compare com o antes lado a lado, passe para a próxima. Dado ao vivo (cronômetro, contador) muda entre capturas: diferença ali não é do polimento.
5. Use só valores que a página já tem (variáveis, escala de espaço, cores). Valor novo só quando a escala existente não tem degrau que sirva, e registre na entrega.
6. O ajuste vale por largura de tela: confira 390, ~833 e 1280 depois de cada seção. O que conserta o desktop costuma quebrar o celular.
7. Regras num arquivo próprio de polimento, escopado na raiz da página. Não misture com o arquivo de letra.

## Cuidados

- `text-wrap: balance` serve a título e a nota curta. Em linha com número ou nome composto ele pode partir o termo («Node.js / 20»): confira cada lugar em que aplicou.
- Nome de produto que não pode partir em duas linhas leva espaço que não quebra no próprio texto.
- Alinhar colunas vizinhas pela mesma linha pode deixar a peça um pouco mais alta. Isso é esperado; buraco novo não é.
- Página bem acabada rende poucos ajustes. Não invente ajuste para encher a lista: diga que eram poucos.

## Na entrega

Uma linha por ajuste: seção · o que mudou · de → para · largura em que vale. E o recorte antes × depois de cada seção polida, em tamanho legível.
