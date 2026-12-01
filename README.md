# Stack — Software sob medida

Site institucional responsivo baseado na copy fornecida no Notion. HTML, CSS e JavaScript sem dependências de build.

Para visualizar: `node server.cjs`, depois abra http://127.0.0.1:4173.

Arquivos de publicação em `dist/`. A vitrine usa capturas dos protótipos enviados pelo proprietário, com indicação de dados demonstrativos e links para exploração.

A vitrine interativa usa `dist/projects.js` para Fila Cadillac, Cadillac Delivery, Appetito, Karavana e AlMaNutri. Imagens em `dist/assets/`; campos `webImage`, `mobileImage`, `demoUrl` e `presentation`. Navegação por abas, setas, teclado e gesto horizontal em telas de toque. Movimento reduzido respeitado. Os botões de contato mantêm o projeto selecionado no formulário ou na mensagem WhatsApp quando ativado.

O formulário fica em uma página exclusiva, `dist/contato.html`. A landing page tem apenas uma chamada de contato e links para essa página. Os parâmetros `?projeto=fila` ou `?objetivo=mvp` preenchem o interesse sem colocar dados pessoais na URL. A navegação e o contato flutuante da landing page ficam em `dist/contact-links.js`.

O formulário visual tem seis perguntas: objetivo, momento/projeto, cenário, prazo, identificação e contato. Há uma revisão final sem contar como pergunta. Cartões avançam após seleção; respostas são preservadas ao voltar, e projetos da vitrine preenchem as primeiras respostas. Estilos em `dist/survey.css`, estrutura em `survey-section.html` e lógica em `dist/contact.js`. A página independente contém apenas essa experiência e links para voltar ao site.

Os canais estão centralizados em `dist/contact-config.js`. O número de WhatsApp e o e-mail dos leads aguardam definição do proprietário. Sem configuração, o botão flutuante abre o formulário e a revisão permite copiar o pedido, informando que ele não foi enviado. Não há armazenamento de leads em produção. Ver `CONTACT-SETUP.md` para ativação e teste do serviço de envio. Não inserir segredos no código cliente.

Fontes Google Fonts com fallback local. Não são usados depoimentos, métricas de clientes ou cases inventados.

## GitHub Pages

Site: https://augustodsj1.github.io/stack-studio/

Formulário: https://augustodsj1.github.io/stack-studio/contato.html

O workflow `.github/workflows/pages.yml` verifica o JavaScript e publica somente `dist/` a cada push em `main`. Edite os arquivos desta cópia para atualizar a publicação no GitHub. A hospedagem anterior tem um ciclo de publicação separado.

## Artes dos produtos

A vitrine abre com as ilustrações fornecidas pela equipe na página [Artes Stack](https://app.notion.com/p/breakweb/Artes-Stack-4253451044eb80fab1e9c2e0c7519e17). Os arquivos estão otimizados em WebP em `dist/assets/products/`, com variantes horizontais e verticais selecionadas por `<picture>`. O Delivery usa sua arte vertical em uma composição com texto no desktop. Nenhuma imagem é cortada.

A vitrine mostra somente as artes dos produtos e preserva os links para explorar as demonstrações. Os WebP são codificados sem perda, com pixels idênticos aos PNG originais, e a seção tem largura máxima de 1280 px para evitar ampliação excessiva. A configuração das artes fica em `dist/projects.js`; a apresentação em `dist/product-art.css` e `dist/showcase.js`. As imagens são ilustrações de apresentação dos produtos.
