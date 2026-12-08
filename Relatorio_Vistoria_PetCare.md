# Vistoria do PetCare e distribuição das apresentações

Data de referência: 7 de dezembro de 2026.

## Âmbito e método

Foi inspecionada a pasta `petcare-main` aberta no ambiente de trabalho: seis páginas HTML, as duas folhas CSS próprias, a integração do Bootstrap, o README principal, os documentos de apoio e os resultados conservados nas etapas E1, E2, E3, E5, E6 e E8. O sitemap foi também examinado visualmente.

A pasta não contém `.git`. `git status` não identifica um repositório e a consulta do remoto indicado no README, `https://github.com/leo-8-7/petcare`, falhou por indisponibilidade de acesso. Por isso, esta vistoria não confirma autores por commit, branches, pull requests, tags atuais ou diferenças entre a cópia local e o remoto. O commit E6 mencionado nos documentos é uma referência histórica do próprio projeto, sem nova confirmação nesta análise.

A atribuição individual segue a secção «Contribuição Individual de Cada Elemento» do README, linhas 126–143. A presença de uma implementação ou de um relatório confirma o artefacto, mas não estabelece, isoladamente, quem o produziu. Não foram calculadas percentagens de esforço nem classificações individuais.

Foram feitos novos controlos estáticos da estrutura, dos caminhos locais e dos hashes SHA-256. Os resultados históricos do Nu, Lighthouse e axe foram lidos e cruzados com os respetivos resumos. As ferramentas de auditoria não foram novamente executadas nesta vistoria. Não se trata de uma avaliação completa de acessibilidade, segurança, desempenho ou funcionamento do site publicado.

## Participação por integrante

| Integrante | Identificação | Participação declarada | Evidência e limite |
| --- | --- | --- | --- |
| Afonso Coimbra Guedes | a22608520 | Correções de bugs nas E4, E5 e E7, participação E2, E6-4 e artigo, E7-1 e 4 | E2, E5, relatórios E6 e artigo estão disponíveis. E4/E7 não têm implementação ou provas próprias identificáveis nesta cópia. A notação do README é abreviada e repete E7. |
| André Fernandes | a22631907, provisório | Sitemap, parte de Produtos, menu de acessibilidade e botão do menu | Existe sitemap, catálogo e botão Bootstrap. O catálogo é contribuição parcial. O painel dedicado de acessibilidade referido não aparece nos seis HTML locais. |
| Maria Leonor Pacheco Pereira | a22604558 | E1: 1, 3 (Contactos), 4 (duas imagens, alt em todas), 5. E2: 2–5. E3. E6: 1–3. E8: 5 | Contactos, imagens, CSS, componentes e provas das etapas estão disponíveis. Não se identificam quais foram exatamente as duas imagens nem um entregável específico E8-5. |
| Valódia Júnior Pedro Quizunda | a22608605 | E1: 2–3 (index), E5: 1–5, E6: 1–5, E8: 3, documentação e revisão do index | CSS responsivo, provas E5/E6, scripts e relatórios E8, guias, README e revisão das fotografias estão documentados. E6 tem participação partilhada. |

Os enunciados completos que definem todos os pontos numerados das etapas não estão disponíveis nesta cópia. As apresentações conservam esses números quando o material não permite uma descrição mais específica.

## Estrutura e implementação

| Ficheiro | Função observada | Localização útil |
| --- | --- | --- |
| `index.html` | Página inicial, fotografias e tabela de cuidados | Galerias nas linhas 43 e 64 |
| `servicos.html` | Três serviços, preços, alerta e perguntas frequentes | Grelha nas linhas 48, 71 e 94, perguntas a partir de 120 |
| `produtos.html` | Três produtos com fotografia, descrição, preço e informação adicional | Cartões nas linhas 42, 69 e 95 |
| `contacto.html` | Formulário com sete controlos e validação nativa | Formulário na linha 49, rótulos a partir de 52 |
| `sobre.html` | História, valores e apresentação institucional | Conteúdo a partir de 37 |
| `artigo.html` | Artigo v1 sobre IA e acessibilidade web | Artigo na linha 37, índice na 41 |
| `css/estilo.css` | Base visual, Flexbox, Grid e regras responsivas | Galeria na linha 92, media queries em 243, 253 e 285 |
| `css/personalizacoes.css` | Ajustes da navbar, cards, campos e outros componentes | Navbar no início, salto para conteúdo na linha 26 |

