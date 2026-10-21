# Ativação dos canais

Os protótipos e o fluxo de qualificação funcionam no site. O envio direto e o WhatsApp aguardam dados do proprietário.

## WhatsApp

Em `dist/contact-config.js`, preencher `whatsappNumber` com país, DDD e número, somente dígitos. Isso ativa links `wa.me` com mensagem específica do projeto e o botão flutuante com ícone WhatsApp. Sem número, o botão abre o formulário da Stack, sem fingir que existe um WhatsApp ativo. Não requer API do WhatsApp.

## E-mail dos leads

O proprietário informou que fornecerá outro e-mail. Nenhum lead é enviado ao endereço institucional antigo. Há duas opções:

1. Serviço de formulários (recomendado para envio direto): criar um formulário no serviço escolhido, configurar/verificar o destinatário e colocar o endpoint público em `leadEndpoint`. Formspree é uma opção compatível com JSON e resposta HTTP. O serviço é responsável por armazenar os envios, notificar o e-mail, validação no servidor e filtro de spam; conferir a configuração antes de abrir ao público. Nunca inserir chaves privadas no JavaScript.
2. Colocar apenas `leadEmail`: abre um `mailto:` com o resumo, para o visitante revisar e enviar no próprio aplicativo. Isso não é envio automático.

Sem endpoint ou e-mail definido, a última etapa permite copiar o pedido e informa que nada foi enviado. Não há banco de leads nem armazenamento de dados pessoais em localStorage. Respostas ficam só na memória da página, até sair ou recarregar. Para envio direto, testar com um contato de teste autorizado após ativar o destinatário.

## Campos enviados

Objetivo, projeto (se houver), momento, mensagem, prazo opcional, nome, empresa opcional, e-mail, telefone opcional/obrigatório se preferência WhatsApp, preferência de contato, autorização para contato e URL de origem.

O formulário solicita autorização apenas para responder ao pedido. Não inscreve o visitante em marketing. Mostra sucesso apenas após resposta HTTP bem-sucedida do endpoint; preserva as respostas em falhas. O serviço deve aplicar limites e proteção contra abuso do lado servidor.

## Prints

Capturas locais dos protótipos fornecidos, em `dist/assets/`, sem barras de edição. Dados apresentados são demonstrativos. Appetito usa a moldura própria da maquininha; as demais apresentações usam desktop/mobile. Links de demonstração sempre abrem outra aba.
