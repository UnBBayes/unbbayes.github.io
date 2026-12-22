---
title: "UnBBayes 4.48.85: uma correção de segurança e gravação mais segura"
summary: "Uma correção para arquivos XMLBIF que podiam ler arquivos locais, gravação atômica e correções de inferência. Atualize se você usa a 4.38.64 ou anterior."
date: 2026-12-12
image: /news/2026-12-core-stable/02-edit.png
imageAlt: "A rede asia.net no editor do UnBBayes 4.48.85"
draft: false
---

<!-- Tradução em português do post 2026-12-core-stable (UnBBayes/unbbayes#1408). O post em inglês é gerado a
     partir de um modelo no repositório principal; esta versão é mantida à mão: ao mudar o inglês, mude aqui. -->

**O UnBBayes 4.48.85 foi lançado**, pouco depois da [4.38.64](https://unbbayes.org/news/2026-12-new-editor/),
a primeira versão no GitHub. Quase tudo são correções de erros encontrados ao testar a 4.38.64: 21 correções
(65 a 85), e a que mais importa é de segurança.

## Atualize: uma correção de segurança

A versão 4.38.64 do UnBBayes e todas as anteriores que leem arquivos XMLBIF (`.xml`) resolvem *entidades XML
externas* (XXE). Um arquivo malicioso podia fazer o programa ler um arquivo local ou acessar uma URL e guardar o
texto na rede, por exemplo no nome dela (#752). Isso afeta o aplicativo desktop, o servidor MCP e a importação
na web. Os leitores agora recusam qualquer declaração `DOCTYPE`: arquivos gravados pelo UnBBayes continuam
abrindo, e um arquivo que declara uma entidade externa é rejeitado com uma mensagem de erro.

Até atualizar, abra arquivos XMLBIF apenas de pessoas de confiança. Se você executa o servidor MCP ou um
serviço web com o UnBBayes, atualize-o primeiro, pois ele aceita arquivos de outras pessoas. A
[nota de segurança](https://unbbayes.org/unbbayes/pt/seguranca-xmlbif/) traz os detalhes e um limite conhecido.

## A gravação agora é atômica

Um arquivo `.net`, `.dne` ou `.xml` é agora gravado em um arquivo temporário ao lado do destino e depois
renomeado sobre ele. Se a gravação falhar no meio, o arquivo antigo continua lá, em vez de um arquivo pela
metade (#1035). Também foram corrigidas redes que não sobreviviam a gravar e abrir de novo: nomes de nós com
espaço, vírgula, aspas ou barra invertida, um tab no nome em XMLBIF e um `#` no texto de uma explicação. Um
arquivo `.net` truncado agora gera uma mensagem clara.

## Correções de inferência

Novos testes encontraram erros que foram corrigidos: a absorção de mensagens na árvore de junção quando as
tabelas listavam suas variáveis em ordens diferentes, tabelas temporárias compartilhadas entre propagações,
uma lentidão de até 228 vezes após uma tabela enorme, evidência suave aplicada duas vezes, uma probabilidade
conjunta errada de "não estado" e probabilidades de evidência iguais a 0 em diagramas de influência.

## Também novo

- A nova marca do UnBBayes na janela, no Dock e na caixa Sobre.
- O plug-in de aprendizado tem novos algoritmos de aprendizado de estrutura (escores, busca tabu, PC-stable,
  busca gulosa de equivalência, max-min hill climbing, força de arco por bootstrap) e um ajustador de
  parâmetros com a priori e EM.
- Os plug-ins LPE e Noisy-MAX mostram seus nomes e textos em inglês e português.

Todas as mudanças estão em [Novidades da 4.48.85](https://unbbayes.org/unbbayes/pt/novidades/4.48.85/)
([in English](https://unbbayes.org/unbbayes/project/whats-new/4.48.85/)). [Baixe o UnBBayes 4.48.85](https://github.com/UnBBayes/unbbayes/releases/tag/v4.48.85)
(requer Java 21) e relate problemas como [issues no GitHub](https://github.com/UnBBayes/unbbayes/issues).

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Para ir além</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/pt/seguranca-xmlbif/">Nota de segurança</a> · <a href="https://unbbayes.org/unbbayes/project/security-xmlbif-xxe/">English</a></dt>
    <dd>A correção do XMLBIF (#752): quem é afetado e o que fazer.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/">Tutoriais</a></dt>
    <dd>Uma tarefa em cada, do início ao fim; um teste repete os verificados a cada build.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/user-guide/">Guia do usuário</a></dt>
    <dd>Cada menu, painel e configuração, e os <a href="https://unbbayes.org/unbbayes/user-guide/#known-limits">limites conhecidos</a> com o que fazer em cada um.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/pt/novidades/4.48.85/">Novidades</a> · <a href="https://unbbayes.org/unbbayes/project/whats-new/4.48.85/">English</a></dt>
    <dd>Todas as mudanças desde a 4.38.64; cada versão tem a sua página.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/v4.48.85">Página da versão</a></dt>
    <dd>O download, os checksums SHA-256 e as notas completas da versão.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Relate um problema ou uma ideia.</dd>
  </dl>
</aside>
