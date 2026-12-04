# E8 ponto 3 organização e ficheiros para upload

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

## O que pertence a esta entrega

Esta pasta documenta apenas o ponto 3 da E8: validação HTML/CSS e Lighthouse móvel de Acessibilidade e SEO. O resumo explicativo fica no README principal; o procedimento técnico e os valores completos ficam no README de validação. Os ficheiros HTML do Lighthouse são relatórios da ferramenta, não páginas adicionais do site PetCare a publicar como conteúdo.

## O que fazer upload no GitHub

Para entregar os comprovativos deste ponto, carregue **a pasta `e8-validador` inteira** na raiz do repositório, preservando a estrutura:

```text
e8-validador/
    README.md
    README-validacao.md
    README-entrega.md
    validar.ps1
    auditar.mjs
    estado-inicial.json
    validacao-resumo.json
    lighthouse-resumo.json
    html/          seis respostas JSON de validação HTML
    css/           três respostas JSON de validação CSS
    lighthouse/    seis relatórios HTML e seis relatórios JSON
```

1. Abra o repositório e escolha **Add file**, depois **Upload files**.
2. Arraste a pasta `e8-validador` do computador para o navegador.
3. Confirme que os caminhos dos ficheiros começam por `e8-validador/`.
4. Use a mensagem `Adicionar comprovativos E8 ponto 3` e confirme o commit ou conclua o pull request da branch usada.

Não é necessário substituir ficheiros do site por causa desta tarefa, pois não foram alterados. **Os resultados referem-se à versão local identificada pelos hashes**: se o código publicado no GitHub for diferente, estes relatórios não comprovam automaticamente os resultados dessa outra versão. Nesse caso, repita os testes sobre os ficheiros que irá entregar.

## Se os comprovativos já estiverem no repositório

Para atualizar apenas esta documentação, envie os três README para `e8-validador/`. Não é necessário voltar a enviar os relatórios inalterados. Confirme que o README principal tem ligações válidas para os outros dois e que os ficheiros antigos continuam nos mesmos caminhos.

## Roteiro de apresentação

1. No README principal, explique que a tarefa ficou limitada ao ponto 3 e que não houve alterações ao HTML ou CSS.
2. No README de validação, mostre os resultados de zero erros e as seis linhas de pontuações móveis.
3. Abra um JSON do Nu para mostrar a resposta original e um HTML do Lighthouse no navegador para mostrar o painel.
4. Aponte para os resumos e explique que os hashes identificam a versão local testada.
5. Termine distinguindo a entrega dos comprovativos da publicação do site, da criação de tags e da entrega do artigo em PDF.

## Conferência final

Devem existir seis respostas JSON em `html`, três em `css`, seis pares HTML/JSON em `lighthouse`, os dois resumos, o estado inicial, os dois scripts e os três README. Conserve a estrutura para que as ligações dos documentos continuem a funcionar no GitHub.
