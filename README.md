# PetCare — Plataforma de Cuidados e Bem-Estar Animal

Projeto desenvolvido no âmbito da unidade curricular de Programação Web - Cliente (Entrega Final — E8).

# Sobre o Projeto

A PetCare é uma plataforma web responsiva e acessível dedicada à prestação de serviços de cuidados para animais de estimação (como pet sitting, passeios de cães e grooming), catálogo de produtos essenciais e sensibilização para o bem-estar animal.

URL Público: (Inserir aqui o link do GitHub Pages / Netlify após publicação, ex: https://utilizador.github.io/petcare/)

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
├── Lighthouse_Prints/      # Relatórios visuais Lighthouse (Mobile e Desktop)
├── e1-validador/ a e6-validador/ # Histórico de validações W3C, capturas e auditorias
└── sitemap/                # Mapa de navegação do website


# Instruções de Execução Local

1. Clonar o repositório:

git clone https://github.com/seu-utilizador/petcare.git

2. Aceder à pasta do projeto:

cd petcare

3. Abrir no navegador:

Pode abrir diretamente o ficheiro index.html em qualquer navegador moderno (Chrome, Firefox, Edge, Safari) ou utilizar uma extensão como o Live Server no Visual Studio Code para visualizar com recarregamento automático.

# Contribuição Individual de Cada Elemento

O projeto foi desenvolvido de forma colaborativa e transversal, com todos os elementos a participar ativamente nas várias fases do desenvolvimento (planeamento, estruturação HTML, estilização CSS/Bootstrap, programação JavaScript, redação do artigo e auditorias de acessibilidade):

Afonso Coimbra Guedes a22608520: Participação transversal no desenvolvimento das páginas HTML/CSS, integração de componentes responsivos, funcionalidades JavaScript, revisão do artigo e validação/auditoria de acessibilidade.

André Fernandes: Participação transversal no desenvolvimento das páginas HTML/CSS, integração de componentes responsivos, funcionalidades JavaScript, revisão do artigo e validação/auditoria de acessibilidade.

Maria Leonor Pacheco Pereira a22604558: Participação transversal no desenvolvimento das páginas HTML/CSS, integração de componentes responsivos, funcionalidades JavaScript, revisão do artigo e validação/auditoria de acessibilidade.

Valódia Júnior Pedro Quizunda a22608605: Participação transversal no desenvolvimento das páginas HTML/CSS, integração de componentes responsivos, funcionalidades JavaScript, revisão do artigo e validação/auditoria de acessibilidade.

# Guião da Apresentação (Defesa Final)

Duração estimada: 8 a 10 minutos

Introdução e Contextualização (1 min)

Apresentação do grupo e do tema PetCare.

Objetivo do projeto: criar uma plataforma acessível, responsiva e intuitiva para tutores de animais de estimação.

Arquitetura e Design Responsivo (2 min)

Demonstração da navegação entre páginas no URL público.

Explicação da abordagem Mobile-First e demonstração prática da adaptação entre ecrãs móveis (360px) e desktop (1280px) através do sistema de grelha do Bootstrap 5.3.3.

Funcionalidades Interativas em JavaScript (2 min)

Demonstração ao vivo das funcionalidades JS implementadas (ex: validação do formulário de contactos, interatividade no catálogo/serviços) e verificação da consola limpa (0 erros).

Acessibilidade, Validação e Auditoria (2 min)

Apresentação dos resultados obtidos nos validadores W3C (0 erros HTML/CSS) e nas métricas do Google Lighthouse (pontuações $\ge 90$ em Acessibilidade e SEO em dispositivos móveis).

Breve resumo das melhorias aplicadas após as auditorias (contraste de cores, atributos alt, alvos de toque $\ge 24\text{px}$ e estrutura semântica).

Artigo Científico e Conclusão (1-2 min)

Síntese das conclusões do artigo sobre o papel da Inteligência Artificial na Acessibilidade Web (vantagens na automação vs. necessidade de revisão humana) e apresentação da versão final publicada em HTML e PDF.

Principais aprendizagens da equipa e encerramento.
