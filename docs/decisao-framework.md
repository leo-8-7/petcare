# Decisão Fundamentada da Framework CSS — Projeto PetCare

## Framework Selecionada: Bootstrap 5.3.3

Para o desenvolvimento final do sítio Web da **PetCare**, optou-se pela adoção da framework **Bootstrap (versão 5.3.3)** em detrimento da Foundation 6 e da W3.CSS.

## Justificação Técnica e de Projeto

1. **Conformidade com Acessibilidade (WCAG 2.2):**
   Sendo a acessibilidade Web o tema central do artigo científico integrado no projeto, o Bootstrap destacou-se por oferecer estados de foco (`:focus-visible`) bem definidos, classes utilitárias semânticas e documentação explícita sobre atributos ARIA. Na auditoria realizada, o W3.CSS apresentou falhas de contraste nas cores padrão, exigindo correções manuais extensas.

2. **Sistema de Grelha Responsiva e Consistência:**
   O sistema *mobile-first* de 12 colunas (`.container`, `.row`, `.col-md-*`) e os componentes pré-estilizados (`.card`, `.table-responsive`, `.navbar`, `.btn`) permitiram estruturar rapidamente o catálogo de produtos, tabelas e formulários com comportamento previsível em ecrãs móveis (360px) e desktop (1280px+), reduzindo a repetição de media queries manuais no ficheiro `estilo.css`.

3. **Facilidade de Personalização e Manutenção:**
   Apesar de o ficheiro CSS do Bootstrap ser ligeiramente superior em tamanho (~32,8 KB transferidos via CDN) face ao W3.CSS (~23,2 KB), a diferença de ~9 KB tem impacto negligenciável no tempo de carregamento. Em contrapartida, o Bootstrap oferece maior estabilidade entre navegadores e facilidade em adaptar a paleta cromática da PetCare (`#2d6a4f` e `#1b4332`) num ficheiro externo separado sem conflitos estruturais.

4. **Independência de jQuery:**
   Ao contrário da Foundation 6, o Bootstrap 5 não depende de jQuery, tornando o projeto mais leve, moderno e alinhado com as boas práticas atuais de desenvolvimento cliente.