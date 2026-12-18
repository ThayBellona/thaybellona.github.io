# Thay Bellona · Portfólio

Portfólio da Thay Bellona, analista de dados (Power BI), desenvolvedora web e designer gráfica. É uma landing page no estilo Windows 98 clássico em que cada seção é uma janela.

**Site:** https://thaybellona.github.io

## O que tem

- Topo que é uma área de trabalho Win98 clássica (verde-água), com ícones que levam às seções, um bloco de notas de novidades e uma Lixeira com surpresa
- Janelas Win98 que dá para arrastar, minimizar, maximizar e fechar
- Projetos e artigos organizados em janelas com abas
- **Demo interativa da Tabby**: um painel fictício de Power BI e o popup da extensão com abas (Extrair, Exportar, Sobre)
- Barra de tarefas com menu Iniciar, que mostra a seção em que você está, e efeito de monitor antigo que liga e desliga (📺)
- [Modo desktop clássico](desktop.html): a área de trabalho ThayOS 98 original

## Como editar

Todo o conteúdo fica em [`content.js`](content.js): sobre mim, habilidades, carreira, projetos, artigos, conquistas, cursos e contatos. Basta editar esse arquivo e fazer commit, que o GitHub Pages atualiza o site sozinho.

| Arquivo | Para quê |
| --- | --- |
| `index.html`, `landing.css`, `landing.js` | Landing page |
| `desktop.html`, `style.css`, `app.js` | Modo desktop clássico |
| `icons.js` | Ícones em pixel art (SVG) |
| `content.js` | Todo o texto do site |

## Tecnologias

HTML, CSS e JavaScript puro, sem frameworks. Fontes do Google Fonts (Pixelify Sans e VT323).

> **Dica:** os arquivos `.css` e `.js` são carregados com `?v=...` no fim do endereço. Quando mudar algum deles, troque esse valor no `index.html` (e no `desktop.html`). Assim o navegador de quem visita busca a versão nova em vez de usar a antiga guardada no cache.
