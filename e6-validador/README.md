# E6 Bootstrap artigo e trabalho de auditoria

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

## Objetivo e data do trabalho

A E6 integrou Bootstrap no PetCare e guardou uma auditoria inicial com comparação antes e depois das correções. O relatório desta pasta identifica a execução de **15 de novembro de 2026**. Esta documentação explica esse conjunto preservado; não representa uma nova execução das ferramentas.

## Aproveitamento da base anterior

Foi consultada a base do repositório associada ao commit `785bf73bdb7f620fe1a4c28cf7ec44067684d490`, que já tinha a tag E6 e utilizava Bootstrap 5.3.3 em duas páginas. Essas alterações foram aproveitadas. Na revisão local, Bootstrap passou para **5.3.9**, com CSS, JavaScript bundle e licença em `vendor/bootstrap-5.3.9`.

As seis páginas passaram a carregar a mesma versão. A ordem dos estilos é framework, `css/estilo.css` e `css/personalizacoes.css`. As personalizações foram colocadas em ficheiro próprio, conservando os ficheiros originais da framework.

## Implementação e conteúdo

| Área | Trabalho realizado | Local no projeto |
| --- | --- | --- |
| Navegação | Navbar com menu recolhível, estado ativo e foco | Cabeçalho das seis páginas |
| Componentes | Cartões, botões, alerta, badge, acordeão e controlos de formulário | Serviços, Produtos, Artigo e Contactos |
| Personalizações | Nove grupos de alterações visuais, incluindo cores, dimensões e foco | `css/personalizacoes.css` |
| Grelha | Uma, duas e três colunas consoante a largura | Serviços e Produtos; outra utilização na Inicial |
| Artigo v1 | Texto com 1309 palavras de corpo e referências | `artigo.html` |
| Comprovação | Auditoria de três páginas e verificação funcional das seis | Esta pasta |

A meta de trabalho adotada para o artigo final foi de 2000 palavras. A v1 ultrapassa o mínimo de 1200, correspondente a 60%. Esta meta foi declarada para tornar o critério verificável; não foi apresentada como um número absoluto imposto pelo enunciado.

## Correções decorrentes da auditoria

Foram corrigidos o contraste dos links do menu da Inicial, o salto de títulos da legenda em Contactos e a falta de nomes distintos para as duas navegações do Artigo. Os textos alternativos de quatro imagens da Inicial também foram revistos. Os resultados antes e depois ficaram separados, para permitir confirmar quais os problemas reportados e o que deixou de aparecer.

## Organização da explicação

O [README de validação](README-validacao.md) contém os resultados, as interações testadas e o procedimento para repetir a auditoria. O [README de entrega](README-entrega.md) identifica as subpastas, explica o upload e propõe um roteiro de apresentação. O [relatório completo](relatorio-auditoria.md) mantém o plano de correção e os pormenores da experiência.

O [guia Word E5 e E6](../docs/Guia_de_alteracoes_PetCare_E5_E6.docx) conserva a explicação detalhada dessas duas etapas. A verificação HTML/CSS e Lighthouse móvel das seis páginas, executada posteriormente, pertence à [E8](../e8-validador/README.md).
