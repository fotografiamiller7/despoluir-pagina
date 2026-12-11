---
name: despoluir-pagina
description: Use quando uma página existente tiver texto demais — a mesma informação repetida em vários pontos, seções longas que ninguém lê, seções fora de ordem, letras sem hierarquia ou fonte genérica — e o pedido for deixá-la limpa, clean, enxuta, elegante ou «menos poluída». Sintomas — «poluição visual», «muito texto», «ninguém lê isso tudo», informação duplicada espalhada, títulos todos do mesmo tamanho, fonte sem personalidade.
metadata:
  version: "2.2.1"
  language: "pt-BR"
---

# Despoluir página

## Princípio

**Poluição é excesso de informação em texto.** O visitante não tem paciência de ler tudo, então lê nada. Limpar é fazer a página dizer cada coisa uma vez, em poucas palavras, na ordem em que a pessoa precisa.

**A estrutura das seções fica como está.** Cartão continua cartão, grade continua grade, cor continua cor. Esta skill mexe em cinco coisas e só nelas:

1. **Texto**: tira o que está repetido e resume o que está longo.
2. **Ordem**: põe as seções em sequência lógica e cronológica.
3. **Letra**: corrige a hierarquia tipográfica e troca fonte genérica por uma com caráter.
4. **Acabamento**: dá polimento no que já existe (respiro, alinhamento, peças iguais com o mesmo acabamento, legibilidade).
5. **Prova**: mostra o que saiu, o que entrou e que nada quebrou.

Redesenhar seção, trocar componente ou mudar a paleta é outro trabalho (`frontend-design`, `impeccable`, `modernizing-ui-ux`).

## Antes de começar: perguntar a intensidade

A primeira ação da skill é **uma pergunta ao usuário**, antes de ler ou mexer em qualquer coisa:

> Que tamanho de mudança você quer nesta página?
> **Sutil**: só tiro o que está repetido, acerto os tamanhos de letra e conserto o que estiver quebrado no visual.
> **Mediana**: também resumo as seções longas, reordeno as seções, troco a fonte dos títulos e igualo espaços e peças.
> **Radical**: resumo tudo, inclusive condições e avisos, junto seções do mesmo assunto, reviso toda a letra e dou o polimento completo em cada seção.

Use a ferramenta de pergunta com botões quando houver (`AskUserQuestion`); sem ela, pergunte em texto e espere. Se o pedido já disser a intensidade («só um ajuste leve», «corta fundo», «radical»), siga a que foi dita, sem perguntar.

A resposta define o que cada etapa do fluxo faz:

| Frente | Sutil | Mediana | Radical |
|--------|-------|---------|---------|
| Repetição | sai a que está à vista | sai a que está à vista | sai também a recolhida (pergunta que repete a página) |
| Texto que fica | não é reescrito | seção longa resumida; descrição de passo sai | tudo resumido, com o mesmo sentido |
| Condições, avisos e trecho travado pelo dono | ficam iguais | ficam iguais e vão para a lista do dono | resumidos com o mesmo sentido, um a um na tabela antes → depois; frase protegida por teste fica |
| Seções | mesma ordem | reordenadas | reordenadas e, se forem do mesmo assunto, fundidas |
| Letra | tamanhos e pesos; fonte que vaza de regra global sai | mais a troca da fonte dos títulos | mais a revisão dos tamanhos pequenos e dos rótulos |
| Palavras à vista | 10% a 15% a menos | 20% a 30% a menos | 30% a 45% a menos |
| Polimento | só conserto: buraco do corte, estouro, desalinhado evidente | mais respiro numa escala só e peças iguais com o mesmo acabamento | mais alinhamento fino, contraste, linha de leitura, um destaque por seção, foco e toque |
| Estrutura, componentes e paleta | iguais | iguais | iguais |

Diga na entrega qual intensidade foi aplicada. Se o corte ficou abaixo da faixa, diga o que impediu.

## Fluxo

As etapas 3 a 6 fazem só o que a coluna da intensidade escolhida permite. Em **Sutil**, a etapa 3 não reescreve frase nenhuma e a etapa 4 é pulada.

### 1. Ler tudo

Leia **todo** o texto da página, seção por seção, incluindo o que está recolhido (abas, «ver mais», perguntas). Rode `scripts/ler-pagina.js` na página aberta: ele devolve as seções com palavras à vista, títulos e ações, e o censo das letras. Com Playwright no projeto, `node scripts/capturar.cjs antes <url> <pasta>` faz isso nas três larguras e guarda as capturas.

Leia também os comentários do código junto dos textos. Trava do dono («não reescrever», «fica aberto», «palavra por palavra») vale mais que esta skill: o trecho fica como está e entra na lista do que só ele decide.

### 2. Montar o mapa de fatos

Uma linha por **informação**, não por frase:

| Fato | Onde aparece (à vista) | Fica em | Sai de |
|------|------------------------|---------|--------|

Fato que aparece em dois ou mais lugares à vista é repetição. Fato que aparece uma vez só é único e não pode sumir.

### 3. Enxugar o texto

