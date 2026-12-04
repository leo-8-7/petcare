# E6 ferramentas resultados e verificação funcional

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

## Ferramentas e amostra

Foram executados **Lighthouse 13.6.0** e **axe-core 4.14.0** na Inicial, em Contactos e no Artigo. O Lighthouse analisou Acessibilidade, Boas práticas e SEO com configuração móvel. Desempenho não fez parte desta auditoria inicial. As páginas foram servidas por HTTP num servidor local temporário e analisadas com Chrome em modo headless.

A fase inicial usou a base do commit `785bf73bdb7f620fe1a4c28cf7ec44067684d490`. A fase final usou a revisão local após as correções. Os endereços locais dentro dos relatórios identificam as execuções e não são endereços de um site publicado.

## Comparação antes e depois

| Página | Acessibilidade antes | Depois | Regras axe antes | Depois | Boas práticas final | SEO final |
| --- | --- | --- | --- | --- | --- | --- |
| index.html | 93 | 100 | 1 | 0 | 96 | 91 |
| contacto.html | 97 | 100 | 1 | 0 | 96 | 90 |
| artigo.html | 100 | 100 | 1 | 0 | 96 | 90 |


A contagem axe nesta tabela refere-se a **regras com violação**, não a elementos. Na Inicial, a regra de contraste afetava seis links; em Contactos, havia uma ocorrência de ordem de títulos; no Artigo, uma ocorrência de navegações sem nomes distintos. Nas três páginas, os arrays finais de violações estão vazios.

O Artigo tinha 100 no Lighthouse inicial e, mesmo assim, o axe detetou `landmark-unique`. Esta diferença foi documentada para mostrar por que as duas ferramentas foram usadas em conjunto.

## Onde ler os relatórios

| Página | Lighthouse inicial | Lighthouse final | axe |
| --- | --- | --- | --- |
| `index.html` | [HTML](inicial/index-lighthouse.html) / [JSON](inicial/index-lighthouse.json) | [HTML](final/index-lighthouse.html) / [JSON](final/index-lighthouse.json) | [Inicial](inicial/index-axe.json) / [Final](final/index-axe.json) |
| `contacto.html` | [HTML](inicial/contacto-lighthouse.html) / [JSON](inicial/contacto-lighthouse.json) | [HTML](final/contacto-lighthouse.html) / [JSON](final/contacto-lighthouse.json) | [Inicial](inicial/contacto-axe.json) / [Final](final/contacto-axe.json) |
| `artigo.html` | [HTML](inicial/artigo-lighthouse.html) / [JSON](inicial/artigo-lighthouse.json) | [HTML](final/artigo-lighthouse.html) / [JSON](final/artigo-lighthouse.json) | [Inicial](inicial/artigo-axe.json) / [Final](final/artigo-axe.json) |


Os resumos estão em [inicial/resumo.json](inicial/resumo.json) e [final/resumo.json](final/resumo.json). O HTML do Lighthouse pode ser aberto no navegador após descarregar o ficheiro; o JSON permite consultar regras, elementos e definições da execução.

## Ensaios funcionais guardados

O ficheiro [verificacao-funcional.json](verificacao-funcional.json) regista **30 combinações**: seis páginas a 360, 480, 768, 1024 e 1280 px. Foram verificados os limites horizontais, os alvos visíveis com pelo menos 24 por 24 px CSS e as colunas de Serviços e Produtos.

O menu móvel foi aberto com o teclado e o estado `aria-expanded` foi conferido. A ligação para saltar para o conteúdo recebeu foco por Tab. O acordeão foi aberto, alternado e fechado com Enter e Espaço. O formulário foi considerado inválido sem dados obrigatórios e válido depois do preenchimento; não foi enviado um pedido POST. A pasta `capturas` guarda duas imagens por página, com o menu móvel expandido e os details abertos quando aplicável.

## Observações que permaneceram

O axe manteve contraste inconclusivo nos seletores `#assunto` e `#animal`, exigindo revisão manual. O Lighthouse registou a ausência de meta descrição e o pedido a `favicon.ico` com resposta 404. Essas observações estão no plano do [relatório completo](relatorio-auditoria.md). Zero violações automáticas não é uma certificação integral de acessibilidade, nem substitui avaliação com utilizadores ou leitor de ecrã.

## Repetir a auditoria

Na pasta principal do projeto, com Node.js, npm e Chrome instalados, as ferramentas podem ser preparadas numa pasta separada:

```powershell
$auditDirectory = Join-Path $env:TEMP 'petcare-auditoria'
npm install --prefix $auditDirectory lighthouse@13.6.0 axe-core@4.14.0 playwright
$env:PETCARE_AUDIT_MODULES = Join-Path $auditDirectory 'node_modules'
node e6-validador/auditar.mjs --fase final
```

Se necessário, defina `CHROME_PATH`. O script inicia e fecha os processos da auditoria e atualiza a fase indicada. Para repetir a fase inicial, é necessário fornecer com `--root` uma cópia da base original; executar a fase inicial no código já corrigido não reproduz a comparação histórica. Conserve os resultados antigos antes de os substituir.