As seis páginas usam Bootstrap 5.3.9 local, seguido por `estilo.css` e `personalizacoes.css`. O JavaScript de execução referenciado nos seis HTML é o bundle do Bootstrap. Os scripts de auditoria são ferramentas de desenvolvimento. Não foi identificado JavaScript próprio do site para as etapas E4/E7 nesta cópia.

Os componentes observados incluem Navbar/Collapse, Card, Button, Alert, Badge, Accordion e Form controls. A grelha de Serviços e Produtos usa `col-12 col-md-6 col-lg-4`: uma coluna abaixo de 768 px, duas a partir de 768 px e três a partir de 992 px. Os pontos próprios da E5 são 480, 768 e 1024 px.

## Controlos estáticos atuais

- As seis páginas declaram `lang="pt-PT"` e têm um único `h1`.
- Os identificadores não se repetem dentro de cada página nos controlos efetuados.
- Não foram encontrados caminhos locais ou âncoras quebrados nos elementos `a`, `link` e `script` examinados. Este controlo não testa disponibilidade de destinos externos.
- As seis páginas têm ligação para saltar para o conteúdo e nome acessível da navegação principal.
- As 13 imagens dos seis HTML têm atributo `alt`: cinco no index, três em Serviços, três em Produtos e duas em Sobre nós. A existência do atributo não demonstra adequação semântica.
- Nenhuma das seis páginas tem meta descrição.
- O formulário usa `action="#"` e `method="post"`, sem serviço de envio integrado. A demonstração deve limitar-se à interface e à validação.
- As fotografias dependem do Unsplash. Os ficheiros Bootstrap são locais.

Os controlos estáticos não substituem medição no navegador, teste por teclado, leitor de ecrã ou avaliação de utilizadores.

## Provas históricas por etapa

| Etapa | Prova conservada | Interpretação |
| --- | --- | --- |
| E1 | Cinco capturas HTML | O conjunto não inclui Produtos. A captura do artigo usa `artigos.html`. |
| E2 | Seis capturas HTML | A cobertura passa a incluir Produtos. |
| E3 | Seis capturas HTML e uma CSS | Acrescenta a folha de estilos. |
| E5 | Doze capturas do site, a 360 e 1280 px | Mostram duas larguras por página. Não são pontuações Lighthouse. |
| E6 | Relatórios Lighthouse/axe antes e depois, capturas e JSON funcional | Auditoria documentada em 15 de novembro de 2026. |
| E8 | Nove respostas Nu, seis relatórios Lighthouse, resumos e hashes | Verificação documentada em 3 de dezembro de 2026, para o ponto 3. |

Na E6, a documentação regista 30 combinações de seis páginas e cinco larguras, sem deslocação horizontal, e verificações de teclado, menu, acordeão e formulário. São resultados da execução histórica, sem repetição nesta vistoria.

### Auditoria E6

| Página | Lighthouse de acessibilidade inicial | Final | axe inicial, regras/elementos | axe final |
| --- | ---: | ---: | --- | --- |
| Inicial | 93 | 100 | 1/6 | 0/0 |
| Contactos | 97 | 100 | 1/1 | 0/0 |
| Artigo | 100 | 100 | 1/1 | 0/0 |

As correções documentadas trataram contraste da navbar, hierarquia dos títulos de Contactos e nomes distintos das navegações do Artigo. O resultado 100 do Artigo antes da correção, com falha ainda encontrada pelo axe, mostra a utilidade de combinar ferramentas. O relatório conserva ainda observações que dependem de revisão manual, incluindo dois seletores do formulário.