- **Cada fato uma vez à vista**, no ponto em que a pessoa decide (perto do preço, do botão, do aviso que o rege). As outras ocorrências saem.
- **Fato único que mora num bloco repetido** muda de lugar antes de o bloco sair.
- **Seção longa vira curta** (Mediana e Radical): parágrafo de três frases vira uma; passo com título e descrição fica só com o título quando o título já diz; lista de benefícios que repete o resto da página sai inteira.
- **Detalhe vai para o que já abre** (o «como instalar», a pergunta, a página do guia), não para um bloco novo.
- **Pergunta recolhida pode repetir** o que a página diz em Sutil e Mediana: ela não está à vista. Em Radical, a que só repete sai.
- **Resumir não é mudar o fato.** Número, preço, nome de plano, limite e condição saem iguais. Aviso legal e condição de compra só são encurtados em Radical, e só se o sentido ficar idêntico; na dúvida, ficam e vão para a lista do dono.
- **Nada de texto novo** além do resumo do que já estava lá.

### 4. Ordenar as seções

Sequência de quem está decidindo, do primeiro contato ao fecho:

o que é → o que está incluso → quanto custa → condições da compra → como usar → extras → prova de que funciona → dúvidas → chamada final

- Assuntos iguais ficam vizinhos em Mediana e são fundidos numa seção só em Radical.
- Condição de compra fica colada no preço.
- Mova o componente inteiro. Âncoras, ids e links continuam funcionando.
- Posição que o dono fixou em comentário do código: mude se o pedido dele agora for reordenar, e avise na entrega qual posição antiga caiu.

### 5. Corrigir a letra

Leia `letra.md` (nesta pasta) antes desta etapa e olhe o censo de `ler-pagina.js` (tamanho · família · peso · onde).

- Um papel por família, três no máximo: títulos · texto · número, código e rótulo.
- Degraus de tamanho que se enxergam, e títulos do mesmo nível iguais na página toda.
- Só propriedades de letra, num arquivo próprio escopado na raiz da página.

### 6. Polir as seções

Leia `polimento.md` (nesta pasta) antes desta etapa. Polir é dar acabamento ao que já existe: a seção polida tem de ser reconhecida de imediato ao lado da captura do antes.

- `capturar.cjs` grava `<prefixo>-<largura>-acabamento.json` (de `scripts/ler-acabamento.js`): respiros, caixas, sobras, estouros, toques pequenos, contraste e linhas longas. É a lista de onde olhar; cada item se confere na captura em tamanho real.
- **Uma seção por vez:** `node scripts/capturar-secoes.cjs <prefixo> <url> <pasta> [largura]` grava uma imagem por seção. Rode antes e depois e compare par a par.
- **Só valores que a página já usa** (variáveis, escala de espaço, cores existentes), num arquivo próprio de polimento, escopado na raiz da página e separado do de letra.
- Na dúvida entre polimento e redesenho, é redesenho: não faça, ponha na lista do dono.

### 7. Conferir

- **Olhe em tamanho real.** Recorte a captura em faixas legíveis e leia cada uma, em 390, ~833 e 1280 px. Miniatura e número não dizem se ficou bom.
- Cada seção tem de estar igual ao antes, salvo texto, posição, letra e o acabamento que a entrega lista. Buraco deixado por texto removido conta como quebra.
- `node scripts/comparar-textos.cjs <url-antes> <url-depois> [largura]` lista todo texto, link e id que sumiu ou apareceu, inclusive o recolhido. Essa lista é o relatório: cada linha que sumiu tem de estar no mapa de fatos como repetição ou resumo; link e id, nenhum a menos.
- Tipos, testes e lint do projeto; console sem erro.

### 8. Entregar

Faça num ramo ou cópia local, sem publicar, e entregue:

1. a intensidade aplicada e a ordem das seções, em uma lista;
2. a tabela **antes → depois** de cada texto mexido, com o motivo (repetia o quê, ou foi resumido);
3. palavras à vista antes × depois;
4. a letra: que família saiu, qual entrou, os degraus;
5. o polimento: seção · o que mudou · de → para, com o recorte antes e depois de cada seção polida;
6. capturas antes e depois nas três larguras;
7. o que ficou para o dono decidir (trechos travados, avisos legais, posição fixada que caiu).

Texto de preço, oferta, promessa e condição alterado só vai ao ar com o «ok» do dono.

## Erros comuns

| Erro | Correção |
|------|----------|
| Começar sem saber a intensidade | Perguntar primeiro: sutil, mediana ou radical. |
| Trocar cartões por listas, tirar molduras, mudar cores «para limpar» | A estrutura fica. Polir é acabamento, não redesenho. |
| Manter todo o texto e mexer só na forma | O que polui é o texto. Se a contagem de palavras não caiu, o trabalho não começou. |
| Julgar por miniatura, folha de contato ou medidor | Ler a página em tamanho real antes de mostrar. |
| Cortar o bloco repetido e levar junto um fato que só estava ali | Mover o fato único antes de remover o bloco. |
| Encurtar aviso legal mudando o sentido | Mesmo sentido ou não mexe. |
| Trocar a fonte do texto corrido e dos números junto com a dos títulos | Um papel por família; mude primeiro os títulos. |
| Escrever regra de letra que também mexe em margem ou largura | Arquivo de letra só tem propriedade de letra; o polimento tem o dele. |
| Polir a página inteira de uma vez e conferir no fim | Uma seção por vez, comparada com o antes. |
| Tomar o leitor de acabamento por veredito | Ele aponta onde olhar; quem decide é a captura em tamanho real. |
