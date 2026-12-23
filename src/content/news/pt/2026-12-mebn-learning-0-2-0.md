---
title: "MEBN Learning 0.2.0: aprenda uma MTheory com dados e abra no UnBBayes"
summary: "O aprendiz de pesquisa agora entrega ao UnBBayes o que aprende: um comando, ou um item de menu, amostra dados de uma MTheory, aprende uma teoria de volta, abre as duas lado a lado e escreve um relatório que as compara."
date: 2026-12-24   # TODO(release): a data de publicação (#1761)
image: /news/2026-12-mebn-learning-0-2-0/results-pt-light.png
imageAlt: "O UnBBayes com a MTheory VehicleIdentification original e a aprendida lado a lado no editor MEBN, e o relatório de comparação embaixo"
draft: true
release: mebn-learning-v0.2.0
---

**O MEBN Learning 0.2.0 fecha o ciclo com o UnBBayes.** A versão 0.1.0 aprendia teorias sobre coisas
relacionadas, como pessoas, pedidos e os produtos de cada pedido, a partir de tabelas relacionais. A versão
0.2.0 exporta o que aprende como uma MTheory, o modelo que o editor MEBN abre, e faz perguntas sobre ela ao
UnBBayes. Um comando roda o ciclo inteiro sobre uma MTheory sua, e um plug-in em prévia o coloca no menu
Ferramentas do UnBBayes. Os arquivos estão na
[página da versão](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.2.0).

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-2-0/results-pt-light.png" width="1400" height="854" alt="O UnBBayes com a MTheory VehicleIdentification original e a aprendida lado a lado no editor MEBN, e o relatório de comparação embaixo" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-2-0/results-pt-dark.png" width="1400" height="854" alt="As mesmas janelas no tema escuro" />
    <figcaption>Ferramentas > "Aprender MTheory a partir de dados... (prévia)" no exemplo VehicleIdentification: a MTheory
    original à esquerda, a aprendida com dados amostrados dela à direita, e o relatório de comparação embaixo.</figcaption>
</figure>

## O ciclo em um comando

`mebn-learning e2e` recebe uma MTheory, uma população (quantas entidades de cada tipo) e uma semente. Ele amostra
um mundo de tabelas da MTheory com o UnBBayes, aprende uma teoria com essas tabelas, a exporta como arquivo UBF e
a compara com a original. O relatório de comparação tem três partes: a estrutura (que arcos foram encontrados,
perdidos, acrescentados ou invertidos), os parâmetros (quanto cada tabela aprendida se afasta da distribuição da
original) e as respostas dos dois modelos às mesmas consultas no UnBBayes. As mesmas entradas e semente dão os
mesmos arquivos.

## Dentro do UnBBayes

O plug-in em prévia acrescenta Ferramentas > "Aprender MTheory a partir de dados... (prévia)". A janela recebe a MTheory
aberta no editor MEBN, um arquivo de população e uma semente, roda o ciclo mostrando a saída e abre a MTheory
original e a aprendida lado a lado, com o relatório embaixo, em português ou inglês. Ele roda o programa
`mebn-learning`, que você instala uma vez com uv ou pipx; se não o encontrar, a janela diz como instalar.
Adicione `unbbayes.learning.mebn-0.2.0-dist.zip`, da página da versão, pelo gerenciador de plug-ins do UnBBayes
4.50.0 ou posterior, com o plug-in MEBN 1.22.0 ou posterior.

## O que saber

- **Código de pesquisa, plug-in em prévia.** O aprendiz é código de pesquisa e o plug-in é uma prévia: a janela pode mudar.
- **Exportação exata:** aprenda com os agregadores `VALUE` e `ANY` (o padrão do ciclo) para que toda família seja
  exportada de forma exata. `MODE` é aprendido, mas não exportado. Veja os
  [limites conhecidos](https://github.com/UnBBayes/unbbayes/blob/mebn-learning-v0.2.0/python/mebn-learning/docs/export-mtheory.md#limits-read-these-first) (em inglês).
- **Consultas grandes:** o tempo de consulta cresce rápido com o número de instâncias relacionadas; para uma
  consulta grande demais para inferência exata, use o Grounded Gibbs Sampling do UnBBayes.
- **Windows:** o plug-in roda só `mebn-learning.exe`, escolhido pelo caminho normal.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Para onde ir agora</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/pt/mebn-learning-sem-janela/">Tutorial</a> · <a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-headless/">English</a></dt>
    <dd>Aprenda uma MTheory com dados, do começo ao fim, sem janela.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/blob/mebn-learning-v0.2.0/python/mebn-learning/docs/e2e.md">O ciclo sem janela</a> (em inglês)</dt>
    <dd>O que `mebn-learning e2e` faz, suas opções, arquivos e códigos de saída.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/blob/mebn-learning-v0.2.0/python/mebn-learning/docs/comparison-report.md">O relatório de comparação</a> (em inglês)</dt>
    <dd>Como ler as partes de estrutura, parâmetros e consultas.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.2.0">Página da versão</a></dt>
    <dd>O zip do plug-in, o jar da ponte, as notas da versão e os checksums SHA-256.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Relate um problema ou uma ideia.</dd>
  </dl>
</aside>
