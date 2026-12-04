# E3 trabalho realizado e contexto

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

## Objetivo desta etapa

Esta pasta conserva a **verificação das seis páginas HTML e da folha de estilos** do PetCare. A documentação foi organizada a partir das imagens de resultados que já existiam na pasta. O seu objetivo é explicar o que foi submetido, que conclusão aparece nos comprovativos e como esta etapa se relaciona com o restante trabalho.

## Trabalho que ficou registado

1. Foram submetidos ficheiros HTML ao **Nu Html Checker**, através da opção de carregamento de ficheiro apresentada nas capturas.
2. O verificador analisou os documentos com o parser HTML.
3. Foram guardadas capturas dos resultados por página, permitindo identificar o ficheiro submetido e a conclusão do verificador.
4. As 6 capturas HTML mostram validação concluída sem erros nem avisos.
5. Os comprovativos foram mantidos numa pasta própria da etapa, em vez de serem misturados com resultados de versões posteriores.

As capturas identificam a versão **26.10.18** do Nu Html Checker. Este número identifica a ferramenta e não deve ser apresentado como a data em que cada teste foi executado.

## Páginas abrangidas

| Função no site | Nome apresentado na captura |
| --- | --- |
| Artigo | `artigo.html` |
| Contactos | `contacto.html` |
| Página inicial | `index.html` |
| Produtos | `produtos.html` |
| Serviços | `servicos.html` |
| Sobre nós | `sobre.html` |


Esta pasta junta dois tipos de comprovativo: seis capturas do Nu Html Checker e uma captura do Serviço de Validação CSS do W3C. O CSS foi verificado no perfil identificado na imagem como CSS nível 3 + SVG. Não se atribuem a esta captura resultados das personalizações ou do Bootstrap acrescentados em etapas posteriores.

### Verificação CSS acrescentada na E3

A imagem [validador_estilo.png](validador_estilo.png) apresenta o resultado para `estilo.css` no Serviço de Validação CSS do W3C. O perfil indicado é **CSS nível 3 + SVG** e o resultado informa que não foram encontrados erros. A imagem é um registo dessa versão da folha de estilos; não é uma validação automática de todas as versões posteriores.

## Evolução do trabalho

A [E2](../e2-validador/README.md) tinha comprovativos HTML para seis páginas. Na E3, os comprovativos HTML usam a versão 26.10.18 do Nu e aparece também a validação de `estilo.css`. A [E5](../e5-validador/README.md) documenta a adaptação a diferentes larguras. A [E8](../e8-validador/README.md) inclui a validação das três folhas CSS usadas na versão local posterior.

## O que estes registos permitem explicar

É possível mostrar que os documentos submetidos passaram pela ferramenta e que as capturas guardam resultados sem erros HTML. A pasta conserva os nomes e as conclusões visíveis dos testes; o histórico de diferenças de código e os ficheiros exatos submetidos não fazem parte deste conjunto. A descrição do trabalho apoia-se nos elementos documentados nas imagens.

A validação da estrutura HTML não mede, por si só, a qualidade do texto, a acessibilidade integral, a apresentação visual ou o funcionamento de um formulário. Cada uma dessas dimensões foi tratada em etapas posteriores com comprovativos próprios.
