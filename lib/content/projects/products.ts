import type { Project } from "@/types/content";

export const projects: Project[] = [
  // ───────────────────────────────────────────── Menu Karibu
  {
    slug: "karibu-menu",
    name: "Menu Karibu",
    tagline: {
      pt: "Catálogo digital com um QR Code e um link, em português, inglês e francês: pedidos pelo WhatsApp ou pela plataforma, vendas ao balcão e fluxo de caixa no painel do dono.",
      en: "A digital catalogue behind one QR code and one link, in Portuguese, English and French: orders via WhatsApp or the platform, counter sales and cash flow in the owner's dashboard.",
    },
    period: "2026",
    status: "production",
    categories: ["hospitality", "saas"],
    tech: ["Laravel", "PHP", "MySQL", "React", "Tailwind CSS", "Vite", "Docker"],
    role: {
      pt: "Líder técnico e co-criador do produto",
      en: "Technical lead and product co-creator",
    },
    authorship: "main",
    problem: {
      pt: "Restaurantes, padarias, lojas e hotéis em Moçambique reimprimem a carta sempre que muda um preço, recebem pedidos soltos no WhatsApp e não sabem quanto venderam no dia. As soluções estrangeiras assumem pagamento por cartão, uma só língua e uma só moeda, e cortam o serviço quando a mensalidade falha.",
      en: "Restaurants, bakeries, shops and hotels in Mozambique reprint the menu every time a price changes, take scattered orders on WhatsApp and do not know how much they sold that day. Foreign tools assume card payments, one language and one currency, and cut the service when a subscription payment fails.",
    },
    solution: {
      pt: "Cada negócio tem um catálogo com link curto (por exemplo menukaribu.com/pao-caseiro) e um só QR Code, que abre depressa mesmo com internet lenta. O cliente vê, junta ao carrinho e pede em três toques, para levantar ou receber em casa, pelo WhatsApp ou pela plataforma, e acompanha o pedido (recebido, em preparação, pronto, entregue). O painel, no computador ou no telemóvel como uma app, junta pedidos, vendas ao balcão, catálogo, equipa, visitas e fluxo de caixa. Produto co-detido, refeito por completo na versão 2.0 (Outubro de 2026).",
      en: "Each business gets a catalogue with a short link (for example menukaribu.com/pao-caseiro) and a single QR code that opens quickly even on slow connections. Customers browse, add to cart and order in three taps, for pickup or delivery, via WhatsApp or the platform, and follow the order (received, preparing, ready, delivered). The dashboard, on a computer or on the phone as an app, brings together orders, counter sales, catalogue, team, visits and cash flow. A co-owned product, fully rebuilt in version 2.0 (October 2026).",
    },
    decisions: [
      {
        title: {
          pt: "Um catálogo que nunca fecha",
          en: "A catalogue that never closes",
        },
        body: {
          pt: "O plano gratuito (Mahala) e uma licença que expira não desligam o catálogo: mostram até 5 produtos e um aviso discreto. Um QR morto na mesa prejudica o dono à frente dos clientes e torna a cobrança mais difícil, não mais fácil.",
          en: "The free plan (Mahala) and an expired licence do not switch the catalogue off: it shows up to 5 products and a discreet notice. A dead QR code on the table hurts the owner in front of customers and makes collecting payment harder, not easier.",
        },
      },
      {
        title: {
          pt: "O WhatsApp como canal, não como concorrente",
          en: "WhatsApp as a channel, not a competitor",
        },
        body: {
          pt: "Os clientes já pedem pelo WhatsApp, por isso o pedido pode seguir por lá, na língua do cliente, com os artigos e o total, e fica registado uma só vez no painel com a etiqueta do canal. O negócio escolhe os canais que usa ou deixa o catálogo só para consulta.",
          en: "Customers already order on WhatsApp, so the order can go there, in the customer's language, with the items and total, and is recorded once in the dashboard with a channel tag. Each business picks the channels it uses or keeps the catalogue view-only.",
        },
      },
      {
        title: {
          pt: "Pronto para vender fora de Moçambique",
          en: "Ready to sell beyond Mozambique",
        },
        body: {
          pt: "País e fuso por negócio, carteiras móveis de cada país (M-Pesa e e-Mola em Moçambique, MTN MoMo e Moov Money no Benim), preços em metical, rand, dólar ou franco CFA, com um valor aproximado noutra moeda ao lado, e painel e catálogo em português, inglês e francês.",
          en: "Country and time zone per business, each country's mobile wallets (M-Pesa and e-Mola in Mozambique, MTN MoMo and Moov Money in Benin), prices in metical, rand, dollar or CFA franc, with an approximate value in a second currency alongside, and dashboard and catalogue in Portuguese, English and French.",
        },
      },
      {
        title: {
          pt: "Pagamentos onde o online não chega",
          en: "Payments where online does not reach",
        },
        body: {
          pt: "O plano paga-se por M-Pesa, e-Mola, cartão, depósito com comprovativo ou ao embaixador local, e a licença activa quando a equipa confirma. Um programa de embaixadores, com comissões por níveis, leva o produto a outras cidades e países.",
          en: "Plans can be paid by M-Pesa, e-Mola, card, bank deposit with proof, or to a local ambassador, and the licence activates once the team confirms. An ambassador programme with tiered commissions takes the product to other cities and countries.",
        },
      },
      {
        title: {
          pt: "Equipa com perfis e vários estabelecimentos",
          en: "Team roles and multiple outlets",
        },
        body: {
          pt: "Dono, gestor e colaborador: o gestor cuida só do seu estabelecimento e o colaborador atende pedidos e regista vendas. O plano Business junta vários estabelecimentos numa conta, e acrescentar um paga só a diferença do período.",
          en: "Owner, manager and staff: managers look after their own outlet only, and staff handle orders and record sales. The Business plan brings several outlets under one account, and adding one costs only the difference for the period.",
        },
      },
    ],
    results: [
      {
        value: "26",
        label: { pt: "versões publicadas entre 23 Out e 18 Dez 2026 (2.0.0 a 2.24.0)", en: "releases shipped between 23 Oct and 18 Dec 2026 (2.0.0 to 2.24.0)" },
        source: { pt: "changelog do Menu Karibu", en: "Menu Karibu changelog" },
      },
      {
        value: "3",
        label: { pt: "línguas no painel e no catálogo: português, inglês e francês", en: "languages in the dashboard and catalogue: Portuguese, English and French" },
        source: { pt: "changelog do Menu Karibu (2.2.0, 2.3.0)", en: "Menu Karibu changelog (2.2.0, 2.3.0)" },
      },
      {
        value: "4",
        label: { pt: "moedas: metical, rand, dólar e franco CFA", en: "currencies: metical, rand, dollar and CFA franc" },
        source: { pt: "changelog do Menu Karibu (2.2.0)", en: "Menu Karibu changelog (2.2.0)" },
      },
      {
        value: "5",
        label: { pt: "planos, do Mahala gratuito ao Business com vários estabelecimentos", en: "plans, from the free Mahala to Business with several outlets" },
        source: { pt: "changelog do Menu Karibu (2.1.0, 2.20.0)", en: "Menu Karibu changelog (2.1.0, 2.20.0)" },
      },
    ],
    learnings: {
      pt: "Num mercado onde o pagamento é muitas vezes manual, a regra certa foi degradar o serviço com suavidade em vez de o cortar. E encaixar no que as pessoas já usam, como o WhatsApp e as carteiras móveis, vale mais do que pedir-lhes que mudem de hábito.",
      en: "In a market where payment is often manual, the right rule was to degrade the service gently instead of cutting it. And fitting into what people already use, such as WhatsApp and mobile wallets, is worth more than asking them to change their habits.",
    },
    sdgs: [
      {
        goal: 8,
        primary: true,
        contribution: {
          pt: "Catálogo digital, pedidos, vendas ao balcão e fluxo de caixa dão a pequenos negócios ferramentas que antes só existiam em soluções estrangeiras caras, com um plano gratuito para começar.",
          en: "A digital catalogue, orders, counter sales and cash flow give small businesses tools that used to exist only in expensive foreign products, with a free plan to start.",
        },
      },
    ],
    images: [
      {
        src: "/work/karibu-menu/01.webp",
        alt: {
          pt: "Página inicial do Menu Karibu: \"O Seu Catálogo Digital de Boas-Vindas\", com um cartão de catálogo com QR Code e as três línguas",
          en: "Menu Karibu home page: \"Your Digital Welcome Catalogue\", with a catalogue card showing a QR code and the three languages",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/karibu-menu/02.webp",
        alt: {
          pt: "Exemplo: catálogo da TECAP, insumos e equipamentos agro-pecuários em Maputo",
          en: "Example: TECAP catalogue, agricultural inputs and equipment in Maputo",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/karibu-menu/03.webp",
        alt: {
          pt: "Exemplo: catálogo da Padaria Pão Caseiro, em Lichinga",
          en: "Example: Pão Caseiro bakery catalogue, in Lichinga",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/karibu-menu/04.webp",
        alt: {
          pt: "Exemplo: menu do Restaurante Ouriço, na Praia dos Biques, Beira",
          en: "Example: Restaurante Ouriço menu, at Praia dos Biques, Beira",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/karibu-menu/05.webp",
        alt: {
          pt: "Exemplo: catálogo de demonstração do Garden Hotel, em Nhamatanda, com quartos, salas e próximos eventos",
          en: "Example: Garden Hotel demo catalogue, in Nhamatanda, with rooms, venues and upcoming events",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/karibu-menu/06.webp",
        alt: {
          pt: "Exemplo: catálogo da Nedson's S.A, cordas e acessórios para músicos em Maputo, com promoções",
          en: "Example: Nedson's S.A catalogue, strings and accessories for musicians in Maputo, with promotions",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "Menu Karibu", en: "Menu Karibu" }, href: "https://menukaribu.com" },
      { label: { pt: "Exemplo: TECAP (agro-pecuária, Maputo)", en: "Example: TECAP (agribusiness supplies, Maputo)" }, href: "https://menukaribu.com/tecap" },
      { label: { pt: "Exemplo: Pão Caseiro (padaria, Lichinga)", en: "Example: Pão Caseiro (bakery, Lichinga)" }, href: "https://menukaribu.com/pao-caseiro" },
      { label: { pt: "Exemplo: Nedson's S.A (loja de música, Maputo)", en: "Example: Nedson's S.A (music shop, Maputo)" }, href: "https://menukaribu.com/nedsons" },
      { label: { pt: "Exemplo: Restaurante Ouriço (Beira)", en: "Example: Restaurante Ouriço (Beira)" }, href: "https://menukaribu.com/ourico" },
      { label: { pt: "Exemplo: Garden Hotel (demonstração, Nhamatanda)", en: "Example: Garden Hotel (demo, Nhamatanda)" }, href: "https://menukaribu.com/garden-hotel-demo" },
    ],
    order: 3.5,
  },

  // ───────────────────────────────────────────── Manna Software (archived)
  {
    slug: "manna-software",
    name: "Manna Software",
    tagline: {
      pt: "Sistema para restaurantes: cardápio digital, pedidos por mesa via QR Code, promoções e gestão multi-restaurante. Arquivado em Fevereiro de 2026.",
      en: "Restaurant system: digital menu, per-table QR ordering, promotions and multi-restaurant management. Archived in February 2026.",
    },
    period: "2025–2026",
    status: "archived",
    categories: ["hospitality", "saas"],
    tech: ["Laravel", "PHP", "MySQL"],
    role: {
      pt: "Líder técnico e co-criador do produto",
      en: "Technical lead and product co-creator",
    },
    authorship: "main",
    problem: {
      pt: "Restaurantes precisavam de actualizar a carta sem a reimprimir e de acompanhar os pedidos de cada mesa, sem soluções pensadas para o mercado moçambicano.",
      en: "Restaurants needed to update the menu without reprinting it and to follow each table's orders, without tools designed for the Mozambican market.",
    },
    solution: {
      pt: "Plataforma com cardápio digital, gestão de conteúdos e promoções, pedidos por mesa via QR Code com acompanhamento do estado em tempo real, e administração de vários restaurantes. Liderança da equipa de desenvolvimento, definição do roadmap e validação da arquitectura. O projecto foi arquivado em Fevereiro de 2026.",
      en: "A platform with a digital menu, content and promotion management, per-table QR ordering with real-time status tracking, and multi-restaurant administration. Led the development team, set the roadmap and validated the technical approach. The project was archived in February 2026.",
    },
    decisions: [
      {
        title: { pt: "Um QR Code por mesa", en: "One QR code per table" },
        body: {
          pt: "Cada mesa tem o seu QR Code, por isso o pedido chega à cozinha já associado à mesa e o cliente acompanha o estado no telemóvel.",
          en: "Each table has its own QR code, so the order reaches the kitchen already tied to the table and the customer follows its status on their phone.",
        },
      },
    ],
    results: [
      {
        value: "04/2025 – 02/2026",
        label: { pt: "período do projecto, até ser arquivado", en: "project period, until it was archived" },
        source: { pt: "Edson (Out 2026)", en: "Edson (Oct 2026)" },
      },
    ],
    sdgs: [
      {
        goal: 8,
        contribution: {
          pt: "Ferramentas digitais para pequenos restaurantes gerirem a carta e os pedidos sem custos de impressão.",
          en: "Digital tools for small restaurants to manage their menu and orders without printing costs.",
        },
      },
    ],
    images: [
      {
        src: "/work/manna-software/01.webp",
        alt: {
          pt: "Estado do pedido no telemóvel do cliente: \"Em preparo\", mesa, hora, tempo estimado de preparo e selector PT/EN",
          en: "Order status on the customer's phone: \"Preparing\", table, time, estimated preparation time and PT/EN selector",
        },
        width: 862,
        height: 1766,
        device: "mobile",
      },
      {
        src: "/work/manna-software/02.webp",
        alt: {
          pt: "Detalhe do pedido no telemóvel com número, mesa, pratos, quantidades e preços em meticais",
          en: "Order detail on a phone with order number, table, dishes, quantities and prices in meticais",
        },
        width: 980,
        height: 1814,
        device: "mobile",
      },
      {
        src: "/work/manna-software/03.webp",
        alt: {
          pt: "Cartão de pedido \"Em preparo\" com pratos locais, observações (\"sem sal\") e total em meticais",
          en: "\"Preparing\" order card with local dishes, notes (\"no salt\") and total in meticais",
        },
        width: 1240,
        height: 1258,
        device: "desktop",
      },
      {
        src: "/work/manna-software/04.webp",
        alt: {
          pt: "Cartão de pedido com o estado \"Entregue\" e a lista de itens",
          en: "Order card with the \"Delivered\" status and the item list",
        },
        width: 1252,
        height: 1294,
        device: "desktop",
      },
      {
        src: "/work/manna-software/05.webp",
        alt: {
          pt: "Cartão de pedido com o estado \"Pronto\" e o total",
          en: "Order card with the \"Ready\" status and the total",
        },
        width: 1284,
        height: 922,
        device: "desktop",
      },
      {
        src: "/work/manna-software/06.webp",
        alt: {
          pt: "Cartão de pedido com o estado \"Recebido\" antes de a cozinha o aceitar",
          en: "Order card with the \"Received\" status before the kitchen accepts it",
        },
        width: 1290,
        height: 1058,
        device: "desktop",
      },
    ],
    links: [],
    // Not next to karibu-menu, so the prev/next links do not pair them.
    order: 75.5,
  },

  // ───────────────────────────────────────────── MyGym / FF Gym
  {
    slug: "mygym",
    name: "MyGym (FF Gym)",
    tagline: {
      pt: "Gestão de membros, mensalidades, pagamentos e check-in por QR Code para um ginásio na Beira.",
      en: "Member, subscription, payment and QR check-in management for a gym in Beira.",
    },
    period: "2025–2026",
    status: "development",
    categories: ["hospitality"],
    tech: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    role: {
      pt: "Programador (projecto individual)",
      en: "Developer (solo project)",
    },
    authorship: "lead",
    client: "FF Gym",
    problem: {
      pt: "O ginásio geria membros e pagamentos à mão. Era difícil saber quem estava em dívida, controlar a assiduidade e fechar o mês.",
      en: "The gym managed members and payments by hand. It was hard to know who owed money, track attendance and close the month.",
    },
    solution: {
      pt: "Aplicação web com membros, planos em meticais, pagamentos (M-Pesa, e-Mola, mKesh, dinheiro, transferência), check-in por QR Code, avisos de vencimento e relatórios exportáveis em Excel e PDF. Chegou-se aqui depois de quatro versões em cerca de três meses.",
      en: "Web app with members, plans priced in meticais, payments (M-Pesa, e-Mola, mKesh, cash, transfer), QR check-in, expiry reminders and reports exported to Excel and PDF. It came after four versions in about three months.",
    },
    decisions: [
      {
        title: {
          pt: "Quatro tentativas até uma solução única",
          en: "Four attempts before settling on one approach",
        },
        body: {
          pt: "Foram testadas quatro abordagens, com uma comparação escrita entre aplicação móvel e web. Uma só aplicação web foi o que permitiu entregar: o essencial (acesso, membros, check-in, painel) ficou pronto num dia.",
          en: "Four approaches were tried, with a written comparison between a mobile and a web app. A single web app is what made delivery possible: the essentials (sign-in, members, check-in, dashboard) were built in one day.",
        },
      },
      {
        title: {
          pt: "Meios de pagamento locais desde o início",
          en: "Local payment methods from the start",
        },
        body: {
          pt: "O sistema conhece M-Pesa, e-Mola, mKesh, dinheiro, transferência e cartão, e os pacotes reais do ginásio (inscrição, mensal, estudante, semanal). Os relatórios somam por meio de pagamento sem ninguém escrever à mão.",
          en: "The system knows M-Pesa, e-Mola, mKesh, cash, transfer and card, plus the gym's real packages (registration, monthly, student, weekly). Reports total by payment method with nobody typing it in.",
        },
      },
      {
        title: {
          pt: "Check-out automático",
          en: "Automatic check-out",
        },
        body: {
          pt: "Os membros raramente fazem check-out. O sistema fecha sozinho as entradas abertas há mais de 4 horas, ou no fim do dia, para que as estatísticas de assiduidade façam sentido.",
          en: "Members rarely check out. The system closes entries left open for more than 4 hours, or at the end of the day, so attendance statistics make sense.",
        },
      },
      {
        title: {
          pt: "Estado do membro calculado, não escrito à mão",
          en: "Member status computed, not typed in",
        },
        body: {
          pt: "Activo, inactivo, suspenso ou irregular é calculado a partir das mensalidades e mostrado a cores nos relatórios, com avisos de vencimento gerados todos os dias.",
          en: "Active, inactive, suspended or irregular is worked out from subscriptions and shown in colour in reports, with expiry reminders created every day.",
        },
      },
    ],
    results: [],
    learnings: {
      pt: "Mudar de abordagem três vezes custou semanas. A lição foi escrever a comparação antes de começar e escolher a opção que deixa entregar o MVP mais cedo, deixando a app móvel para depois.",
      en: "Switching approach three times cost weeks. The lesson was to write the comparison before starting and pick the option that ships the MVP soonest, leaving the mobile app for later.",
    },
    sdgs: [
      {
        goal: 8,
        primary: true,
        contribution: {
          pt: "Membros, mensalidades e check-in por QR substituem cadernos e folhas de cálculo num pequeno ginásio, com relatórios e meios de pagamento locais (M-Pesa, e-Mola, mKesh).",
          en: "Members, subscriptions and QR check-in replace notebooks and spreadsheets at a small gym, with reports and local payment methods (M-Pesa, e-Mola, mKesh).",
        },
      },
    ],
    images: [
      {
        src: "/work/mygym/01.webp",
        alt: {
          pt: "Ecrã de entrada do MyGym com email e senha",
          en: "MyGym sign-in screen with email and password",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/mygym/02.webp",
        alt: {
          pt: "Ecrã de entrada do MyGym no telemóvel",
          en: "MyGym sign-in screen on a phone",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [],
    order: 72,
  },

  // ───────────────────────────────────────────── Hospitality networks
  {
    slug: "hospitality-networks",
    name: { pt: "Redes Wi-Fi para hotelaria", en: "Wi-Fi networks for hotels" },
    tagline: {
      pt: "Internet por satélite, repetidores e Wi-Fi gerido à distância para cobrir hotéis inteiros.",
      en: "Satellite internet, repeaters and remotely managed Wi-Fi to cover whole hotels.",
    },
    period: "2024–2025",
    status: "production",
    categories: ["hospitality"],
    tech: ["Networking"],
    role: {
      pt: "Consultor técnico (instalação, configuração e manutenção)",
      en: "Technical consultant (installation, configuration and maintenance)",
    },
    authorship: "consulting",
    partners: ["Bella Villa", "Garden Hotel", "Hotel Ananga"],
    problem: {
      pt: "Hotéis fora das cidades têm vários blocos espalhados, pouca ou nenhuma fibra e Wi-Fi que só chega à recepção. Hóspedes, salas de conferência e piscina partilhavam a mesma rede sem controlo.",
      en: "Hotels outside the cities have several spread-out blocks, little or no fibre, and Wi-Fi that only reaches the reception. Guests, conference rooms and the pool shared one uncontrolled network.",
    },
    solution: {
      pt: "Internet por satélite como ligação principal, um equipamento central na recepção e repetidores sem fios por bloco, com pontos de acesso no exterior e na piscina. Redes separadas por zona (hóspedes, quartos, conferência, piscina) e gestão remota pela cloud, que permite ver clientes e tráfego e resolver falhas sem deslocação.",
      en: "Satellite internet as the main connection, a central device at reception and wireless repeaters per block, with access points outdoors and at the pool. Separate networks per zone (guests, rooms, conference, pool) and remote management through the cloud, which shows clients and traffic and allows fixing issues without a site visit.",
    },
    decisions: [
      {
        title: {
          pt: "Repetidores sem fios entre blocos em vez de cabo",
          en: "Wireless repeaters between blocks instead of cable",
        },
        body: {
          pt: "Passar cabo entre blocos separados por jardins e caminhos era caro e lento. Repetidores ligados em cadeia a partir da recepção cobrem cada bloco e podem ser trocados um a um.",
          en: "Running cable between blocks separated by gardens and paths was costly and slow. Repeaters chained from reception cover each block and can be replaced one at a time.",
        },
      },
      {
        title: {
          pt: "Uma rede por zona",
          en: "One network per zone",
        },
        body: {
          pt: "Separar hóspedes, quartos, conferência e piscina mostra onde está o tráfego e permite limitar uma zona sem afectar as outras.",
          en: "Separating guests, rooms, conference and pool shows where the traffic is and allows limiting one zone without affecting the others.",
        },
      },
      {
        title: {
          pt: "Gestão à distância",
          en: "Remote management",
        },
        body: {
          pt: "Os hotéis ficam a horas de estrada. Com gestão na cloud, a rede, os clientes e o tráfego ficam visíveis de qualquer lugar e muitas falhas resolvem-se sem viagem.",
          en: "The hotels are hours away by road. With cloud management, the network, clients and traffic are visible from anywhere and many issues are fixed without a trip.",
        },
      },
    ],
    results: [
      {
        value: "1 + 7",
        label: {
          pt: "equipamento central e repetidores instalados na Bella Villa",
          en: "central device and repeaters installed at Bella Villa",
        },
        source: {
          pt: "relatório de instalação nos hotéis",
          en: "hotel installation report",
        },
      },
      {
        value: "709",
        label: {
          pt: "dispositivos ligados ao Wi-Fi do Garden Hotel numa semana",
          en: "devices connected to the Garden Hotel Wi-Fi in one week",
        },
        source: {
          pt: "painel Ruijie Cloud, 12–18 Mai 2025",
          en: "Ruijie Cloud dashboard, 12–18 May 2025",
        },
      },
    ],
    sdgs: [
      {
        goal: 9,
        primary: true,
        contribution: {
          pt: "A internet por satélite e as redes Wi-Fi geridas à distância levam conectividade a hotéis fora das cidades, onde a fibra não chega.",
          en: "Satellite internet and remotely managed Wi-Fi bring connectivity to hotels outside the cities, where fibre does not reach.",
        },
      },
    ],
    images: [
      {
        src: "/work/hospitality-networks/01.webp",
        alt: {
          pt: "Painel de gestão do Garden Hotel com clientes, tráfego de 7 dias e ranking por rede",
          en: "Garden Hotel management dashboard with clients, 7-day traffic and ranking by network",
        },
        width: 1600,
        height: 982,
        device: "desktop",
      },
      {
        src: "/work/hospitality-networks/02.webp",
        alt: {
          pt: "Mapa da rede da Bella Villa: equipamento central na recepção e repetidores em cadeia por bloco, piscina e exterior",
          en: "Bella Villa network map: central device at reception and chained repeaters per block, pool and outdoors",
        },
        width: 758,
        height: 1558,
        device: "desktop",
      },
      {
        src: "/work/hospitality-networks/03.webp",
        alt: {
          pt: "Mapa do Garden Hotel com a posição dos pontos de acesso por bloco e a ligação por satélite na recepção",
          en: "Garden Hotel map with access point positions per block and the satellite connection at reception",
        },
        width: 1600,
        height: 612,
        device: "desktop",
      },
      {
        src: "/work/hospitality-networks/04.webp",
        alt: {
          pt: "Mapa de pontos de acesso de um hotel: restaurante, conferência, cozinha, piscina e tendas",
          en: "Hotel access point map: restaurant, conference, kitchen, pool and tents",
        },
        width: 1032,
        height: 1272,
        device: "desktop",
      },
    ],
    links: [],
    order: 73,
  },

  // ───────────────────────────────────────────── edsonfrancisco.site
  {
    slug: "edsonfrancisco-site",
    name: "edsonfrancisco.site",
    tagline: {
      pt: "Página pessoal bilingue e escura que encaminha cada visitante para o portfólio, o CV ou uma reunião.",
      en: "Bilingual, dark personal page that sends each visitor to the portfolio, the CV or a meeting.",
    },
    period: "2026",
    status: "production",
    categories: [],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    role: { pt: "Autor (produto, design e código)", en: "Author (product, design and code)" },
    authorship: "lead",
    problem: {
      pt: "Parceiros, clientes e programadores chegavam por links diferentes e encontravam páginas diferentes. Faltava um ponto de entrada curto que dissesse quem é o Edson e para onde ir a seguir.",
      en: "Partners, clients and developers arrived through different links and found different pages. There was no short entry point saying who Edson is and where to go next.",
    },
    solution: {
      pt: "Uma página única, escura por omissão, em português e inglês, com perfil, disponibilidade, cartões para portfólio, CV e agenda, foco actual e vídeos. Foi feita em seis etapas documentadas, com agentes de IA a ajudar.",
      en: "A single page, dark by default, in Portuguese and English, with profile, availability, cards for portfolio, CV and scheduling, current focus and videos. It was built in six documented stages, with AI agents helping.",
    },
    decisions: [
      {
        title: {
          pt: "Só modo escuro na primeira versão",
          en: "Dark only in the first version",
        },
        body: {
          pt: "Lançar só o tema escuro reduziu o trabalho de design; o modo claro pode ser acrescentado mais tarde sem refazer a página.",
          en: "Shipping only the dark theme cut design work; light mode can be added later without redoing the page.",
        },
      },
      {
        title: {
          pt: "Carregamento rápido e sem dependências externas",
          en: "Fast loading with no external dependencies",
        },
        body: {
          pt: "Os tipos de letra são servidos pelo próprio site, sem pedidos a terceiros e sem a página \"saltar\" ao carregar.",
          en: "Fonts are served by the site itself, with no third-party requests and no page jumping as it loads.",
        },
      },
    ],
    results: [],
    images: [
      {
        src: "/work/edsonfrancisco-site/01.webp",
        alt: {
          pt: "Página inicial escura com nome, título, selector PT/EN e cartões para portfólio, CV e reunião",
          en: "Dark home page with name, title, PT/EN selector and cards for portfolio, CV and meeting",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/edsonfrancisco-site/02.webp",
        alt: {
          pt: "A mesma página no telemóvel, numa só coluna",
          en: "The same page on a phone, in a single column",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "Ver o site", en: "Visit the site" }, href: "https://www.edsonfrancisco.site" },
    ],
    order: 74,
  },

  // ───────────────────────────────────────────── Casa Msika
  {
    slug: "casa-msika",
    name: "Casa Msika Lodge",
    tagline: {
      pt: "Website para um lodge de natureza, pesca e descanso em Manica.",
      en: "Website for a nature, fishing and rest-camp lodge in Manica.",
    },
    period: "2022",
    status: "production",
    categories: ["hospitality"],
    tech: ["WordPress"],
    role: {
      pt: "Product Owner e implementação do website",
      en: "Product owner and website implementation",
    },
    authorship: "lead",
    client: "Casa Msika Lodge",
    problem: {
      pt: "O lodge precisava de uma presença online que mostrasse a reserva natural e o acampamento e que levasse os visitantes a contactar para reservar.",
      en: "The lodge needed an online presence that showed the nature reserve and camp and led visitors to get in touch to book.",
    },
    solution: {
      pt: "Website com imagem de fundo grande, apresentação do lodge e páginas Sobre e Contacto.",
      en: "Website with a large hero image, lodge presentation, and About and Contact pages.",
    },
    decisions: [
      {
        title: {
          pt: "Construtor visual em vez de código à medida",
          en: "Visual builder instead of custom code",
        },
        body: {
          pt: "Um site de apresentação muda sobretudo em textos e fotografias. Um construtor visual deixa o cliente fazer essas mudanças sozinho, sem depender de um programador.",
          en: "A brochure site mostly changes in text and photos. A visual builder lets the client make those changes alone, without depending on a developer.",
        },
      },
    ],
    results: [],
    images: [
      {
        src: "/work/casa-msika/01.webp",
        alt: {
          pt: "Página inicial no telemóvel com o logótipo do lodge e o título \"Private conservancy, fishing and rest camp\"",
          en: "Home page on a phone with the lodge logo and the heading \"Private conservancy, fishing and rest camp\"",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/casa-msika/02.webp",
        alt: {
          pt: "Página inicial no computador com menu, contactos no topo e secção de boas-vindas",
          en: "Home page on desktop with menu, contact details at the top and welcome section",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
    ],
    links: [{ label: { pt: "Ver o site", en: "Visit the site" }, href: "https://casamsika.com" }],
    order: 75,
  },

  // ───────────────────────────────────────────── GitHub Actions template
  {
    slug: "github-actions-template",
    name: "GitHub Actions Template",
    tagline: {
      pt: "Modelos prontos para testar e publicar software automaticamente, com menos trabalho repetido em cada projecto.",
      en: "Ready-made templates to test and publish software automatically, with less repeated work on each project.",
    },
    period: "2024",
    status: "archived",
    categories: ["reliability"],
    tech: ["GitHub Actions", "PHP", "Laravel"],
    role: { pt: "Autor", en: "Author" },
    authorship: "lead",
    problem: {
      pt: "Cada novo projecto começava com um processo de testes e publicação copiado de outro e ajustado à pressa. Os passos variavam de projecto para projecto.",
      en: "Every new project started with a testing and publishing process copied from another one and adjusted in a hurry. The steps varied from project to project.",
    },
    solution: {
      pt: "Cinco modelos prontos a copiar, para diferentes tipos de projecto: aplicações web, serviços e sites estáticos, incluindo publicação automática num servidor próprio.",
      en: "Five ready-to-copy templates for different kinds of project: web applications, services and static sites, including automatic publishing to your own server.",
    },
    decisions: [
      {
        title: {
          pt: "Publicar só depois de os testes passarem",
          en: "Publish only after tests pass",
        },
        body: {
          pt: "A publicação só começa se os testes passarem, por isso código com erros não chega ao servidor.",
          en: "Publishing only starts if the tests pass, so broken code never reaches the server.",
        },
      },
      {
        title: {
          pt: "Permissões mínimas",
          en: "Least privilege",
        },
        body: {
          pt: "Cada modelo pede só as permissões de que precisa e evita duas publicações ao mesmo tempo.",
          en: "Each template asks only for the permissions it needs and avoids two publications at the same time.",
        },
      },
      {
        title: {
          pt: "Credenciais nunca escritas nos modelos",
          en: "Credentials never written into the templates",
        },
        body: {
          pt: "Os dados de acesso ao servidor ficam guardados à parte, em cofre do repositório; os modelos não têm nenhum valor secreto.",
          en: "Server access details are kept separately in the repository's secure store; the templates contain no secret value.",
        },
      },
    ],
    results: [
      {
        value: "5",
        label: { pt: "modelos reutilizáveis", en: "reusable templates" },
        source: {
          pt: "ficheiros .yml, repositório GitHub-Actions-Template",
          en: ".yml files, GitHub-Actions-Template repository",
        },
      },
    ],
    images: [],
    links: [
      {
        label: { pt: "Repositório no GitHub", en: "GitHub repository" },
        href: "https://github.com/Edsonjorgef1/GitHub-Actions-Template",
      },
    ],
    order: 76,
  },

  // ───────────────────────────────────────────── SiteHealth
  {
    slug: "sitehealth",
    name: "SiteHealth",
    tagline: {
      pt: "Scripts que verificam a integridade de sites WordPress num servidor e repõem o último backup.",
      en: "Scripts that check the integrity of WordPress sites on a server and restore the latest backup.",
    },
    period: "2022",
    status: "prototype",
    categories: ["reliability"],
    tech: ["Bash", "WordPress"],
    role: { pt: "Autor (ferramenta interna)", en: "Author (internal tool)" },
    authorship: "lead",
    problem: {
      pt: "Vários sites WordPress de clientes no mesmo servidor partilhado podiam ser comprometidos por malware. Detectar e repor cada um à mão era lento.",
      en: "Several client WordPress sites on the same shared server could be compromised by malware. Detecting and restoring each one by hand was slow.",
    },
    solution: {
      pt: "Um colega escreveu o primeiro rascunho para um só site; o Edson transformou-o num conjunto de scripts para vários sites. Um script verifica se os ficheiros do WordPress foram alterados; outro, pensado para correr sozinho, regista cada falha, escolhe o backup certo e repõe o site. É um protótipo: ainda faltava testar no servidor.",
      en: "A colleague wrote the first draft for a single site; Edson turned it into a set of scripts for many sites. One script checks whether WordPress files were tampered with; another, meant to run on its own, logs each failure, picks the right backup and restores the site. It is a prototype: it still had to be tested on the server.",
    },
    decisions: [
      {
        title: {
          pt: "Comparar com a versão oficial em vez de antivírus",
          en: "Compare with the official version instead of antivirus",
        },
        body: {
          pt: "Os ficheiros do site são comparados com os publicados pelo WordPress. É rápido, não precisa de listas de malware e dá uma resposta clara: saudável ou não.",
          en: "Site files are compared with those published by WordPress. It is fast, needs no malware lists and gives a clear answer: healthy or not.",
        },
      },
      {
        title: {
          pt: "Backup mais recente que ainda existe",
          en: "Latest backup that still exists",
        },
        body: {
          pt: "O script segue a rotação de backups do servidor (diário, semanal) para repor o mais recente disponível.",
          en: "The script follows the server's backup rotation (daily, weekly) to restore the most recent one available.",
        },
      },
      {
        title: {
          pt: "Guardar a versão comprometida",
          en: "Keep the compromised copy",
        },
        body: {
          pt: "Antes de repor, a versão infectada é posta de lado em vez de apagada, para se poder analisar o que aconteceu.",
          en: "Before restoring, the infected version is set aside instead of deleted, so what happened can be analysed.",
        },
      },
    ],
    results: [
      {
        value: "9",
        label: {
          pt: "sites WordPress na lista monitorizada",
          en: "WordPress sites on the monitored list",
        },
        source: { pt: "código-fonte do projecto", en: "project source code" },
      },
    ],
    learnings: {
      pt: "Automatizar uma reposição é fácil de escrever e difícil de provar. Hoje começaria por testar num servidor de ensaio e por enviar um alerta antes de trocar qualquer pasta.",
      en: "Automating a restore is easy to write and hard to prove. Today it would start with a test server and send an alert before swapping any folder.",
    },
    images: [],
    links: [],
    order: 77,
  },

  // ───────────────────────────────────────────── Perpi Dashboard
  {
    slug: "perpi-dashboard",
    name: "Perpi Dashboard",
    tagline: {
      pt: "Preparação da publicação, num servidor próprio, do painel de gestão de uma equipa.",
      en: "Preparing the publication, on a self-hosted server, of a team's management dashboard.",
    },
    period: "2025",
    status: "development",
    categories: ["reliability"],
    tech: ["Docker", "Coolify", "Angular", "Ionic", "Supabase"],
    role: {
      pt: "Publicação e documentação técnica",
      en: "Publishing and technical documentation",
    },
    authorship: "contributor",
    problem: {
      pt: "O painel de gestão de produtos, compras e membros da equipa funcionava em modo de desenvolvimento, mas não havia forma documentada de o publicar.",
      en: "The team's dashboard for products, purchases and members ran in development mode, but there was no documented way to publish it.",
    },
    solution: {
      pt: "A aplicação é da equipa; a parte do Edson foi a publicação. Preparou a aplicação para correr num servidor próprio e escreveu um guia com as duas vias possíveis, uma lista de verificação e documentação completa.",
      en: "The application is the team's; Edson's part was publishing it. He prepared the application to run on a self-hosted server and wrote a guide covering both possible paths, a checklist and full documentation.",
    },
    decisions: [
      {
        title: {
          pt: "Versão final leve",
          en: "A lightweight final version",
        },
        body: {
          pt: "A versão publicada leva só o necessário para funcionar, com verificação automática de que está no ar. Fica pequena e rápida de arrancar.",
          en: "The published version carries only what it needs to run, with an automatic check that it is up. It stays small and quick to start.",
        },
      },
      {
        title: {
          pt: "Duas vias de publicação documentadas",
          en: "Two documented publishing paths",
        },
        body: {
          pt: "Uma via recomendada e uma alternativa, para a equipa não ficar presa a uma só forma de publicar.",
          en: "A recommended path and an alternative, so the team is not tied to a single way of publishing.",
        },
      },
    ],
    results: [],
    images: [],
    links: [],
    order: 78,
  },

  // ───────────────────────────────────────────── Residencial Bendiak
  {
    slug: "residencial-bendiak",
    name: "Residencial Bendiak",
    tagline: {
      pt: "App web de check-in de hóspedes, quartos e finanças para uma residencial em Lichinga.",
      en: "Web app for guest check-in, rooms and finance for a guesthouse in Lichinga.",
    },
    period: "2025",
    status: "prototype",
    categories: ["hospitality"],
    tech: ["Next.js", "Supabase", "TypeScript"],
    role: {
      pt: "Contribuidor: acesso seguro e migração de dados",
      en: "Contributor: secure sign-in and data migration",
    },
    authorship: "contributor",
    client: "Residencial Bendiak",
    problem: {
      pt: "A residencial registava hóspedes em papel. Precisava de check-in digital, visão da ocupação dos quartos e controlo financeiro.",
      en: "The guesthouse recorded guests on paper. It needed digital check-in, a view of room occupancy and financial control.",
    },
    solution: {
      pt: "A aplicação foi construída por um colega. O Edson melhorou o acesso seguro ao sistema, preparou o ambiente de desenvolvimento e escreveu os scripts e o guia para copiar todos os dados de um projecto para outro.",
      en: "The application was built by a colleague. Edson improved secure access to the system, prepared the development environment and wrote the scripts and guide to copy all data from one project to another.",
    },
    decisions: [
      {
        title: {
          pt: "Acesso mais fluido",
          en: "Smoother sign-in",
        },
        body: {
          pt: "Quem já tem sessão iniciada vai directo para o painel, sem ver o formulário de entrada aparecer e desaparecer.",
          en: "People already signed in go straight to the dashboard, without seeing the sign-in form flash on screen.",
        },
      },
      {
        title: {
          pt: "Migração de dados com guia passo a passo",
          en: "Data migration with a step-by-step guide",
        },
        body: {
          pt: "Como não havia forma directa de exportar, foram escritos scripts próprios e um guia que define a ordem exacta dos passos no destino.",
          en: "Since there was no direct way to export, custom scripts were written, plus a guide that sets the exact order of steps on the target.",
        },
      },
    ],
    results: [],
    images: [
      {
        src: "/work/residencial-bendiak/01.webp",
        alt: {
          pt: "Ecrã de entrada do sistema de gestão da Residencial Bendiak com email e senha",
          en: "Residencial Bendiak management system sign-in screen with email and password",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/residencial-bendiak/02.webp",
        alt: {
          pt: "O mesmo ecrã de entrada no telemóvel",
          en: "The same sign-in screen on a phone",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [],
    order: 79,
  },

  // ───────────────────────────────────────────── MozLab
  {
    slug: "mozlab",
    hidden: true,
    name: "MozLab Innovation Center",
    tagline: {
      pt: "Documentação de um venture studio: portfólio de ideias por sector e arquitectura de um sistema de transporte.",
      en: "Documentation for a venture studio: a portfolio of ideas by sector and the architecture of a transport system.",
    },
    period: "2026",
    status: "concept",
    categories: ["govtech"],
    tech: [],
    role: { pt: "Autor", en: "Author" },
    authorship: "lead",
    problem: {
      pt: "As ideias de produto surgiam soltas, sem forma de as comparar nem de decidir qual avançar. Um projecto maior, de fiscalização do transporte rodoviário, precisava de arquitectura antes de qualquer código.",
      en: "Product ideas came up loose, with no way to compare them or decide which to pursue. A larger project, for road transport enforcement, needed architecture before any code.",
    },
    solution: {
      pt: "Um repositório só de documentação: fichas de projecto por sector, uma matriz de decisão e um roadmap. Para o SIT-MZ (sistema de transporte), a documentação completa: arquitectura, modelo de dados, decisões técnicas, regras de trabalho e de lançamento. Não há código.",
      en: "A documentation-only repository: project sheets by sector, a decision matrix and a roadmap. For SIT-MZ (a transport system), full documentation: architecture, data model, technical decisions, and working and release rules. There is no code.",
    },
    decisions: [
      {
        title: {
          pt: "Um sistema único e organizado por módulos",
          en: "One system organised in modules",
        },
        body: {
          pt: "Escolheu-se um único sistema que uma pessoa consegue construir depressa, organizado em módulos para se poderem separar partes mais tarde.",
          en: "A single system was chosen that one person can build quickly, organised in modules so parts can be split off later.",
        },
      },
      {
        title: {
          pt: "Registo de alterações desde o desenho",
          en: "Change history from the design stage",
        },
        body: {
          pt: "Num sistema de fiscalização, cada alteração tem de ter autor e data. O registo foi desenhado como parte do sistema, não como extra.",
          en: "In an enforcement system every change needs an author and a timestamp. The history was designed as part of the system, not as an add-on.",
        },
      },
      {
        title: {
          pt: "Regras de negócio escritas antes do código",
          en: "Business rules written before code",
        },
        body: {
          pt: "A política de pontos na carta de condução e as regras de licença de viagem estão em documentos próprios, para serem validadas antes de virarem código.",
          en: "The driving-licence points policy and trip-licence rules have their own documents, so they can be validated before becoming code.",
        },
      },
    ],
    results: [
      {
        value: "54",
        label: { pt: "fichas de projecto em 10 sectores", en: "project sheets across 10 sectors" },
        source: {
          pt: "pasta projects/, repositório mozlab-innovation-center",
          en: "projects/ folder, mozlab-innovation-center repository",
        },
      },
    ],
    images: [],
    links: [],
    order: 80,
  },

  // ───────────────────────────────────────────── SMS uSendIt
  {
    slug: "sms-usendit",
    name: "uSendIt SMS",
    tagline: {
      pt: "Biblioteca que simplifica o envio de SMS através do fornecedor moçambicano uSendIt.",
      en: "Library that simplifies sending SMS through the Mozambican provider uSendIt.",
    },
    period: "2022",
    status: "prototype",
    categories: [],
    tech: ["PHP"],
    role: { pt: "Autor do pacote", en: "Package author" },
    authorship: "lead",
    problem: {
      pt: "O fornecedor de SMS só documentava o seu serviço num PDF com exemplos. Cada projecto que precisava de enviar SMS copiava esses exemplos à sua maneira.",
      en: "The SMS provider only documented its service in a PDF with examples. Every project that needed to send SMS copied those examples its own way.",
    },
    solution: {
      pt: "Os exemplos do fornecedor foram reorganizados numa biblioteca reutilizável: envio simples e em lote, contagem de caracteres, créditos, contas e agenda. Nunca chegou a ser publicada e não tem testes.",
      en: "The provider's examples were reorganised into a reusable library: single and bulk sending, character count, credits, accounts and schedule. It was never published and has no tests.",
    },
    decisions: [
      {
        title: {
          pt: "Retirar acentos antes de enviar",
          en: "Remove accents before sending",
        },
        body: {
          pt: "Um só \"ç\" ou \"ã\" faz o SMS custar mais e só levar 70 caracteres. A biblioteca converte o texto antes do envio.",
          en: "A single \"ç\" or \"ã\" makes the SMS cost more and fit only 70 characters. The library converts the text before sending.",
        },
      },
      {
        title: {
          pt: "Modo de teste",
          en: "Test mode",
        },
        body: {
          pt: "Uma opção escolhe entre o ambiente de teste e o de produção do fornecedor, para se poder desenvolver sem gastar créditos.",
          en: "An option chooses between the provider's test and production environments, so development does not spend credits.",
        },
      },
      {
        title: {
          pt: "Envio em lote por campanha",
          en: "Bulk sending per campaign",
        },
        body: {
          pt: "O envio para vários números leva um identificador, para as mensagens de uma campanha poderem ser seguidas juntas.",
          en: "Sending to many numbers carries an identifier, so the messages of one campaign can be tracked together.",
        },
      },
    ],
    results: [],
    images: [],
    links: [],
    order: 81,
  },

  // ───────────────────────────────────────────── MiCacao Wallet
  {
    slug: "micacao-wallet",
    name: { pt: "MiCacao Wallet (estudo)", en: "MiCacao Wallet (study)" },
    tagline: {
      pt: "Estudo e contribuição de documentação para uma carteira digital open-source de rastreabilidade de cacau.",
      en: "Study and documentation contribution to an open-source digital wallet for cocoa traceability.",
    },
    period: "2026",
    status: "development",
    categories: ["agritech"],
    tech: ["React Native", "TypeScript"],
    role: {
      pt: "Estudo / contribuição de documentação",
      en: "Study / documentation contribution",
    },
    authorship: "contributor",
    partners: ["Identi"],
    problem: {
      pt: "A MiCacao é uma carteira digital que regista a rastreabilidade do cacau numa blockchain, para cumprir o regulamento europeu contra a desflorestação (EUDR). O projecto não tinha material de entrada em português e junta várias tecnologias difíceis de aprender ao mesmo tempo.",
      en: "MiCacao is a digital wallet that records cocoa traceability on a blockchain, to comply with the EU deforestation regulation (EUDR). The project had no Portuguese onboarding material and combines several technologies that are hard to learn at once.",
    },
    solution: {
      pt: "Um fork para estudo, com um guia de imersão em português: plano de 13 dias úteis com um entregável por dia, auto-teste e resumo das matérias centrado nas partes reais do código. O código da aplicação não é do Edson.",
      en: "A fork for study, with a Portuguese immersion guide: a 13-working-day plan with one deliverable per day, self-checks and a summary focused on the real parts of the code. The application code is not Edson's.",
    },
    decisions: [
      {
        title: {
          pt: "Sem entregável, não se avança",
          en: "No deliverable, no next step",
        },
        body: {
          pt: "Cada dia do guia termina com algo que se pode verificar. O objectivo é provar o que se aprendeu, não só ler.",
          en: "Each day of the guide ends with something that can be checked. The goal is to prove what was learned, not just read.",
        },
      },
      {
        title: {
          pt: "Começar pelos problemas reais",
          en: "Start with the real problems",
        },
        body: {
          pt: "Os primeiros exercícios são as falhas conhecidas do projecto, porque é aí que um novo contribuidor fica preso.",
          en: "The first exercises are the project's known failures, because that is where a new contributor gets stuck.",
        },
      },
    ],
    results: [],
    sdgs: [
      {
        goal: 15,
        primary: true,
        contribution: {
          pt: "A rastreabilidade do cacau em blockchain existe para cumprir o regulamento europeu contra a desflorestação (EUDR): cada lote tem de provar que não vem de áreas desflorestadas.",
          en: "Cocoa traceability on a blockchain exists to comply with the EU deforestation regulation (EUDR): every batch must prove it does not come from deforested areas.",
        },
      },
      {
        goal: 2,
        contribution: {
          pt: "A prova de origem liga os produtores de cacau a mercados que cada vez mais exigem cadeias de abastecimento rastreadas e sem desflorestação.",
          en: "Proof of origin links cocoa farmers to markets that increasingly require traced, deforestation-free supply chains.",
        },
      },
    ],
    images: [],
    links: [
      {
        label: { pt: "Fork com o guia", en: "Fork with the guide" },
        href: "https://github.com/Edsonjorgef1/micacao-wallet",
      },
      {
        label: { pt: "Projecto original", en: "Original project" },
        href: "https://github.com/Identi-OpenSource/micacao-wallet",
      },
    ],
    order: 82,
  },

  // ───────────────────────────────────────────── Learning Wisdom
  {
    slug: "learning-wisdom",
    name: "Learning Wisdom",
    tagline: {
      pt: "Plataforma de aprendizagem online de uma equipa, com supervisão técnica do Edson.",
      en: "A team's online learning platform, with technical supervision by Edson.",
    },
    period: "2026",
    status: "development",
    categories: ["community"],
    tech: [],
    role: {
      pt: "Supervisor de tecnologia (suporte técnico e feedback)",
      en: "Technology supervisor (technical support and feedback)",
    },
    authorship: "team",
    problem: {
      pt: "Conteúdos de formação precisavam de chegar aos formandos de forma organizada, com acompanhamento do progresso.",
      en: "Training content needed to reach learners in an organised way, with progress tracking.",
    },
    solution: {
      pt: "Plataforma com cursos, módulos e acompanhamento do progresso dos formandos, construída pela equipa de desenvolvimento. O papel do Edson foi supervisionar o departamento de tecnologia: dar suporte técnico e feedback à equipa durante o desenvolvimento.",
      en: "Platform with courses, modules and learner progress tracking, built by the development team. Edson's role was supervising the technology department: giving technical support and feedback to the team during development.",
    },
    decisions: [],
    results: [],
    images: [],
    links: [],
    order: 83,
  },
];
