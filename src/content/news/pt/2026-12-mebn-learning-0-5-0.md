---
title: "MEBN Learning 0.5.0: aprenda um modelo de tabelas ligadas e faça perguntas a ele"
summary: "Dê ao MEBN Learning tabelas que apontam umas para as outras, como cidades e suas casas. Ele aprende um modelo probabilístico delas, testa-o e responde a perguntas sobre as suas linhas. O que as versões 0.4.0 e 0.5.0 trazem, e as limitações conhecidas."
date: 2026-12-29T17:00:00Z
image: /news/2026-12-mebn-learning-0-5-0/towns-pt-light.png
imageAlt: "A página Revisar do MEBN Learning: o estilo de uma cidade depende do clima e da cor mais comum das suas casas, com uma tabela das probabilidades"
draft: false
release: mebn-learning-v0.5.0
---

<!-- Tradução em português do post 2026-12-mebn-learning-0-5-0. Esta versão é mantida à mão: ao mudar o inglês, mude aqui. -->

**O MEBN Learning aprende um modelo probabilístico de tabelas que apontam umas para as outras, como cidades e suas casas, ou voos,
os seus aviões e o clima.** Depois você pode perguntar sobre uma linha: que estilo esta cidade deve ter? Este voo deve atrasar? Ele
aprende em uma janela ou por comandos, e você não precisa conhecer MEBN.

MEBN (Multi-Entity Bayesian Networks, redes bayesianas de múltiplas entidades) descreve um modelo com uma regra para todas as coisas
de um tipo, então o mesmo modelo serve para dez voos ou dez mil. Um modelo assim se chama MTheory. Este post cobre duas versões, 0.4.0
e 0.5.0.

## Ele encontra uma regra que conhecemos?

Aqui estão duas pequenas tabelas inventadas, de cidades e das suas casas. A regra nelas é nossa: em clima frio, o estilo de uma cidade é
a cor que a maioria das suas casas tem. Em clima quente, é branco. Para não ficar fácil demais, o estilo de 8 cidades em cada 100 é sorteado.

O modelo encontra a regra. Ele aprendeu que o estilo de uma cidade depende do clima e da cor **mais comum** das suas casas. Em uma
cidade fria, o estilo é azul com mais de 99 % quando a maioria das casas é azul, vermelho com 94 % quando a maioria é vermelha, e branco
com 92 % quando a maioria é branca. Um modelo desses pode não responder sobre uma cidade com mais casas do que qualquer uma de que ele aprendeu.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-5-0/towns-pt-light.png" width="2400" height="1520" alt="A página Revisar do MEBN Learning: o estilo de uma cidade depende do clima e da cor mais comum das suas casas, com uma tabela das probabilidades" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-5-0/towns-pt-dark.png" width="2400" height="1520" alt="A mesma página no tema escuro" />
    <figcaption>O que ele aprendeu: o sinal “+ comum” marca um arco que usa o valor mais comum de muitas linhas.</figcaption>
</figure>

## Com dados reais: este voo vai atrasar?

Estes são voos que saíram dos aeroportos de Nova York em 2013. O modelo dá ao voo 33401, previsto para as 18:20 de um dia de outubro sem
chuva registrada, 33,5 % de chance de chegar com 15 minutos de atraso ou mais, contra 24,8 % antes de saber algo sobre ele. Para um voo
previsto para as 18:00 de um dia chuvoso de agosto, a resposta é 65,8 %.

A janela também diz até onde confiar. No teste com os meses seguintes, ficou **incerto** se o modelo prevê o atraso melhor do que a
simples proporção de voos atrasados. E esses dois voos estavam entre as linhas de que ele aprendeu, então as respostas não são um teste.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-5-0/ask-pt-light.png" width="2400" height="1520" alt="A página Perguntar do MEBN Learning: o voo 33401 atrasa com probabilidade de 33,5 %, contra 24,8 % antes de se saber algo sobre ele, e um aviso diz que é incerto se o modelo prevê o atraso melhor que as frequências" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-5-0/ask-pt-dark.png" width="2400" height="1520" alt="A mesma página no tema escuro" />
    <figcaption>Perguntar: um voo, o que se sabe sobre ele, e até onde confiar na resposta.</figcaption>
</figure>

## O que dá para fazer agora que não dava com a 0.3.0

- **Aprender do que a maioria das linhas ligadas tem** (0.4.0). O estilo de uma cidade pode seguir a cor que a maioria das casas tem, e
  não só o fato de uma casa ser vermelha.
