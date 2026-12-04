# E8 ponto 3 método resultados e reprodução

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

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

## Data e integridade dos resultados

Os testes documentados foram executados em 3 de dezembro de 2026. A organização dos README não voltou a executar as ferramentas nem alterou os valores guardados. `validacao-resumo.json` identifica ferramenta, versão, ficheiro, totais e hash; `lighthouse-resumo.json` identifica a configuração móvel, a data e as pontuações. Os relatórios originais permitem conferir esses resumos.

Uma nova execução pode atualizar os ficheiros. Se a apresentação exigir conservar a execução anterior, guarde-a antes de repetir os comandos. Os hashes vinculam os resultados à versão local analisada; não demonstram, isoladamente, que o código do repositório ou de um site público seja igual.
