// Capturas dos protótipos enviados pelo proprietário. Dados demonstrativos.
window.STACK_PROJECTS = [
  { id: 'fila', label: 'Fila Cadillac', name: 'Fila · Cadillac', category: 'RESTAURANTES · GESTÃO DE FILAS', intro: 'Da recepção ao celular do cliente.', description: 'Gestão de filas para o Cadillac Burger: o painel da recepção organiza quem está aguardando e quem já foi chamado, com filtros por salão. Pelo celular, o cliente entra na fila via QR Code e acompanha sua posição e a estimativa de espera. Explore a demonstração para conhecer os fluxos.', color: '#781f28', tint: '#eee6df', webImage: 'assets/fila-host.webp', mobileImage: 'assets/fila-client.webp', demoUrl: 'https://fila-cadillac-prototipos.vercel.app/' },
  { id: 'cadillac', label: 'Delivery', name: 'Cadillac Delivery', category: 'RESTAURANTES · PEDIDOS E DELIVERY', intro: 'Do cardápio à entrega, uma experiência conectada.', description: 'O protótipo reúne o aplicativo do cliente, com cardápio e fluxo de pedidos, e o painel operacional da equipe. O quadro organiza pedidos entre aguardando aceite, em preparo, pronto e saiu para entrega. Alterne entre Cliente, Board e Admin para explorar as experiências.', color: '#813427', tint: '#efe3d8', webImage: 'assets/cadillac-web.webp', mobileImage: 'assets/cadillac-mobile.webp', demoUrl: 'https://cadillac-prototipos.vercel.app/' },
  { id: 'apetito', name: 'Appetito', category: 'RESTAURANTES · ATENDIMENTO NA MAQUININHA', intro: 'Comandas na palma da mão.', description: 'Experimente a interface do Appetito na maquininha: consulte comandas abertas, mesas, itens e valores. A demonstração permite navegar pelo atendimento e conhecer a experiência em um terminal de pagamento, com dados ilustrativos.', color: '#c44b12', tint: '#f1e5da', webImage: null, mobileImage: 'assets/appetito-device.webp', presentation: 'terminal', demoUrl: 'https://appetito-maquininha-prototipo.vercel.app/#/mesa', instagramUrl: 'https://www.instagram.com/appetito.app/', instagramHandle: '@appetito.app' },
  { id: 'karavana', name: 'Karavana', category: 'TURISMO · VIAGENS E PASSAGEIROS', intro: 'Cada viagem organizada em um só lugar.', description: 'Protótipo para organizar excursões, viagens e passageiros. Conheça os painéis da empresa, as informações de frota, a ocupação das viagens e os fluxos mobile e desktop. A demonstração também oferece experiências para passageiro e operador.', color: '#8d7110', tint: '#f0edda', webImage: 'assets/karavana-web.webp', mobileImage: 'assets/karavana-mobile.webp', demoUrl: 'https://karavana-prototipos.vercel.app/?tab=prototype&audience=organizer&surface=mobile' },
  { id: 'almanutri', name: 'AlMaNutri', category: 'NUTRIÇÃO · CONSULTÓRIO E PACIENTE', intro: 'O cuidado continua além da consulta.', description: 'Conheça o painel do nutricionista e as experiências mobile do paciente. O protótipo apresenta agenda, pacientes, anamnese e plano alimentar, além de acompanhamento de consultas e do plano no aplicativo. As telas usam dados demonstrativos.', color: '#2c843c', tint: '#e2ecdf', webImage: 'assets/alma-web.webp', mobileImage: 'assets/alma-mobile.webp', demoUrl: 'https://prototiposhtml.vercel.app/' }
];

// Artes de apresentação fornecidas pela equipe em “Artes Stack” no Notion.
// Arquivos sem perda; as capturas anteriores ficam apenas como referência de origem.
{
  const artworks = {
    fila: { file: 'fila', alt: 'Ilustração de uma recepcionista com o painel de filas do Cadillac e o acompanhamento pelo celular.' },
    cadillac: { file: 'delivery', portrait: true, alt: 'Ilustração de um entregador de bicicleta levando um pedido, com a frase Seu pedido tá voando.' },
    apetito: { file: 'appetito', alt: 'Ilustração de um garçom com as comandas do Appetito nas interfaces web e mobile.' },
    karavana: { file: 'karavana', alt: 'Ilustração de uma viajante com as rotas e os painéis de viagens do Karavana.' },
    almanutri: { file: 'almanutri', alt: 'Ilustração de uma nutricionista com o painel de consultas e o aplicativo do paciente AlMaNutri.' }
  };
  window.STACK_PROJECTS.forEach(project => {
    const artwork = artworks[project.id];
    project.artwork = {
      desktop: `assets/products/${artwork.file}-${artwork.portrait ? 'portrait' : 'landscape'}-original.webp`,
      mobile: `assets/products/${artwork.file}-portrait-original.webp`,
      portrait: Boolean(artwork.portrait),
      alt: artwork.alt
    };
  });
}
