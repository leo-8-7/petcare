# E8 ponto 3 trabalho realizado e âmbito

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

## Resultado

Verificação realizada em **3 de dezembro de 2026**, na versão local do PetCare.

- Seis páginas HTML: **0 erros e 0 avisos** no Nu Html Checker do W3C.
- Três folhas CSS, incluindo o Bootstrap utilizado pelo site: **0 erros e 0 avisos** no mesmo serviço, usando o tipo de conteúdo CSS.
- Lighthouse em modo móvel nas seis páginas: **Acessibilidade 100** e **SEO entre 90 e 91**.
- O mínimo de 90 em ambas as categorias foi atingido em todas as páginas.
- **Nenhum HTML, CSS ou ficheiro do Bootstrap foi alterado nesta tarefa.** O ponto 3 exigiu verificar e guardar a evidência; o código local já atingia os limites pedidos.

## Sequência do trabalho executado

1. Foram identificadas as seis páginas da raiz e as três folhas CSS efetivamente carregadas.
2. Foram registados hashes dos ficheiros originais para detetar alterações ao código.
3. Os ficheiros foram enviados ao Nu do W3C com o tipo de conteúdo HTML ou CSS correspondente.
4. Foram executadas auditorias Lighthouse móveis das seis páginas, nas duas categorias pedidas.
5. Foram guardadas as respostas originais, os resumos e os hashes da versão testada.
6. Os resultados já atingiam os limites, pelo que não foi necessário corrigir o código do site.

## Guia das alterações desta tarefa

Foi criada apenas a pasta `e8-validador`, com os relatórios e os scripts necessários para repetir os testes. Os hashes SHA-256 confirmam que os ficheiros originais do site permaneceram iguais aos do início da tarefa. O ficheiro `estado-inicial.json` usa caminhos relativos ao projeto e contém essa comparação de integridade.

Esta tarefa trata exclusivamente do **ponto 3 da E8**. Não foi publicada uma nova versão do site, criada uma tag, alterado o artigo, produzido um PDF ou refeito o README final. Os guias anteriores permanecem no seu local e descrevem as etapas anteriores.

## Relação com as etapas anteriores

A [E6](../e6-validador/README.md) tinha uma auditoria inicial de três páginas e uma comparação antes/depois. A E8 alargou a análise Lighthouse às seis páginas e acrescentou a validação explícita dos seis HTML e dos três CSS, incluindo o Bootstrap. Os resultados antigos foram conservados nas suas pastas.

## Onde encontrar os outros assuntos

Os valores por página, as respostas dos validadores, as limitações e os comandos ficam no [README de validação](README-validacao.md). A lista dos ficheiros, os caminhos e as instruções de envio ficam no [README de entrega](README-entrega.md). Esta separação permite consultar o trabalho sem misturar a explicação da etapa com os procedimentos de teste e upload.

## Referências das ferramentas

- [Nu Html Checker com suporte para HTML e CSS](https://validator.github.io/validator/).
- [Serviço Nu do W3C](https://validator.w3.org/nu/).
- [Documentação do Lighthouse](https://developer.chrome.com/docs/lighthouse/overview).
- [Carregar ficheiros no GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).
