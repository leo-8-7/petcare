# E6 ficheiros apresentação e envio ao GitHub

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

## Mapa dos ficheiros

| Local | Conteúdo e finalidade |
| --- | --- |
| `README.md` | Implementação e contexto da etapa |
| `README-validacao.md` | Ferramentas, resultados e reprodução |
| `README-entrega.md` | Organização e upload |
| `relatorio-auditoria.md` | Problemas, prioridades, limites e plano de correção |
| `inicial/` | Três pares Lighthouse HTML/JSON, três JSON axe e resumo |
| `final/` | O mesmo conjunto, após as correções |
| `capturas/` | 12 PNG: seis páginas a 360 e 1280 px |
| `verificacao-funcional.json` | Resultado dos 30 ensaios e interações |
| `auditar.mjs` | Script para executar Lighthouse e axe |
| `servir.mjs` | Servidor de pré-visualização local |

## O que pertence à auditoria e o que pertence ao site

Para entregar apenas os comprovativos da auditoria da E6, utilize esta pasta completa. Para entregar a implementação Bootstrap e as correções, também é necessário guardar os seis HTML, as folhas CSS próprias, os ficheiros da framework e o README do projeto. Os relatórios, sozinhos, não publicam os componentes ou as correções.

O guia Word atualizado fica em `docs/Guia_de_alteracoes_PetCare_E5_E6.docx`, fora desta pasta. O artigo v1 fica em `artigo.html`. Estes locais permitem separar a documentação, a página do site e os resultados das ferramentas.

## Envio dos ficheiros desta etapa

O destino é `e6-validador/` na raiz do repositório. A pasta deve ficar ao lado de `index.html`, e não dentro de outra pasta exterior chamada `petcare-main`.

1. Abra a pasta `e6-validador` no repositório para confirmar o destino.
2. Se vai atualizar apenas a documentação e os comprovativos já estão no GitHub, carregue os três ficheiros `README.md`, `README-validacao.md` e `README-entrega.md` nesse local.
3. Se os comprovativos ainda não foram enviados, carregue a pasta `e6-validador` completa a partir da raiz do repositório, conservando os nomes e as subpastas.
4. Reveja a lista antes de confirmar. Os caminhos devem começar por `e6-validador/`.
5. Registe uma mensagem de commit que identifique a etapa e a documentação adicionada. Se trabalhar numa branch de revisão, conclua também o respetivo pull request.
6. Depois do envio, abra o README principal e teste as ligações para os outros dois documentos e para os comprovativos.



Carregar imagens ou relatórios documenta uma versão; não substitui os ficheiros de código do site. Para demonstrar resultados de uma versão publicada, o código dessa versão deve corresponder ao que foi verificado. As instruções de envio não significam que um upload tenha sido executado nesta tarefa.

## Versão e tag

No registo da consulta de 15 de novembro, a tag E6 apontava para o commit `785bf73bdb7f620fe1a4c28cf7ec44067684d490`. A tag foi preservada. Uma revisão local posterior precisa de um commit próprio quando for enviada; a tag anterior não passa automaticamente a conter os novos relatórios. Identifique o commit entregue e, se for pretendido, uma nova tag da revisão. Esta documentação não afirma que houve um novo envio ou uma alteração da tag.

## Roteiro de apresentação

Mostre primeiro o README principal e os componentes em Serviços e Produtos. Depois abra a comparação inicial/final, identifique os três problemas corrigidos e mostre um relatório de cada ferramenta. Termine com os testes de teclado, as capturas e a lista de observações manuais. Explique que o formulário tem validação de interface mas não tem um serviço de envio integrado.

## Conferência da entrega

Confirme os relatórios das duas fases, os três README, as 12 capturas e os scripts. Ao abrir um HTML do Lighthouse no GitHub, pode ser mostrado o código; descarregue-o e abra-o no navegador para mostrar o painel visual.
