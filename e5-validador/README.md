# E5 adaptação responsiva e trabalho realizado

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

## Objetivo

A E5 tratou do design responsivo do PetCare: adaptar o conteúdo a ecrãs pequenos e grandes e guardar comprovação visual a 360 e 1280 px. Esta pasta contém **12 capturas completas**, duas para cada uma das seis páginas. São imagens do site, não resultados de validação HTML ou pontuações Lighthouse.

## Alterações feitas nessa etapa

O trabalho começou pela folha `css/estilo.css`, aproveitando as páginas e a identidade visual existentes. A base passou a privilegiar o telemóvel: espaços interiores menores, título principal adaptado e galeria organizada numa coluna.

Foram definidos três pontos de rutura próprios, a **480, 768 e 1024 px**, através de media queries com `min-width`. A partir dessas larguras acrescentam-se ajustes à base: duas colunas na galeria, espaços interiores maiores e diferenças de apresentação para tabelas e imagens.

O menu conservou Flexbox e a possibilidade de mudar os itens de linha. A galeria passou a usar CSS Grid com colunas que podem encolher sem impor uma largura superior à disponível. As imagens passaram a usar altura automática; o enquadramento das imagens da galeria é tratado pelas suas regras específicas.

O controlo da largura inclui a quebra de texto comprido, tabelas ajustadas ao espaço, dimensões fluidas e `box-sizing`. Os elementos interativos receberam dimensões mínimas: links e checkbox com pelo menos 24 por 24 px CSS e vários controlos com altura mínima de 44 px.

## Relação entre os critérios e o código

| Critério E5 | O que foi tratado | Onde procurar no projeto |
| --- | --- | --- |
| Mobile-first e três pontos de rutura | Base pequena e ajustes progressivos | `css/estilo.css`, media queries |
| Flexbox e Grid | Navegação e galeria | `nav ul` e `.image-row` |
| Sem deslocação horizontal | Limites de largura, texto, imagens e tabela | `body`, `main.container`, `table`, `img` |
| Imagens responsivas | Limite de largura e proporção | `img` e `.image-row img` |
| Alvos de toque | Dimensões mínimas dos elementos | Links, inputs, botões, checkbox e summary |

## O que foi guardado

Os nomes seguem o formato `pagina-largura.png`: por exemplo, `index-360.png` e `index-1280.png`. As capturas permitem comparar o mesmo conteúdo em duas larguras e observar se o menu, as imagens e a tabela cabem na página.

## Evolução posterior

A E6 acrescentou Bootstrap e alterou componentes da interface. Por isso, o menu atual não deve ser apresentado como se fosse exatamente o menu desta captura E5. A [pasta E6](../e6-validador/README.md) documenta essa revisão. O guia [E5 em Word](../docs/Guia_de_alteracoes_PetCare_E5.docx) conserva a explicação anterior; o [guia E5 e E6](../docs/Guia_de_alteracoes_PetCare_E5_E6.docx) inclui a evolução.
