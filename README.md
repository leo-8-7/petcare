# PetCare — Plataforma de Cuidados e Bem-Estar Animal

Projeto desenvolvido no âmbito da unidade curricular de Programação Web - Cliente (Entrega Final — E8).

# Sobre o Projeto

A PetCare é uma plataforma web responsiva e acessível dedicada à prestação de serviços de cuidados para animais de estimação (como pet sitting, passeios de cães e grooming), catálogo de produtos essenciais e sensibilização para o bem-estar animal.

URL Público: https://leo-8-7.github.io/petcare/

Público-alvo: Tutores e amantes de animais de estimação que procuram serviços de confiança, produtos adequados e informação fidedigna sobre saúde animal.

# Tecnologias e Versões Utilizadas

HTML5: Estruturação semântica de todas as páginas do website.

CSS3: Estilização personalizada (css/estilo.css) com abordagem Mobile-First e suporte a múltiplos breakpoints (480px, 768px e 1024px).

Bootstrap (Versão 5.3.3): Integração de sistema de grelha responsiva (container, row, col-*), navegação, cartões e componentes visuais personalizados sem alteração do código-fonte da framework.

JavaScript (ES6+): Implementação de interatividade dinâmica no lado do cliente (validação de formulários, filtros/pesquisa interativa, alternância de temas/preferências e manipulação do DOM sem erros na consola).

Ferramentas de Auditoria e Qualidade: Google Lighthouse, WAVE, axe DevTools e Validadores oficiais W3C (HTML e CSS).

# Estrutura do Repositório

petcare-main/
├── index.html              # Página Inicial (Introdução e cuidados essenciais)
├── servicos.html           # Listagem detalhada de serviços PetCare
├── produtos.html           # Catálogo de produtos em grelha responsiva
├── comparacao.html         # Tabela comparativa de planos e serviços
├── artigo.html             # Artigo científico sobre IA e Acessibilidade Web
├── contacto.html           # Formulário de contacto interativo e validado
├── sobre.html              # História, missão, valores e equipa
├── README.md               # Documentação final do projeto (E8)
├── css/
│   └── estilo.css          # Folha de estilos principal e personalizações Bootstrap
├── js/
│   └── script.js           # Funcionalidades interativas em JavaScript
├── artigo/
│   ├── Artigo_IA_Acessibilidade_Web_PetCare.docx
│   └── Artigo_IA_Acessibilidade_Web_PetCare.pdf  # Versão final em PDF com declaração de IA
├── docs/
│   ├── decisao-framework.md
│   └── guia_estilo.md
├── Menu assesiblidade
 ├── acessibilidade.js
├── Lighthouse_Prints/      # Relatórios visuais Lighthouse (Mobile e Desktop)
├── e1-validador/ a e6-validador/ # Histórico de validações W3C, capturas e auditorias
└── sitemap/                # Mapa de navegação do website



# Contribuição Individual de Cada Elemento

O projeto foi desenvolvido de forma colaborativa e transversal, com todos os elementos a participar ativamente nas várias fases do desenvolvimento (planeamento, estruturação HTML, estilização CSS/Bootstrap, programação JavaScript, redação do artigo e auditorias de acessibilidade):

Afonso Coimbra Guedes a22608520: correção de bugs e erros no E4, 5 e 7, E7-1 e 4, E2, E6-4 e artigo, E7.

André Fernandes: a22631907(numero provisorio) Sitemap, pagina produtos.html parcialmente, menu de acessibilidade, botão do menu.

Maria Leonor Pacheco Pereira a22604558: E1: 1, 3 (contacto.html), 4 (2 imgs, alt em todas), 5. E2: 2, 3, 4, 5. E3. E6: 1, 2, 3. E8: 5.

Valódia Júnior Pedro Quizunda a22608605:
E1: 2, 3 (index.html).
E5: 1, 2, 3, 4, 5.
E6: 1, 2, 3, 4, 5.
E8: 3.

- Documentação: elaboração dos guias de alterações e organização de três README por pasta de validação, com trabalho realizado, métodos e resultados, apresentação e upload.
- Correção do index (5 de dezembro de 2026): uniformização das quatro imagens de cães com a mesma grelha responsiva e proporção 4:3; ajuste de `sizes` para a largura de apresentação e verificação em ecrãs pequenos e grandes. O enquadramento usa `object-fit: cover`, sem deformar as fotografias.