O artigo disponível é v1. O relatório E6 regista 1309 palavras segundo o seu método, 65,5% de uma meta de trabalho de 2000. O texto distingue sugestões de IA, medições e verificação humana. Não apresenta um estudo com participantes como realizado.

### Resultados E8 e atualidade

| Página | Acessibilidade | SEO | Bytes atuais iguais à referência E8 |
| --- | ---: | ---: | --- |
| Inicial | 100 | 91 | Não |
| Serviços | 100 | 91 | Sim |
| Produtos | 100 | 91 | Sim |
| Artigo | 100 | 90 | Sim |
| Contactos | 100 | 90 | Sim |
| Sobre nós | 100 | 91 | Sim |

As pontuações pertencem a 3 de dezembro de 2026. Foram confirmadas nos seis JSON originais e coincidem com o resumo. As nove respostas Nu conservadas têm listas de mensagens vazias, em concordância com 0 erros e 0 avisos nos resumos.

Dos 11 itens de `estado-inicial.json`, dez têm SHA-256 igual ao ficheiro atual. Só `index.html` difere. Os outros itens incluem cinco HTML, duas folhas CSS próprias, CSS e JavaScript Bootstrap e a licença. O index foi revisto em 5 de dezembro, segundo o README. Assim, a pontuação E8 do index não deve ser apresentada como uma nova medição do ficheiro atual.

Hash E8 do index: `b5a40caa8021cbb6e44886da0759f81ad1c4ffd5817f0aa7975a5e410ded9c82`.

Hash atual: `c69b4d5be3cfac01c266e57c9366f1efe782731a65ef361c1a8d766e2e00ecdd`.

## Pontos a esclarecer antes de uma defesa baseada no histórico

| Assunto | Situação | Próxima prova necessária |
| --- | --- | --- |
| Autoria por commit | Sem histórico Git local nem remoto acessível | Checkout com `.git` e consulta dos commits |
| E4/E7 | Referidas no README, sem implementação identificável | Código e relatórios dessas etapas |
| Menu dedicado de acessibilidade | Referido para André, ausente nesta cópia | Versão que contém o componente |
| E8, ponto 5 de Maria | Participação registada, peça não identificada | Enunciado e entregável correspondente |
| Número de André | Marcado como provisório | Confirmação do número definitivo |
| Testes do index | Alteração posterior à auditoria | Nova validação e novo Lighthouse do ficheiro atual |
| Documento de Planeamento | O ficheiro `.docx` tem apenas dois bytes | Uma cópia íntegra do documento |
| Publicação e tags | Sem confirmação atual | Consulta do remoto e do site publicado |

Não se conclui que uma tarefa nunca existiu por estar ausente nesta cópia. O limite é documental e técnico.

## Apresentações preparadas

| Integrante | Slides | Ênfase |
| --- | ---: | --- |
| Afonso | 10 | Correções documentadas, auditoria E6 e artigo |
| André | 9 | Sitemap, catálogo, botão e navegação |
| Maria | 10 | Contactos, imagens, validação HTML/CSS e Bootstrap |
| Valódia | 11 | Responsividade, integração, E8, hashes e documentação |

Cada apresentação inclui notas para a exposição, exemplos de código editáveis, fontes técnicas e roteiro de demonstração. As questões sem prova suficiente são identificadas, sem inventar contributos.

## Fontes locais principais

README.md, linhas 126–151. Seis HTML da raiz. css/estilo.css e css/personalizacoes.css. sitemap/Sitemap PetCare.png. README das pastas E1, E2, E3, E5, E6 e E8. e6-validador/relatorio-auditoria.md, inicial/resumo.json, final/resumo.json e verificacao-funcional.json. e8-validador/estado-inicial.json, validacao-resumo.json, lighthouse-resumo.json, nove respostas Nu e seis JSON Lighthouse. Guias E5 e E5/E6 em docs.
