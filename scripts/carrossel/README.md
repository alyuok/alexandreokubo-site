# Carrosséis do Instagram (@alexandreokubodermato)

Estilo tweet, 1080x1350, nas cores e fontes do site. Aprovado por ele em 02/12/2026.

```sh
npm ci                                   # uma vez (fontes do site)
node scripts/carrossel/gerar.cjs         # todos
node scripts/carrossel/gerar.cjs melasma-volta   # um só
```
Saída em `previa/carrossel/<slug>/` (ignorada pelo git): slides PNG e `legenda.txt`.

Para um carrossel novo, acrescente em `dados.json`: `slug`, `slides` (texto de cada slide; o primeiro é a capa) e `legenda`.
O slide final de CTA é acrescentado sozinho.

Regras:
- Texto e números só dos artigos já aprovados do site, sem afirmação nova sobre a prática dele.
- CRM-SP e RQE em todos os slides (já no modelo). Sem promessa de resultado, preço, marca de remédio, antes e depois.
- Sem selo de verificado nem imitação da interface do X.
- Antes de mandar, revisão de linguagem por agente com `docs/glossario-cliches-ia.md`.
- A legenda termina com nome, CRM e RQE, e 3 a 5 hashtags.
