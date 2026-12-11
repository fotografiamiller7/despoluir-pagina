# despoluir-pagina

Skill do [Claude Code](https://claude.com/claude-code) para limpar páginas que têm texto demais.

A ideia é simples: **poluição é excesso de informação em texto**. O visitante não tem paciência de ler tudo, então não lê nada. A skill faz a página dizer cada coisa uma vez, em poucas palavras, na ordem em que a pessoa precisa, sem redesenhar as seções.

## O que ela faz

1. **Texto**: tira o que está repetido e resume o que está longo.
2. **Ordem**: põe as seções em sequência lógica e cronológica.
3. **Letra**: corrige a hierarquia tipográfica e troca fonte genérica por uma com caráter.
4. **Acabamento**: dá polimento no que já existe (respiro, alinhamento, peças iguais, legibilidade).
5. **Prova**: mostra o que saiu, o que entrou e que nenhum link ou âncora se perdeu.

Cartão continua cartão, grade continua grade, cor continua cor. Redesenho é outro trabalho.

## A pergunta antes de começar

A skill pergunta o tamanho da mudança e ajusta cada etapa pela resposta.

| | Sutil | Mediana | Radical |
|---|---|---|---|
| Repetição | sai a que está à vista | sai a que está à vista | sai também a recolhida |
| Texto que fica | não é reescrito | seção longa resumida | tudo resumido, com o mesmo sentido |
| Seções | mesma ordem | reordenadas | reordenadas e fundidas por assunto |
| Letra | tamanhos e pesos | mais a fonte dos títulos | mais os tamanhos pequenos e rótulos |
| Polimento | só conserto | mais respiro e peças iguais | completo |
| Palavras à vista | 10% a 15% a menos | 20% a 30% a menos | 30% a 45% a menos |

## Instalação

Clone o repositório na pasta de skills do Claude Code.

macOS e Linux:

```bash
git clone https://github.com/fotografiamiller7/despoluir-pagina.git ~/.claude/skills/despoluir-pagina
```

Windows (PowerShell):

```powershell
git clone https://github.com/fotografiamiller7/despoluir-pagina.git "$env:USERPROFILE\.claude\skills\despoluir-pagina"
```

Para usar só em um projeto, clone em `.claude/skills/despoluir-pagina` dentro dele.

## Uso

Abra o Claude Code no projeto da página e peça:

```
/despoluir-pagina a página de preços, que está em http://localhost:5173/precos
```

Ou descreva o problema («essa página está poluída, tem texto demais») e a skill é chamada sozinha. O trabalho é feito num ramo ou cópia local; nada é publicado.

## Scripts

Ficam em `scripts/` e são opcionais: a skill funciona sem eles, com as ferramentas de navegador do Claude Code. Os arquivos `.cjs` pedem Node.js e o [Playwright](https://playwright.dev) instalado em algum projeto.

| Script | Para que serve |
|---|---|
| `ler-pagina.js` | Roda na página aberta: palavras à vista por seção e censo das letras |
| `ler-acabamento.js` | Roda na página aberta: respiros, caixas desiguais, estouros, toques pequenos, contraste, linhas longas |
| `capturar.cjs` | Captura a página inteira em 390, 833 e 1280 px e guarda as duas leituras |
| `capturar-secoes.cjs` | Uma imagem por seção, para comparar antes e depois |
| `comparar-textos.cjs` | Lista todo texto, link e id que sumiu ou apareceu entre duas URLs |

```bash
node scripts/capturar.cjs antes http://localhost:5173/precos ./saida
node scripts/comparar-textos.cjs https://site.com/precos http://localhost:5173/precos
```

Variáveis de ambiente, quando necessário:

- `PLAYWRIGHT_DIR`: pasta `node_modules/playwright` de um projeto (padrão: a do diretório atual).
- `CHROMIUM_EXE`: executável do Chromium, se a versão que o Playwright espera não estiver instalada.

## Arquivos

- `SKILL.md`: o método, etapa por etapa.
- `letra.md`: referência de hierarquia tipográfica e escolha de fonte.
- `polimento.md`: referência do polimento visual e o que não conta como polimento.

## Licença

[MIT](LICENSE)
