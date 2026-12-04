# E5 testes de responsividade e leitura das capturas

## Como ler os três documentos

- [README.md](README.md): objetivo da etapa, trabalho realizado e evolução do projeto.
- [README-validacao.md](README-validacao.md): método, resultados e leitura dos comprovativos.
- [README-entrega.md](README-entrega.md): ficheiros, organização, apresentação e upload.

## Âmbito comprovado pelas imagens

Existem duas capturas para cada página: Inicial, Serviços, Produtos, Artigo, Contactos e Sobre nós. Foi confirmada a largura física dos PNG: os ficheiros terminados em `-360` têm 360 píxeis de largura e os terminados em `-1280` têm 1280.

| Página | Ecrã pequeno | Ecrã grande |
| --- | --- | --- |
| `index.html` | [360 px](capturas/index-360.png) | [1280 px](capturas/index-1280.png) |
| `servicos.html` | [360 px](capturas/servicos-360.png) | [1280 px](capturas/servicos-1280.png) |
| `produtos.html` | [360 px](capturas/produtos-360.png) | [1280 px](capturas/produtos-1280.png) |
| `artigo.html` | [360 px](capturas/artigo-360.png) | [1280 px](capturas/artigo-1280.png) |
| `contacto.html` | [360 px](capturas/contacto-360.png) | [1280 px](capturas/contacto-1280.png) |
| `sobre.html` | [360 px](capturas/sobre-360.png) | [1280 px](capturas/sobre-1280.png) |


## Procedimento utilizado na E5

No trabalho desta etapa, o site foi aberto no navegador e ensaiado nas larguras de 360, 480, 768, 1024 e 1280 px. Foram observados a navegação, a disposição das imagens, o texto, as tabelas e os elementos do formulário. Guardaram-se os comprovativos dos dois extremos pedidos: 360 e 1280 px.

Foi verificada a igualdade entre a largura total e a largura visível da página, bem como a dimensão dos alvos interativos. O relato dessa verificação faz parte do trabalho E5. Nesta pasta, porém, a evidência conservada é visual: não existe um JSON autónomo dessa execução. A E6 guarda um registo funcional posterior, identificado como tal, em [verificacao-funcional.json](../e6-validador/verificacao-funcional.json).

## Como comparar as capturas

1. Abra os dois PNG da mesma página.
2. Compare a navegação e a forma como o texto ocupa a largura.
3. Na Inicial, observe a galeria e a tabela de cuidados.
4. Em Contactos, observe a largura dos campos, a checkbox e o botão.
5. Percorra a imagem até ao rodapé para não limitar a análise ao topo da página.

Uma captura completa pode ser muito alta. O tamanho do PNG é diferente do tamanho de uma janela de navegação; a largura de 360 ou 1280 identifica a área horizontal testada, enquanto a altura inclui o conteúdo da página.

## Como repetir uma medição na versão que estiver a testar

Abra a página e escolha a largura na simulação de dispositivos do navegador. A expressão de leitura abaixo permite comparar a área visível e a extensão horizontal do documento:

```javascript
({
    visivel: document.documentElement.clientWidth,
    total: document.documentElement.scrollWidth
})
```

Se os valores forem iguais, não há uma extensão horizontal do documento para além da área visível nesse estado. Abra também os blocos expansíveis antes de concluir. Para confirmar um alvo de toque, inspecione a caixa do elemento; a dimensão da letra, isoladamente, não fornece a dimensão do alvo.

## Limite desta etapa

Os PNG documentam o layout E5. Não contêm resultados Nu, SEO ou Lighthouse, nem demonstram todos os estados de interação. Para validação sintática e pontuações móveis da execução de dezembro, consulte a [E8](../e8-validador/README-validacao.md).
