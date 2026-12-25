---
title: "MEBN Learning 0.3.0: aprenda um modelo das suas tabelas, em uma janela"
summary: "Escolha uma pasta de tabelas. O MEBN Learning acha os problemas nelas, aprende um modelo de todas juntas, testa o modelo em linhas que ele não viu e responde perguntas sobre as suas linhas. E avisa quando não confiar no resultado."
date: 2026-12-25T19:41:00Z
image: /news/2026-12-mebn-learning-0-3-0/quality-pt-light.png
imageAlt: "A página Qualidade do MEBN Learning: ele prevê quatro de cinco colunas melhor do que as frequências gerais delas, e avisa para não confiar no modelo para late"
draft: false
release: mebn-learning-v0.3.0
---

<!-- Tradução em português do post 2026-12-mebn-learning-0-3-0 (UnBBayes/unbbayes#2852). Esta versão é mantida à mão:
     ao mudar o inglês, mude aqui. -->

**Com o MEBN Learning 0.3.0 você pode começar pelos seus dados.** Quase sempre os dados estão em várias tabelas que apontam umas para as
outras: voos, os aviões que os fizeram, o clima naquela hora. A nova janela aprende um modelo de todas elas juntas, uma MTheory, e diz
se ele prevê bem. Você não precisa de um modelo para começar, nem precisa conhecer MEBN.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-3-0/quality-pt-light.png" width="2400" height="1520" alt="A página Qualidade do MEBN Learning: ele prevê quatro de cinco colunas melhor do que as frequências gerais delas, e avisa para não confiar no modelo para late" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-3-0/quality-pt-dark.png" width="2400" height="1520" alt="A mesma página no tema escuro" />
    <figcaption>O exemplo usa voos que saíram de Nova York. O modelo aprendeu com oito meses e foi testado nos quatro seguintes.</figcaption>
</figure>

## Seis passos, das tabelas até uma resposta

1. **Dados:** qual coluna identifica uma linha, quais colunas apontam para outra tabela e quais linhas não encaixam. Você decide o que fazer com elas.
2. **Colunas:** o que aprender. Você deixa de fora o que não saberia a tempo.
3. **Aprender:** o programa aprende com uma parte das suas linhas e guarda o resto para o teste.
4. **Qualidade:** se o modelo prevê bem as linhas que não viu, coluna por coluna.
5. **Revisar:** o que o modelo achou e o que sustenta isso. Você pode remover um arco e aprender de novo.
6. **Perguntar:** uma pergunta sobre uma das suas linhas, também como *e se*.

O mesmo funciona na linha de comando, com `check-data`, `learn-data` e `ask`.

## Ele avisa quando a resposta é não

No exemplo, a pergunta é se um voo vai chegar atrasado. O modelo prevê melhor quatro das cinco colunas testadas, mas para `late` a página avisa:
*Não confie neste modelo para prever late.* Essa também é uma resposta útil, e sem um teste nos meses seguintes você não a teria.

## Teste o aprendiz em um modelo que você conhece

Você já tem uma MTheory? O UnBBayes sorteia dados dela, a esconde, aprende de volta e mostra o que o aprendiz achou, perdeu ou
acrescentou. Isso substitui o diálogo da 0.2.0.

## O que saber antes

- **É uma prévia.** As páginas da janela podem mudar.
- **Um arco não é uma causa.** Ele diz que uma coluna ajuda a prever outra.
- **Você precisa** do UnBBayes 4.50.0 ou mais novo, do plug-in MEBN 1.24.0 ou mais novo e do [uv](https://docs.astral.sh/uv/). A janela instala
  o programa que aprende.
- **Se você tem a 0.2.0,** apague antes a pasta dela em `plugins`. A janela se oferece para atualizar o programa.

A página da versão, em inglês, traz os limites conhecidos.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Para continuar</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/pt/mebn-learning-seus-dados-na-janela/">Aprender uma MTheory dos seus dados</a></dt>
    <dd>Os voos, passo a passo, do download até uma resposta.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/pt/mebn-learning-seus-dados/">O mesmo sem janela</a></dt>
    <dd>Com três comandos, e o que diz cada arquivo de uma execução.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/pt/mebn-learning-na-janela/">Testar o aprendiz em um modelo que você conhece</a></dt>
    <dd>O que o aprendiz recupera, e o que mais dados trazem.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.3.0">Página da versão</a></dt>
    <dd>Os downloads, como instalar ou atualizar, todas as mudanças e os limites conhecidos, em inglês.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Relate um problema ou uma ideia.</dd>
  </dl>
</aside>
