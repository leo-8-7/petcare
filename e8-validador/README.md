# E8 ponto 3 validação HTML CSS e Lighthouse móvel

## Resultado

Verificação realizada em **3 de dezembro de 2026**, na versão local do PetCare.

- Seis páginas HTML: **0 erros e 0 avisos** no Nu Html Checker do W3C.
- Três folhas CSS, incluindo o Bootstrap utilizado pelo site: **0 erros e 0 avisos** no mesmo serviço, usando o tipo de conteúdo CSS.
- Lighthouse em modo móvel nas seis páginas: **Acessibilidade 100** e **SEO entre 90 e 91**.
- O mínimo de 90 em ambas as categorias foi atingido em todas as páginas.
- **Nenhum HTML, CSS ou ficheiro do Bootstrap foi alterado nesta tarefa.** O ponto 3 exigiu verificar e guardar a evidência; o código local já atingia os limites pedidos.

## Resultados Lighthouse por página

Ferramenta: **Lighthouse 13.6.0**, Chrome em modo headless, configuração `formFactor: mobile`, com as categorias Acessibilidade e SEO. As páginas foram servidas através de um servidor HTTP temporário local. Os ficheiros JSON conservam a configuração, a data e os pormenores de cada execução.

| Página | Acessibilidade | SEO | Relatório original |
| --- | --- | --- | --- |
| index.html | 100 | 91 | [HTML](lighthouse/index.html) / [JSON](lighthouse/index.json) |
| servicos.html | 100 | 91 | [HTML](lighthouse/servicos.html) / [JSON](lighthouse/servicos.json) |
| produtos.html | 100 | 91 | [HTML](lighthouse/produtos.html) / [JSON](lighthouse/produtos.json) |
| artigo.html | 100 | 90 | [HTML](lighthouse/artigo.html) / [JSON](lighthouse/artigo.json) |
| contacto.html | 100 | 90 | [HTML](lighthouse/contacto.html) / [JSON](lighthouse/contacto.json) |
| sobre.html | 100 | 91 | [HTML](lighthouse/sobre.html) / [JSON](lighthouse/sobre.json) |

Os números são pontuações do Lighthouse, não percentagens de conformidade integral com as WCAG. O único aviso de SEO observado nestas execuções foi a ausência de meta descrição. Não foi necessário acrescentar metadados para alcançar o mínimo de 90.

## Resultados dos validadores

Foi utilizado o **Nu Html Checker do W3C, versão 26.11.28**, no endereço `https://validator.w3.org/nu/?out=json`. O serviço recebeu os bytes originais de cada ficheiro, com `Content-Type: text/html` ou `text/css`, conforme o caso. O Nu verifica HTML e CSS; não foi usada apenas uma inspeção do DOM ou uma contagem visual de erros.

| Ficheiro validado | Erros | Avisos | Resposta original do W3C |
| --- | --- | --- | --- |
| `artigo.html` | 0 | 0 | [JSON](html/artigo.json) |
| `contacto.html` | 0 | 0 | [JSON](html/contacto.json) |
| `index.html` | 0 | 0 | [JSON](html/index.json) |
| `produtos.html` | 0 | 0 | [JSON](html/produtos.json) |
| `servicos.html` | 0 | 0 | [JSON](html/servicos.json) |
| `sobre.html` | 0 | 0 | [JSON](html/sobre.json) |
| `css/estilo.css` | 0 | 0 | [JSON](css/estilo.json) |
| `css/personalizacoes.css` | 0 | 0 | [JSON](css/personalizacoes.json) |
| `vendor/bootstrap-5.3.9/bootstrap.min.css` | 0 | 0 | [JSON](css/bootstrap.min.json) |

O serviço CSS tradicional do W3C devolveu um erro de servidor num primeiro ensaio com o ficheiro completo. Essa resposta não foi contada como aprovação. A validação CSS acima foi feita pelo Nu, que também identificou corretamente um exemplo CSS inválido usado como controlo. O exemplo de controlo não faz parte do site nem dos ficheiros para entregar.

Os ficheiros de relatórios gerados pelo Lighthouse são comprovativos de uma ferramenta externa. O âmbito das páginas do site é constituído pelos seis HTML da raiz; as folhas CSS validadas são as três efetivamente referenciadas por essas páginas.

## Guia das alterações desta tarefa

Foi criada apenas a pasta `e8-validador`, com os relatórios e os scripts necessários para repetir os testes. Os hashes SHA-256 confirmam que os ficheiros originais do site permaneceram iguais aos do início da tarefa. O ficheiro `estado-inicial.json` usa caminhos relativos ao projeto e contém essa comparação de integridade.

Esta tarefa trata exclusivamente do **ponto 3 da E8**. Não foi publicada uma nova versão do site, criada uma tag, alterado o artigo, produzido um PDF ou refeito o README final. Os guias anteriores permanecem no seu local e descrevem as etapas anteriores.

## O que fazer upload no GitHub

Para entregar os comprovativos deste ponto, carregue **a pasta `e8-validador` inteira** na raiz do repositório, preservando a estrutura:

```text
e8-validador/
    README.md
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

## Como consultar os comprovativos

- No GitHub, abra esta pasta para ler este resumo.
- Para examinar uma validação, abra o respetivo JSON em `html` ou `css`; a lista `messages` está vazia nos nove resultados.
- Para ver o painel visual do Lighthouse, descarregue o relatório `.html` correspondente e abra-o no navegador. O GitHub normalmente mostra o código do ficheiro HTML, não o painel executado.
- Para conferir as configurações e os resultados técnicos, consulte os JSON do Lighthouse e os dois ficheiros de resumo.

## Como repetir os testes

Na pasta principal do projeto, em PowerShell 7:

```powershell
./e8-validador/validar.ps1
```

O script envia os seis HTML e os três CSS ao W3C e guarda as respostas. Precisa de ligação à Internet. A execução termina com falha se existir algum erro de validação.

Para repetir o Lighthouse é necessário Node.js, Chrome e as dependências de auditoria instaladas numa pasta separada. Pode usar a mesma pasta de ferramentas da E6. Exemplo com npm:

```powershell
$auditDirectory = Join-Path $env:TEMP 'petcare-auditoria'
npm install --prefix $auditDirectory lighthouse@13.6.0
$env:PETCARE_AUDIT_MODULES = Join-Path $auditDirectory 'node_modules'
node e8-validador/auditar.mjs
```

Se o Chrome estiver noutro caminho, defina `CHROME_PATH`. O script inicia e fecha o servidor local e o Chrome de auditoria. Guarda seis pares de relatórios e termina com falha se alguma pontuação for inferior a 90. Uma nova execução atualiza os relatórios; os resultados podem mudar com alterações do código, do navegador ou das ferramentas.

## Referências das ferramentas

- [Nu Html Checker com suporte para HTML e CSS](https://validator.github.io/validator/).
- [Serviço Nu do W3C](https://validator.w3.org/nu/).
- [Documentação do Lighthouse](https://developer.chrome.com/docs/lighthouse/overview).
- [Carregar ficheiros no GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).