- **Aprender de uma coluna que liga duas tabelas** (0.4.0). Um voo encontra o seu clima pelo aeroporto, dia e hora, e agora a hora
  também pode ajudar a explicar o atraso.
- **Dar um número ao modelo salvo** (0.5.0), como 149 assentos, e ele acha o grupo em que o número cai. Na janela você pode digitar um,
  e ela avisa quando o número passa de tudo o que o modelo viu. Uma coluna com células vazias fica só com os grupos.
- **Levar as suas linhas para o editor MEBN** (0.5.0), salvas com o modelo, e perguntar sobre elas lá.
- **Escolher como tratar contagens pequenas** (0.5.0), em **Configurações do aprendizado…**.

## Confira o que você salvou ou compartilhou antes

- **Uma ligação deixada de fora agora quer dizer que ninguém a conhece** (0.5.0). Antes, os comandos `e2e` e `ask-both` podiam dar uma
  resposta errada, sem avisar, quando uma população deixava de fora uma ligação. Pergunte de novo se você guardou uma resposta dessas.
- **Os limites dos grupos de números em `report.json` e `report.md` agora são arredondados** (0.5.0). Um limite podia ser o número
  exato de uma linha sua. Se você deu um desses arquivos a alguém, compare com a sua tabela e aprenda de novo.

## Limitações conhecidas

- **É uma prévia**, e as páginas podem mudar.
- **Um arco não é uma causa.** Ele diz que uma coluna ajuda a prever outra. *Qualidade* diz em quais colunas não confiar.
- **As linhas salvas e as pastas de uma execução têm os seus dados.** O arquivo da base de conhecimento (`.plm`) tem as suas linhas. De uma
  execução, dê a outras pessoas o `report.md`, o `report.json` e a pasta `learned/`, e guarde o resto. Um número ainda pode aparecer
  neles, então olhe antes.
- **Um modelo salvo com números precisa do plug-in MEBN 1.26.0 ou mais novo.** Se você der o arquivo a outra pessoa, avise: o
  `report.md` não diz isso, ou cita a 1.25.0 (#4524).
- **Algo que realmente não tem ligação** não recebe uma resposta certa de um modelo aprendido, porque o modelo nunca viu um caso assim.
  Deixe de fora uma ligação se você não a conhece, não se ela não existe.
- **A 0.5.0 não foi testada à mão, no Windows nem com um leitor de tela.** Programas a testaram no macOS. Os botões de instalar e
  atualizar da janela não foram testados: o programa foi instalado pelo terminal.

Há outras: veja a [página da versão 0.5.0](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.5.0) e a [da 0.4.0](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.4.0).

## Experimente

Você precisa do UnBBayes 4.53.0 ou mais novo (mas não 5.0), do plug-in MEBN 1.26.0 ou mais novo e do [uv](https://docs.astral.sh/uv/)
0.13 ou mais novo. Descompacte o `unbbayes.learning.mebn-0.5.0-dist.zip` da [página da versão](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.5.0) na pasta
`plugins` do seu UnBBayes. O MEBN é um download separado: descompacte ali também o [unbbayes.prs.mebn-1.26.0-dist.zip](https://github.com/UnBBayes/unbbayes/releases/download/mebn-v1.26.0/unbbayes.prs.mebn-1.26.0-dist.zip). Apague as pastas
antigas `unbbayes.learning.mebn-…` e `unbbayes.prs.mebn-…`, e escolha Ferramentas > "Aprendizado MEBN...". A janela instala o programa. Se uma execução foi parada em uma versão anterior, termine-a lá antes de atualizar.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Para continuar</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/pt/mebn-learning-seus-dados-na-janela/">Aprender uma MTheory dos seus dados</a> · <a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-own-data-window/">English</a></dt>
    <dd>Os voos e as cidades, passo a passo, na janela.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/pt/mebn-learning-seus-dados/">O mesmo sem janela</a> · <a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-own-data/">English</a></dt>
    <dd>Com comandos, e o que diz cada arquivo de uma execução.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/pt/mebn-learning-na-janela/">Testar o aprendiz em um modelo que você conhece</a> · <a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-gui/">English</a></dt>
    <dd>O que o aprendiz recupera de um modelo que você já tem.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.5.0">Página da versão</a></dt>
    <dd>Os downloads, como instalar ou atualizar, todas as mudanças e as limitações, em inglês e português.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Conte um problema ou uma ideia.</dd>
  </dl>
</aside>
