import type { Project } from "@/types/content";

export const projects: Project[] = [
  // ───────────────────────────────────────────── FAMS (featured case study)
  {
    slug: "fams",
    name: "FAMS – Farmer & Agent Management System",
    tagline: {
      pt: "Plataforma para agronegócios gerirem produtores, compras no campo, stock e fábrica — com uma app de campo que funciona sem rede.",
      en: "Platform for agribusinesses to manage farmers, field purchases, stock and processing — with a field app that works without coverage.",
    },
    period: "2021–2026",
    status: "production",
    categories: ["agritech", "offline-first"],
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript", "GitHub Actions", "M-Pesa", "Ionic", "Angular", "Capacitor"],
    role: {
      pt: "Cofundador e gestor de tecnologia e produto; responsável técnico do sistema central, da ligação com a app de campo e das actualizações",
      en: "Co-founder and technology & product manager; technical lead of the central system, its link with the field app and its updates",
    },
    authorship: "main",
    partners: ["GIZ", "NIRAS", "COMO Consult"],
    problem: {
      pt: "Empresas agrícolas que trabalham com milhares de pequenos produtores geriam cadastros, pesagens, créditos de insumos e pagamentos em papel e Excel. Os técnicos de campo trabalham em zonas sem rede, e os financiadores pediam relatórios que ninguém conseguia produzir a tempo.",
      en: "Agribusinesses working with thousands of smallholders managed registrations, weighings, input credit and payments on paper and in Excel. Field staff work in areas without coverage, and funders asked for reports nobody could produce on time.",
    },
    solution: {
      pt: "Um sistema central, usado no escritório, com módulos base e extras que cada empresa liga conforme precisa: produtores, agentes, compras, stock, fábrica, pagamentos por telemóvel e rastreabilidade. Uma app de campo, que funciona sem rede e envia os dados quando volta a ligação, completa o sistema. O Edson é o principal responsável técnico do sistema central.",
      en: "A central system, used in the office, with core modules and extras that each company switches on as needed: farmers, agents, purchases, stock, processing, mobile payments and traceability. A field app that works without coverage and sends data when the connection returns completes the system. Edson is the main technical lead of the central system.",
    },
    decisions: [
      {
        title: {
          pt: "Um núcleo comum e módulos que cada empresa activa",
          en: "A shared core and modules each company switches on",
        },
        body: {
          pt: "Stock, compras, insumos, fábrica, pagamentos, SMS e rastreabilidade do mel são módulos separados. Cada cliente liga só o que usa, sem versões à medida para cada um.",
          en: "Stock, purchases, inputs, factory, payments, SMS and honey traceability are separate modules. Each client switches on only what it uses, with no custom version per client.",
        },
      },
      {
        title: {
          pt: "App de campo ligada ao escritório, com controlo de atrasos",
          en: "Field app linked to the office, with lag tracking",
        },
        body: {
          pt: "Técnicos e agentes entram na app com acesso protegido. O sistema regista a última vez que cada dispositivo enviou dados, para o escritório saber quem está atrasado.",
          en: "Field staff and agents sign in to the app with protected access. The system records the last time each device sent data, so the office can see who is behind.",
        },
      },
      {
        title: {
          pt: "Histórico de alterações em todos os dados importantes",
          en: "Change history on all important data",
        },
        body: {
          pt: "Em compras e créditos a produtores é preciso saber quem alterou o quê e quando, por isso o sistema guarda esse histórico.",
          en: "For purchases and farmer credit you need to know who changed what, and when, so the system keeps that history.",
        },
      },
      {
        title: {
          pt: "Actualizações automáticas e seguras",
          en: "Automatic, safe updates",
        },
        body: {
          pt: "Cada nova versão passa primeiro por um servidor de testes e só depois chega aos clientes, de forma automática e sem paragens longas. O mesmo produto serve vários clientes.",
          en: "Each new version goes through a test server first and only then reaches clients, automatically and without long downtime. The same product serves several clients.",
        },
      },
      {
        title: {
          pt: "Alertas de erro directamente na equipa",
          en: "Error alerts straight to the team",
        },
        body: {
          pt: "Em vez de montar um sistema de monitorização complexo, os erros de produção chegam a um canal de conversa da equipa, através de uma ferramenta que o Edson mantém.",
          en: "Instead of running a complex monitoring system, production errors reach a team chat channel, through a tool Edson maintains.",
        },
      },
    ],
    results: [
      {
        value: "68 000+",
        label: { pt: "produtores registados no FAMS", en: "farmers registered in FAMS" },
        source: { pt: "FAMS (Dez 2026)", en: "FAMS (Dec 2026)" },
      },
      {
        value: "US$ 2 M+",
        label: { pt: "pagos aos produtores, registados no FAMS", en: "paid to farmers, recorded in FAMS" },
        source: { pt: "FAMS (Dez 2026)", en: "FAMS (Dec 2026)" },
      },
      {
        value: "15",
        label: { pt: "agronegócios com o FAMS instalado", en: "agribusinesses running FAMS" },
        source: { pt: "FAMS (Dez 2026)", en: "FAMS (Dec 2026)" },
      },
      {
        value: "10 126",
        label: {
          pt: "insumos distribuídos e rastreados, em 343 distribuições a 321 produtores",
          en: "inputs distributed and tracked, in 343 distributions to 321 farmers",
        },
        source: { pt: "painel de impacto do FAMS (Out 2026)", en: "FAMS impact dashboard (Oct 2026)" },
      },
      {
        value: "26 199 ha",
        label: { pt: "de área cultivada registada", en: "of cultivated land recorded" },
        source: { pt: "painel de impacto do FAMS (Out 2026)", en: "FAMS impact dashboard (Oct 2026)" },
      },
      {
        value: "9 · 7",
        label: {
          pt: "cadeias de valor (copra, algodão, milho, soja, mel, gado…) em 7 províncias",
          en: "value chains (copra, cotton, maize, soy, honey, livestock…) across 7 provinces",
        },
        source: { pt: "painel de impacto do FAMS (Out 2026)", en: "FAMS impact dashboard (Oct 2026)" },
      },
      {
        value: "KnM",
        label: {
          pt: "FAMS indicado como ferramenta de registo e monitoria de produtores no guia Kulima ndi Malonda",
          en: "FAMS named as the farmer registration and monitoring tool in the Kulima ndi Malonda guide",
        },
        source: {
          pt: "NIRAS / GIZ, guia \"Kulima ndi Malonda — Farming as a Business\", secções 4 e M&E",
          en: "NIRAS / GIZ, \"Kulima ndi Malonda — Farming as a Business\" guide, sections 4 and M&E",
        },
        url: "https://www.niras.com/media/cchl2swj/kulima-ndi-malonda_reduce-size.pdf",
      },
    ],
    learnings: {
      pt: "Manter um produto durante mais de cinco anos pede disciplina aborrecida: registar cada versão, actualizar de forma automática e testar as regras de negócio que mais doem, como os créditos de campanha.",
      en: "Keeping a product alive for more than five years takes boring discipline: recording every version, updating automatically, and testing the business rules that hurt most, such as seasonal credit.",
    },
    images: [
      {
        src: "/work/fams/00.webp",
        alt: {
          pt: "FAMS — recolha directa de dados no campo: registo de novos produtores, compras e insumos, com verificação na sede",
          en: "FAMS — direct data input in the field: onboarding new farmers, recording purchases and inputs, verified at headquarters",
        },
        width: 1600,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/fams/01.webp",
        alt: {
          pt: "Mapa do FAMS com pontos de colecta, produtores e áreas no Niassa, com totais agregados por ponto de colecta",
          en: "FAMS map with collection points, farmers and areas in Niassa, with totals aggregated per collection point",
        },
        width: 1600,
        height: 1003,
        device: "desktop",
      },
      {
        src: "/work/fams/02.webp",
        alt: {
          pt: "App de campo FAMS: activação do dispositivo com número de celular e código de activação",
          en: "FAMS field app: device activation with phone number and activation code",
        },
        width: 496,
        height: 880,
        device: "mobile",
      },
      {
        src: "/work/fams/03.webp",
        alt: {
          pt: "App FAMS, módulo de fábrica: lista de fardos produzidos com peso bruto e peso líquido",
          en: "FAMS app, factory module: list of produced bales with gross and net weight",
        },
        width: 790,
        height: 1710,
        device: "mobile",
      },
      {
        src: "/work/fams/04.webp",
        alt: {
          pt: "App FAMS, módulo de fábrica: notas de laboração com quantidades de semente e fibra por data",
          en: "FAMS app, factory module: processing notes with seed and fibre quantities by date",
        },
        width: 794,
        height: 1714,
        device: "mobile",
      },
      {
        src: "/work/fams/05.webp",
        alt: {
          pt: "App FAMS: lista de treinamentos agendados e realizados para produtores",
          en: "FAMS app: list of scheduled and completed farmer trainings",
        },
        width: 496,
        height: 880,
        device: "mobile",
      },
      {
        src: "/work/fams/06.webp",
        alt: {
          pt: "Página de entrada do FAMS Mahala, o plano gratuito para várias empresas, com registo de conta",
          en: "Landing page of FAMS Mahala, the free plan for many companies, with account sign-up",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
    ],
    videos: [
      {
        src: "/work/fams/video/fams-pt.mp4",
        poster: "/work/fams/video/fams-pt.webp",
        title: {
          pt: "O que é o FAMS: visão e benefícios, apresentado por Edson Famanda, gestor do sistema (português)",
          en: "What FAMS is: vision and benefits, presented by Edson Famanda, system manager (Portuguese)",
        },
        duration: "0:39",
      },
      {
        src: "/work/fams/video/fams-en.mp4",
        poster: "/work/fams/video/fams-en.webp",
        title: {
          pt: "O que é o FAMS: visão e benefícios, apresentado por Edson Famanda, gestor do sistema (inglês)",
          en: "What FAMS is: vision and benefits, presented by Edson Famanda, system manager",
        },
        duration: "0:40",
      },
      {
        src: "/work/fams/video/fams-demo-en.mp4",
        poster: "/work/fams/video/fams-demo-en.webp",
        title: {
          pt: "Vídeo de apresentação do FAMS (inglês): campo, sede, SMS, mapas e relatórios",
          en: "FAMS presentation video: field, headquarters, SMS, maps and reports",
        },
        duration: "2:01",
      },
      {
        src: "/work/fams/video/fams-edson-en.mp4",
        poster: "/work/fams/video/fams-edson-en.webp",
        title: {
          pt: "O Edson apresenta o FAMS (inglês)",
          en: "Edson presents FAMS",
        },
        duration: "0:58",
      },
    ],
    links: [
      { label: { pt: "Site do FAMS", en: "FAMS website" }, href: "https://fams.co.mz" },
      { label: { pt: "FAMS Mahala (plano gratuito)", en: "FAMS Mahala (free plan)" }, href: "https://mahala.fams.co.mz" },
      {
        label: { pt: "Guia Kulima ndi Malonda (NIRAS/GIZ, PDF) — refere o FAMS", en: "Kulima ndi Malonda guide (NIRAS/GIZ, PDF) — cites FAMS" },
        href: "https://www.niras.com/media/cchl2swj/kulima-ndi-malonda_reduce-size.pdf",
      },
      { label: { pt: "Página do FAMS na Equip Moçambique", en: "FAMS page at Equip Mozambique" }, href: "https://equipmoz.org/projects/tech-team/farmer-agent-management-system/" },
    ],
    caseStudy: [
      {
        heading: { pt: "Contexto: um sistema nascido num programa da GIZ", en: "Context: a system born in a GIZ programme" },
        paragraphs: [
          {
            pt: "Em 2020 a GIZ decidiu criar um software de gestão de produtores para as empresas parceiras dos programas ProEcon, ProMove e GIAE, depois de avaliar cerca de 20 empresas. O desenvolvimento de FAMS teve início oficial no fim de Fevereiro de 2021.",
            en: "In 2020 GIZ decided to build farmer-management software for the partner companies of its ProEcon, ProMove and GIAE programmes, after assessing around 20 companies. FAMS development officially initiated at the end of February 2021.",
          },
          {
            pt: "O problema era o mesmo em todas: cadastros de produtores, pesagens, créditos de insumos e pagamentos em papel ou Excel, feitos por técnicos em zonas sem rede, e relatórios difíceis de consolidar para financiadores.",
            en: "The problem was the same everywhere: farmer registries, weighings, input credit and payments on paper or in Excel, handled by field staff in areas without coverage, and reports that were hard to consolidate for funders.",
          },
          {
            pt: "Um guia de extensão agrária publicado pela NIRAS para a GIZ descreve o FAMS como uma plataforma desenvolvida pela ONG moçambicana Empoderando, com apoio da GIZ, para as empresas registarem e analisarem dados de formação de produtores, venda de insumos e compra da produção. No piloto Kulima ndi Malonda (2022–23), a Luteari usou o FAMS para recolher os dados de base e as notas dos técnicos depois de cada sessão de formação.",
            en: "An agricultural extension guide published by NIRAS for GIZ describes FAMS as a platform developed by the Mozambican NGO Empoderando, with GIZ support, for companies to record and analyse data on farmer training, input sales and produce purchases. In the Kulima ndi Malonda pilot (2022–23), Luteari used FAMS to collect baseline data and technicians' notes after each training session.",
          },
          {
            pt: "O Edson trabalha no sistema desde Maio de 2021 e é, desde então, o responsável técnico do produto: desenvolvimento, revisão do trabalho da equipa, decisões de desenho e entrada em produção.",
            en: "Edson has worked on the system since May 2021 and has been the product's technical lead ever since: development, review of the team's work, design decisions and going live.",
          },
        ],
      },
      {
        heading: { pt: "Como funciona: sistema central e app de campo", en: "How it works: a central system and a field app" },
        paragraphs: [
          {
            pt: "O FAMS tem duas peças. O sistema central é usado nos escritórios e fábricas. A app para Android é usada pelos técnicos no terreno. A app foi feita por colegas da equipa; a parte do Edson é o sistema central e a ligação que a app usa para trocar dados com ele.",
            en: "FAMS has two parts. The central system is used in offices and factories. The Android app is used by field staff. The app was built by teammates; Edson's part is the central system and the connection the app uses to exchange data with it.",
          },
          {
            pt: "A app guarda tudo no telemóvel e envia quando volta a rede: produtores, inquéritos, formações, compras, stock e pagamentos. O sistema central protege o acesso e regista a última vez que cada dispositivo enviou dados.",
            en: "The app stores everything on the phone and sends it when the network returns: farmers, surveys, trainings, purchases, stock and payments. The central system protects access and records the last time each device sent data.",
          },
          {
            pt: "O sistema produz relatórios em PDF e Excel (livro de compras, rastreabilidade, créditos) e guarda o histórico de alterações dos dados importantes.",
            en: "The system produces PDF and Excel reports (purchase ledger, traceability, credit) and keeps a change history of the important data.",
          },
        ],
      },
      {
        heading: { pt: "Módulos: do crédito de insumos à rastreabilidade do mel", en: "Modules: from input credit to honey traceability" },
        paragraphs: [
          {
            pt: "Cada cliente tem uma cadeia de valor diferente, por isso o núcleo (produtores, agentes, campos, inquéritos) é comum e o resto são módulos: stock, compras, insumos, fábrica, pagamentos por telemóvel em lote, SMS e visitas. A terminologia também se adapta a cada cliente.",
            en: "Every client has a different value chain, so the core (farmers, agents, fields, surveys) is shared and the rest are modules: stock, purchases, inputs, factory, bulk mobile payments, SMS and visits. Terminology also adapts to each client.",
          },
          {
            pt: "O módulo mais recente é a rastreabilidade do mel: fichas de enchimento, formatos de mel, stock de favo e de produto final, livro de compras e um relatório de produção em PDF assinado. Foi desenvolvido pelo Edson em 2026.",
            en: "The newest module is honey traceability: filling records, honey formats, comb and finished-product stock, a purchase ledger and a signed PDF production report. Edson built it in 2026.",
          },
        ],
      },
      {
        heading: { pt: "Manter o produto fiável ao longo dos anos", en: "Keeping the product reliable over the years" },
        paragraphs: [
          {
            pt: "Todas as versões ficam registadas em português e inglês, desde Abril de 2021 até hoje, e o mesmo registo alimenta a página pública de novidades do site.",
            en: "Every version is recorded in Portuguese and English, from April 2021 to today, and the same record feeds the public updates page on the website.",
          },
          {
            pt: "As actualizações são automáticas: primeiro num servidor de testes, depois nos servidores dos clientes, com uma paragem curta para manutenção. O sistema tem testes automáticos para as regras de negócio mais sensíveis, e o Edson é o principal autor desses testes.",
            en: "Updates are automatic: first on a test server, then on client servers, with a short maintenance pause. The system has automatic tests for the most sensitive business rules, and Edson is their main author.",
          },
        ],
      },
      {
        heading: { pt: "De um servidor por cliente a um serviço para várias empresas", en: "From one server per client to one service for many companies" },
        paragraphs: [
          {
            pt: "Até 2026 cada cliente tinha uma instalação própria, o que tornava caro servir cooperativas e empresas pequenas. O FAMS Mahala junta várias empresas no mesmo sistema, com os dados de cada uma separados, um plano gratuito e caminho para planos pagos.",
            en: "Until 2026 each client had its own installation, which made small cooperatives and companies expensive to serve. FAMS Mahala puts many companies on the same system, with each one's data kept separate, a free plan and a path to paid plans.",
          },
          {
            pt: "A base para várias empresas foi escrita por um colega. O Edson levou o trabalho até à produção: perfis e permissões por empresa, remoção dos pressupostos de uma só empresa por servidor, limites do plano com testes e o registo de empresas sem intervenção da equipa.",
            en: "The base for many companies was written by a colleague. Edson took the work to production: per-company roles and permissions, removal of the one-company-per-server assumptions, plan limits with tests, and company sign-up without team intervention.",
          },
        ],
      },
      {
        heading: { pt: "Próximo passo (proposta): app de campo mais simples de manter", en: "What's next (proposal): a field app that is easier to maintain" },
        paragraphs: [
          {
            pt: "A app de campo actual assenta em tecnologia antiga, difícil de manter. O Edson escreveu uma proposta para uma nova versão que funcione sem rede, sincronize de forma segura e detecte conflitos quando duas pessoas alteram o mesmo registo.",
            en: "The current field app runs on ageing technology that is hard to maintain. Edson wrote a proposal for a new version that works without coverage, syncs safely and detects conflicts when two people change the same record.",
          },
          {
            pt: "É só uma proposta, ainda sem aplicação desenvolvida. O âmbito inicial é produtores, agentes e compras no campo.",
            en: "It is only a proposal, with no application built yet. The initial scope is farmers, agents and field purchases.",
          },
        ],
      },
    ],
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "Cadastro e acompanhamento georreferenciado de pequenos produtores, monitoria da produção, distribuição de insumos rastreados e formações no terreno (metas 2.3 e 2.4).",
          en: "Georeferenced registration and follow-up of smallholders, production monitoring, tracked input distribution and on-site trainings (targets 2.3 and 2.4).",
        },
      },
      {
        goal: 8,
        primary: true,
        contribution: {
          pt: "Operações digitalizadas em cooperativas e agronegócios, com pesos e pagamentos exactos e transparentes, menos fraude e menos custos administrativos (8.2, 8.3, 8.10).",
          en: "Digitised operations in cooperatives and agribusinesses, with accurate and transparent weights and payments, less fraud and lower administrative costs (8.2, 8.3, 8.10).",
        },
      },
      {
        goal: 9,
        primary: true,
        contribution: {
          pt: "Aplicações web e móvel com operação offline, ligação entre produtores, pontos de recolha, armazéns e fábricas, e ligação a outros sistemas (9.3, 9.4, 9.c).",
          en: "Web and mobile apps that work offline, linking farmers, collection points, warehouses and factories, and connecting with other systems (9.3, 9.4, 9.c).",
        },
      },
      {
        goal: 12,
        primary: true,
        contribution: {
          pt: "Stock, movimentações e rastreabilidade do produtor à indústria, com dados auditáveis para certificações e redução de perdas ao longo da cadeia (12.3, 12.6).",
          en: "Stock, movements and traceability from farmer to factory, with auditable data for certifications and to cut losses along the chain (12.3, 12.6).",
        },
      },
      {
        goal: 1,
        contribution: {
          pt: "Rendimento e registos financeiros dos produtores guardados no sistema, com histórico de compras, créditos de insumos e pagamentos.",
          en: "Farmer income and financial records kept in the system, with a history of purchases, input credit and payments.",
        },
      },
      {
        goal: 5,
        contribution: {
          pt: "Dados desagregados por género, quando o cliente os recolhe; no painel de impacto do FAMS, cerca de metade dos produtores digitalizados são mulheres.",
          en: "Gender-disaggregated data where the client collects it; in the FAMS impact dashboard, about half of the farmers digitised are women.",
        },
      },
      {
        goal: 10,
        contribution: {
          pt: "Inclusão de produtores antes informais e operação offline em zonas sem rede, com sincronização planeada quando volta a ligação.",
          en: "Inclusion of previously informal farmers and offline operation in areas without coverage, with planned sync once the connection returns.",
        },
      },
      {
        goal: 16,
        contribution: {
          pt: "Pesagens, compras e pagamentos auditáveis, com utilizadores, funções e permissões por empresa e histórico completo para prestação de contas.",
          en: "Auditable weighings, purchases and payments, with per-company users, roles and permissions and a full history for accountability.",
        },
      },
      {
        goal: 13,
        contribution: {
          pt: "Contributo apenas habilitador — recolha de dados no terreno e comunicação por SMS. O FAMS ainda não tem funcionalidades climáticas próprias.",
          en: "An enabling contribution only — field data collection and SMS communication. FAMS has no climate features of its own yet.",
        },
      },
    ],
    featured: true,
    order: 1,
  },

  // ───────────────────────────────────────────── FAMS Mahala (SaaS)
  {
    slug: "fams-mahala",
    name: { pt: "FAMS Mahala – plano gratuito para várias empresas", en: "FAMS Mahala – free plan for many companies" },
    tagline: {
      pt: "O FAMS como serviço online: registo sem intervenção da equipa, dados separados por empresa e limites por plano.",
      en: "FAMS as an online service: self-service sign-up, each company's data kept separate and plan limits.",
    },
    period: "2026",
    status: "production",
    categories: ["saas", "agritech"],
    tech: ["Laravel", "PHP", "MySQL", "GitHub Actions"],
    role: {
      pt: "Programador: perfis por empresa, separação de dados, limites do plano, registo e actualizações",
      en: "Developer: per-company roles, data separation, plan limits, sign-up and updates",
    },
    authorship: "contributor",
    problem: {
      pt: "Cada cliente FAMS precisava de um servidor e de uma instalação próprios. Para cooperativas e pequenas empresas isso era caro demais, e não havia forma de experimentar o sistema sem um projecto de implementação.",
      en: "Every FAMS client needed its own server and installation. For cooperatives and small companies that was too expensive, and there was no way to try the system without an implementation project.",
    },
    solution: {
      pt: "Uma única instalação partilhada, com os dados de cada empresa separados e um plano gratuito com limites. As empresas registam-se sozinhas num formulário de dois passos. Quando crescem, há um caminho para passar a uma instalação dedicada.",
      en: "A single shared installation, with each company's data kept separate and a free plan with limits. Companies sign themselves up through a two-step form. When they grow, there is a path to a dedicated installation.",
    },
    decisions: [
      {
        title: { pt: "Uma base partilhada, com dados separados por empresa", en: "One shared base, with data separated per company" },
        body: {
          pt: "Em vez de uma instalação por empresa, todas partilham o mesmo sistema e cada uma só vê os seus dados (trabalho de base feito por um colega). Uma só actualização serve todas as empresas.",
          en: "Instead of one installation per company, all share the same system and each sees only its own data (groundwork done by a colleague). One update serves every company.",
        },
      },
      {
        title: { pt: "Perfis e permissões por empresa", en: "Per-company roles and permissions" },
        body: {
          pt: "O Edson fez com que cada empresa defina os seus próprios supervisores e técnicos, sem ver os perfis das outras.",
          en: "Edson made it so each company defines its own supervisors and technicians without seeing other companies' roles.",
        },
      },
      {
        title: { pt: "Limites do plano aplicados pelo sistema", en: "Plan limits enforced by the system" },
        body: {
          pt: "O sistema impede a criação de membros, agentes, campos e compras acima do plano, com uma mensagem clara em cada língua. Esta regra tem testes automáticos.",
          en: "The system blocks creating members, agents, fields and purchases beyond the plan, with a clear message in each language. This rule has automatic tests.",
        },
      },
      {
        title: { pt: "Retirar os atalhos de uma só empresa por servidor", en: "Removing one-company-per-server shortcuts" },
        body: {
          pt: "O sistema antigo assumia uma empresa por servidor. O Edson passou a usar sempre a empresa do utilizador que está a trabalhar, em ecrãs, exportações e relatórios.",
          en: "The old system assumed one company per server. Edson switched everything to use the company of the user at work, across screens, exports and reports.",
        },
      },
    ],
    results: [
      {
        value: "500",
        label: { pt: "produtores no plano gratuito (até 2 utilizadores, 0 MZN)", en: "farmers on the free plan (up to 2 users, 0 MZN)" },
        source: { pt: "página pública mahala.fams.co.mz", en: "public page mahala.fams.co.mz" },
        url: "https://mahala.fams.co.mz",
      },
    ],
    learnings: {
      pt: "Passar de uma instalação por cliente para várias empresas no mesmo sistema é sobretudo caçar pressupostos escondidos: cada sítio que assumia uma só empresa era um sítio onde os dados de uma podiam aparecer noutra.",
      en: "Moving from one install per client to many companies on one system is mostly hunting hidden assumptions: every place that assumed a single company was a place where one company's data could leak into another's.",
    },
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "O plano gratuito leva o cadastro e o acompanhamento de pequenos produtores a cooperativas e pequenas empresas que não tinham orçamento para um servidor próprio.",
          en: "The free plan brings smallholder registration and follow-up to cooperatives and small companies that could not afford their own server.",
        },
      },
      {
        goal: 8,
        primary: true,
        contribution: {
          pt: "Empresas registam-se sozinhas em minutos e só pagam quando crescem, baixando o custo de digitalizar a operação e os pagamentos.",
          en: "Companies sign up on their own within minutes and only pay when they grow, lowering the cost of digitising operations and payments.",
        },
      },
      {
        goal: 9,
        contribution: {
          pt: "Uma só instalação partilha a mesma infra-estrutura digital entre muitas organizações, em vez de um servidor por cliente.",
          en: "A single installation shares one digital infrastructure across many organisations, instead of a server per client.",
        },
      },
    ],
    images: [
      {
        src: "/work/fams-mahala/01.webp",
        alt: {
          pt: "Página de entrada do FAMS Mahala com o slogan 'Do papel aos dados' e os limites do plano gratuito",
          en: "FAMS Mahala landing page with the 'From paper to data' headline and the free plan limits",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/fams-mahala/02.webp",
        alt: {
          pt: "Página de entrada do FAMS Mahala em telemóvel, com botões de criar conta e entrar",
          en: "FAMS Mahala landing page on a phone, with sign-up and sign-in buttons",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "FAMS Mahala", en: "FAMS Mahala" }, href: "https://mahala.fams.co.mz" },
      { label: { pt: "Página do Mahala no site", en: "Mahala page on the website" }, href: "https://fams.co.mz/mahala.html" },
    ],
    order: 11,
  },

  // ───────────────────────────────────────────── FAMS implementations
  {
    slug: "fams-implementations",
    name: { pt: "Implementações do FAMS em clientes", en: "FAMS client implementations" },
    tagline: {
      pt: "Configuração, importação de dados, formação no terreno e funcionalidades à medida para agronegócios como Thandizana, Moz Agri, DREAM Agro e Green Agro — com a OLIMAX, a MHC, a Sociedade de Mutuali e a Moz Agri em páginas próprias.",
      en: "Configuration, data import, on-site training and custom features for agribusinesses such as Thandizana, Moz Agri, DREAM Agro and Green Agro — with OLIMAX, MHC, Sociedade de Mutuali and Moz Agri on their own pages.",
    },
    period: "2024–2026",
    status: "production",
    categories: ["agritech"],
    tech: [],
    role: {
      pt: "Líder técnico de implementação e formador",
      en: "Technical implementation lead and trainer",
    },
    authorship: "consulting",
    partners: ["NIRAS", "GIZ"],
    problem: {
      pt: "Um sistema só serve se a empresa o usa. Cada cliente chega com listas de produtores em Excel, termos próprios e uma cadeia de valor diferente, e os técnicos de campo precisam de aprender a app no terreno.",
      en: "A system only helps if the company uses it. Every client arrives with farmer lists in Excel, its own terminology and a different value chain, and field staff need to learn the app on the ground.",
    },
    solution: {
      pt: "Missões de implementação com o mesmo roteiro: estruturar os dados para importação, configurar áreas, grupos, comunidades e formulários, activar os plugins necessários, formar utilizadores de escritório e de campo e validar o sistema em operação real. Onde o cliente precisou, o Edson desenvolveu também funcionalidades no FAMS.",
      en: "Implementation missions follow the same routine: structure the data for import, configure areas, groups, communities and forms, enable the needed plugins, train office and field users, and validate the system in real operation. Where a client needed it, Edson also built features in FAMS.",
    },
    decisions: [
      {
        title: { pt: "Thandizana: reembolsos e distribuição de dividendos", en: "Thandizana: repayments and dividend distribution" },
        body: {
          pt: "A Thandizana (Manica) dá crédito de insumos aos produtores e paga um bónus de comercialização. Em sessões semanais com o cliente, foram validadas em conjunto as regras — um produtor só recebe se ninguém do seu grupo estiver em dívida; o reembolso é a quantidade levada vezes o valor da campanha; o bónus depende dos quilos vendidos. O módulo de Reembolsos e Dividendos foi concluído e a primeira parte já está em uso.",
          en: "Thandizana (Manica) gives farmers input credit and pays a marketing bonus. In weekly sessions with the client the rules were validated together — a farmer is only paid if nobody in their group is in default; the repayment is the quantity taken times the campaign value; the bonus depends on kilos sold. The Repayments and Dividends module was completed and its first part is already in use.",
        },
      },
      {
        title: { pt: "Green Agro: alerta de duplicados na criação de produtores", en: "Green Agro: duplicate warning when creating farmers" },
        body: {
          pt: "O registo de produtores exige foto com localização GPS, como prova da visita, e as compras registam a humidade do milho. Na missão de Julho de 2026 foram desactivados cerca de 150 registos duplicados; em vez de limpar à mão de cada vez, o FAMS passou a avisar de possíveis duplicados no momento em que um produtor é criado.",
          en: "Farmer registration requires a GPS-tagged photo as proof of visit, and purchases record the maize moisture level. The July 2026 mission deactivated around 150 duplicate records; rather than cleaning by hand each time, FAMS now warns about likely duplicates at the moment a farmer is created.",
        },
      },
      {
        title: { pt: "Moz Agri: configurar para a operação real", en: "Moz Agri: configuring for the real operation" },
        body: {
          pt: "Cinco dias em Manica (26–30 de Janeiro de 2026) de configuração e formação, com validação no escritório, no campo e na fábrica. Depois, o registo de produtos foi alargado a gado bovino e caprino (macho e fêmea), porque o cliente também compra animais.",
          en: "Five days in Manica (26–30 January 2026) of configuration and training, with validation in the office, the field and the factory. Later the product register was extended to cattle and goats (male and female), because the client also buys livestock.",
        },
      },
      {
        title: { pt: "DREAM Agro: o ciclo completo antes de sair da formação", en: "DREAM Agro: the full cycle before leaving training" },
        body: {
          pt: "No Niassa, a formação terminou com uma simulação de ponta a ponta — registo do produtor, presença na formação, inquérito de visita e compra — e com a plotagem GPS de uma área de produção real, sincronizada com o servidor. Em Julho de 2026 a equipa já fazia sozinha o ciclo criar–editar–fotografar–sincronizar.",
          en: "In Niassa, training ended with an end-to-end simulation — farmer registration, training attendance, visit survey and purchase — and GPS plotting of a real production area, synced to the server. By July 2026 the team was running the create–edit–photograph–sync cycle on its own.",
        },
      },
    ],
    results: [
      {
        value: "6 329",
        label: { pt: "produtores da Thandizana no FAMS — eram 2 937 em Fev 2026", en: "Thandizana farmers in FAMS — up from 2,937 in Feb 2026" },
        source: { pt: "Relatório técnico geral do FAMS para a NIRAS (Out 2025 – Jul 2026), dados dos painéis a 10 Set 2026", en: "FAMS general technical report to NIRAS (Oct 2025 – Jul 2026), dashboard data as of 10 Sep 2026" },
      },
      {
        value: "4 780",
        label: { pt: "produtores da Moz Agri no FAMS — eram 72 em Jan 2026", en: "Moz Agri farmers in FAMS — up from 72 in Jan 2026" },
        source: { pt: "Relatório técnico geral do FAMS para a NIRAS (Out 2025 – Jul 2026), dados dos painéis a 10 Set 2026", en: "FAMS general technical report to NIRAS (Oct 2025 – Jul 2026), dashboard data as of 10 Sep 2026" },
      },
      {
        value: "1 532",
        label: { pt: "produtores da DREAM Agro no FAMS — eram 1 370 em Fev 2026", en: "DREAM Agro farmers in FAMS — up from 1,370 in Feb 2026" },
        source: { pt: "ficha de processo FAMS da DREAM Agro, painéis a 10 Set 2026", en: "FAMS process overview for DREAM Agro, dashboards as of 10 Sep 2026" },
      },
      {
        value: "~150",
        label: { pt: "registos duplicados corrigidos na Green Agro", en: "duplicate records fixed at Green Agro" },
        source: { pt: "Relatório técnico geral do FAMS para a NIRAS (Out 2025 – Jul 2026), dados dos painéis a 10 Set 2026", en: "FAMS general technical report to NIRAS (Oct 2025 – Jul 2026), dashboard data as of 10 Sep 2026" },
      },
    ],
    learnings: {
      pt: "Instalar não é adoptar. Numa missão de seguimento, de cerca de 25 agentes, 11 usavam a app no dispositivo e só 1 sincronizava com regularidade: o problema não era técnico, era de rotina e supervisão. A resposta foi de produto e de operação ao mesmo tempo — um painel com a última sincronização de cada agente, metas de uso, janelas de sincronização planeadas e partilha de hotspot no campo.",
      en: "Installing is not adopting. On one follow-up mission, of about 25 agents, 11 used the app on their device and only 1 synced regularly: the problem was not technical but routine and supervision. The answer was both product and operations — a dashboard with each agent's last sync, usage targets, planned sync windows and hotspot sharing in the field.",
    },
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "Cada implementação passa os produtores de listas em papel e Excel para registos digitais e georreferenciados, com formações, inquéritos e compras que a empresa e os financiadores conseguem acompanhar.",
          en: "Each rollout moves farmers from paper and Excel lists into georeferenced digital records, with trainings, surveys and purchases the company and its funders can follow.",
        },
      },
      {
        goal: 8,
        primary: true,
        contribution: {
          pt: "Configuração, migração de dados e formação no terreno profissionalizam a operação das empresas e dão mais previsibilidade aos créditos e pagamentos dos produtores.",
          en: "Configuration, data migration and on-site training professionalise the companies' operations and make farmer credit and payments more predictable.",
        },
      },
      {
        goal: 10,
        contribution: {
          pt: "As missões chegam a zonas com pouca rede — em Niassa, Manica e Zambézia — onde o registo offline e a sincronização por janelas planeadas são a única forma de os dados existirem.",
          en: "The missions reach areas with poor coverage — in Niassa, Manica and Zambézia — where offline capture and planned sync windows are the only way the data can exist at all.",
        },
      },
    ],
    images: [],
    links: [],
    order: 9,
  },

  // ───────────────────────────────────────────── MHC (Eco-Micaia)
  {
    slug: "mhc-honey-traceability",
    name: { pt: "MHC (Eco-Micaia) — mel rastreado do apicultor à garrafa", en: "MHC (Eco-Micaia) — honey traced from beekeeper to bottle" },
    tagline: {
      pt: "Cada balde de mel ligado ao apicultor no momento da compra e seguido pela filtração, prensagem e classificação por cor até ao produto engarrafado.",
      en: "Every bucket of honey linked to its beekeeper at the moment of purchase and followed through filtering, pressing and colour grading to the bottled product.",
    },
    period: "2026",
    status: "development",
    categories: ["agritech", "offline-first"],
    tech: ["Laravel", "PHP", "MySQL", "Ionic", "Angular", "Capacitor"],
    role: {
      pt: "Líder técnico da implementação e do desenvolvimento do módulo do mel, com a equipa da Empoderando Moçambique",
      en: "Technical lead for the rollout and the honey module development, with the Empoderando Moçambique team",
    },
    authorship: "lead",
    client: "Mozambique Honey Company (Eco-Micaia)",
    partners: ["NIRAS (VaMoz Competir)"],
    problem: {
      pt: "A MHC compra mel bruto a apicultores na província de Manica, processa-o na fábrica de Chimoio e vende-o engarrafado. Com o registo agregado, um problema de qualidade no produto final não dizia de que balde — nem de que apicultor — vinha.",
      en: "MHC buys raw honey from beekeepers in Manica province, processes it at its Chimoio factory and sells it bottled. With aggregate records, a quality problem in the final product could not be traced to a bucket — or a beekeeper.",
    },
    solution: {
      pt: "Entre 21 e 24 de Setembro de 2026, em Chimoio, o FAMS foi reconfigurado de raiz para a MHC, reaproveitando o módulo do mel com código de barras. Juntámos a equipa de campo e a da fábrica numa formação por módulos, mapeámos o fluxo completo em nove etapas — do apicultor à venda — e testámos no campo a ligação entre o código do balde e o apicultor. As falhas de processo encontradas num dia foram resolvidas no próprio dia e viraram o teste de campo do dia seguinte.",
      en: "Between 21 and 24 September 2026, in Chimoio, FAMS was reconfigured from scratch for MHC, reusing the barcode-based honey module. We brought the field and factory teams into module-based training, mapped the full flow in nine stages — from beekeeper to sale — and field-tested the link between bucket code and beekeeper. Process gaps found one day were fixed the same day and became the next day's field test.",
    },
    decisions: [
      {
        title: { pt: "Ligar o balde ao apicultor no acto da compra", en: "Linking the bucket to the beekeeper at purchase" },
        body: {
          pt: "O código do balde fica associado ao produtor no momento da compra e acompanha o balde até à fábrica, para identificar problemas de qualidade por balde e não só no produto final.",
          en: "The bucket code is tied to the producer at the moment of purchase and follows the bucket into the factory, so quality problems can be traced per bucket rather than only in the final product.",
        },
      },
      {
        title: { pt: "Confirmação de peso em vez de guia de transporte", en: "Weight confirmation instead of a waybill" },
        body: {
          pt: "Em vez de emitir guias de transporte, o rastreio passou a assentar na confirmação do peso de cada balde. Simplifica o trabalho no campo e elimina uma licença anual.",
          en: "Instead of issuing waybills, tracking now relies on confirming each bucket's weight. It simplifies field work and removes an annual licence.",
        },
      },
      {
        title: { pt: "Lotes de muitos-para-um na fábrica", en: "Many-to-one batches in the factory" },
        body: {
          pt: "Vários baldes alimentam um filtro e um lote prensado tem várias origens. O sistema guarda essas origens (cru → filtrado → prensado/misturado), para que o mel classificado por cor (claro, médio, escuro) e a cera continuem rastreáveis até aos baldes iniciais.",
          en: "Several buckets feed one filter and a pressed batch has several sources. The system keeps those sources (raw → filtered → pressed/blended), so colour-graded honey (light, medium, dark) and wax stay traceable back to the original buckets.",
        },
      },
      {
        title: { pt: "Colmeias registadas no campo de produção", en: "Hives recorded on the production field" },
        body: {
          pt: "O número de colmeias e os tipos (tradicional, KTB e Langstroth) ficam registados no campo de produção do apicultor, sem mudanças no sistema.",
          en: "The number of hives and their types (traditional, KTB and Langstroth) are recorded on the beekeeper's production field, with no changes to the system.",
        },
      },
      {
        title: { pt: "Pagamento e recibo para o apicultor", en: "Payment and receipt for the beekeeper" },
        body: {
          pt: "Cada compra regista o estado do pagamento (pendente → pago) e o método (e-Mola, M-Pesa ou dinheiro no campo), e o apicultor recebe um recibo impresso.",
          en: "Each purchase records payment status (pending → paid) and method (e-Mola, M-Pesa or cash in the field), and the beekeeper gets a printed receipt.",
        },
      },
    ],
    results: [
      {
        value: "9",
        label: { pt: "etapas mapeadas no FAMS, do apicultor à venda", en: "stages mapped in FAMS, from beekeeper to sale" },
        source: { pt: "relatório de implementação do FAMS na MHC (30 Set 2026)", en: "FAMS implementation report for MHC (30 Sep 2026)" },
      },
      {
        value: "21–24 Set 2026",
        label: { pt: "reconfiguração, formação e teste de campo em Chimoio", en: "reconfiguration, training and field test in Chimoio" },
        source: { pt: "relatório de implementação do FAMS na MHC (30 Set 2026)", en: "FAMS implementation report for MHC (30 Sep 2026)" },
      },
    ],
    learnings: {
      pt: "Desenhar o processo com o campo e a fábrica na mesma sala encurta tudo: as lacunas aparecem durante a formação, são resolvidas no mesmo dia e o teste de campo do dia seguinte já valida a solução.",
      en: "Designing the process with field and factory staff in the same room shortens everything: gaps surface during training, get fixed the same day, and the next day's field test already validates the fix.",
    },
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "Cada compra fica ligada ao apicultor, com peso confirmado e recibo impresso, para que o rendimento do mel chegue com pagamentos exactos e identificáveis.",
          en: "Every purchase is tied to its beekeeper, with confirmed weight and a printed receipt, so honey income arrives as accurate, identifiable payments.",
        },
      },
      {
        goal: 12,
        primary: true,
        contribution: {
          pt: "Rastreabilidade do balde à garrafa: humidade, açúcar (Brix), cor e lote permitem reduzir perdas e responder por cada fase do processamento, com relatórios de produção assinados.",
          en: "Traceability from bucket to bottle: moisture, sugar (Brix), colour and lot make it possible to cut losses and account for every processing stage, with signed production reports.",
        },
      },
      {
        goal: 15,
        contribution: {
          pt: "O centro de serviços de mel de Zomba fica na zona tampão do Parque Nacional de Chimanimani: dados auditáveis apoiam uma cadeia de mel compatível com a conservação.",
          en: "The Zomba honey service centre sits in the Chimanimani National Park buffer zone: auditable data supports a honey value chain compatible with conservation.",
        },
      },
    ],
    flow: [
      { pt: "Apicultor", en: "Beekeeper" },
      { pt: "Compra + código do balde", en: "Purchase + bucket code" },
      { pt: "Peso confirmado", en: "Weight confirmed" },
      { pt: "Filtração", en: "Filtering" },
      { pt: "Prensagem", en: "Pressing" },
      { pt: "Cor: claro · médio · escuro", en: "Colour: light · medium · dark" },
      { pt: "Garrafa", en: "Bottle" },
    ],
    images: [
      {
        src: "/work/mhc/01.webp",
        alt: {
          pt: "Placa do Centro de Serviços de Mel de Zomba, na zona tampão do Parque Nacional de Chimanimani, onde a MHC compra mel aos apicultores",
          en: "Sign at the Zomba Honey Service Centre, in the Chimanimani National Park buffer zone, where MHC buys honey from beekeepers",
        },
        width: 1600,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/mhc/02.webp",
        alt: {
          pt: "Dia de compra no campo: apicultores trazem os baldes de mel, que são pesados na balança e registados",
          en: "Field buying day: beekeepers bring their buckets of honey, which are weighed on the scale and recorded",
        },
        width: 1600,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/mhc/03.webp",
        alt: {
          pt: "Registo da compra junto à balança, com a lista em papel e o telemóvel lado a lado durante a transição para o FAMS",
          en: "Recording the purchase next to the scale, with the paper list and the phone side by side during the move to FAMS",
        },
        width: 1600,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/mhc/04.webp",
        alt: {
          pt: "Técnico de campo com o terminal móvel do FAMS a registar a compra junto aos baldes (crachá desfocado)",
          en: "Field technician using the FAMS handheld terminal to record a purchase next to the buckets (badge blurred)",
        },
        width: 1600,
        height: 753,
        device: "desktop",
      },
      {
        src: "/work/mhc/05.webp",
        alt: {
          pt: "Etiqueta do balde: data, lote, número, peso, área de origem, humidade, açúcar (Brix) e cor — os dados que o FAMS passa a ligar ao apicultor (nome do técnico desfocado)",
          en: "Bucket label: date, lot, number, weight, source area, moisture, sugar (Brix) and colour — the data FAMS now links to the beekeeper (technician's name blurred)",
        },
        width: 900,
        height: 1600,
        device: "mobile",
      },
      {
        src: "/work/mhc/06.webp",
        alt: {
          pt: "Baldes de mel bruto com código de barras no armazém de matéria-prima da fábrica de Chimoio, ao lado da balança e da prensa",
          en: "Raw honey buckets with barcodes in the raw-material store at the Chimoio factory, next to the scale and the press",
        },
        width: 900,
        height: 1600,
        device: "mobile",
      },
      {
        src: "/work/mhc/07.webp",
        alt: {
          pt: "Mel de lichia (edição especial) engarrafado na linha de enchimento da fábrica",
          en: "Lychee honey (special edition) bottled on the factory filling line",
        },
        width: 900,
        height: 1600,
        device: "mobile",
      },
      {
        src: "/work/mhc/08.webp",
        alt: {
          pt: "Embalagem de 500 g na linha de enchimento, com a equipa da fábrica ao fundo",
          en: "A 500 g bottle on the filling line, with the factory team in the background",
        },
        width: 900,
        height: 1600,
        device: "mobile",
      },
      {
        src: "/work/mhc/09.webp",
        alt: {
          pt: "Palete de mel embalado, pronto para expedição",
          en: "A pallet of packed honey, ready for shipping",
        },
        width: 900,
        height: 1600,
        device: "mobile",
      },
      {
        src: "/work/mhc/10.webp",
        alt: {
          pt: "Produtos finais da MHC: Mel de Chimanimani, Mozambican Honey e Mel do Miombo",
          en: "MHC's final products: Chimanimani Honey, Mozambican Honey and Miombo Honey",
        },
        width: 1600,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/mhc/11.webp",
        alt: {
          pt: "App FAMS configurada para a Mozambique Honey Company: Produtores, Formações, Inquéritos, Compras e Sincronização (nome do técnico desfocado)",
          en: "The FAMS app configured for Mozambique Honey Company: Farmers, Trainings, Surveys, Purchases and Sync (technician's name blurred)",
        },
        width: 720,
        height: 1600,
        device: "mobile",
      },
      {
        src: "/work/mhc/12.webp",
        alt: {
          pt: "Equipa do FAMS e equipa da MHC na fábrica de Chimoio, no fim da missão de implementação (Set 2026)",
          en: "The FAMS and MHC teams at the Chimoio factory at the end of the implementation mission (Sep 2026)",
        },
        width: 1600,
        height: 1200,
        device: "desktop",
      },
      {
        src: "/work/mhc/13.webp",
        alt: {
          pt: "Equipas do FAMS e da MHC na missão de implementação em Chimoio (Set 2026)",
          en: "The FAMS and MHC teams during the implementation mission in Chimoio (Sep 2026)",
        },
        width: 1600,
        height: 1200,
        device: "desktop",
      },
    ],
    links: [],
    featured: true,
    order: 4,
  },

  // ───────────────────────────────────────────── OLIMAX (ECOMOZ)
  {
    slug: "olimax-copra",
    name: { pt: "OLIMAX (ECOMOZ) — fábrica de óleo de copra", en: "OLIMAX (ECOMOZ) — copra oil factory" },
    tagline: {
      pt: "Da copra comprada no campo ao óleo embarcado: lotes, rendimento, acidez (FFA) e transporte rastreados no FAMS.",
      en: "From copra bought in the field to shipped oil: batches, yield, acidity (FFA) and transport traced in FAMS.",
    },
    period: "2024–2026",
    status: "production",
    categories: ["agritech"],
    tech: ["Laravel", "PHP", "MySQL"],
    role: {
      pt: "Líder técnico: levantamento, implementação e desenvolvimento do módulo de produção de copra",
      en: "Technical lead: requirements, rollout and development of the copra production module",
    },
    authorship: "lead",
    client: "OLIMAX (ECOMOZ)",
    problem: {
      pt: "A OLIMAX compra copra no campo e à porta da fábrica, transforma-a em óleo em várias linhas, guarda-o em depósitos e expede-o em camiões e contentores. Precisava de saber, por lote, de onde veio a copra, quanto óleo rendeu, com que qualidade e para onde foi.",
      en: "OLIMAX buys copra in the field and at the factory gate, turns it into oil on several lines, stores it in tanks and ships it in trucks and containers. It needed to know, per batch, where the copra came from, how much oil it yielded, at what quality and where it went.",
    },
    solution: {
      pt: "A OLIMAX foi o primeiro cliente a contratar o FAMS directamente, sem financiamento de doadores. O sistema foi implementado em 2024 para as compras de copra no campo e na fábrica, com a análise de qualidade do óleo (FFA), e continua em uso até hoje; em 2025 juntaram-se o registo do óleo produzido por linha, os depósitos e o transporte (camião, contentor, data de embarque e peso). Em Setembro de 2026 a produção de copra passou a módulo próprio, com rastreabilidade do lote redesenhada, relatórios da fábrica e um bloco no painel de controlo. As melhorias continuam nos relatórios de rastreabilidade e no painel de impacto com métricas.",
      en: "OLIMAX was the first client to contract FAMS directly, without donor funding. The system went live in 2024 for copra purchases in the field and at the factory, with oil quality analysis (FFA), and is still in use today; in 2025 came oil output per line, tanks and transport (truck, container, shipping date and weight). In September 2026 copra production became its own module, with redesigned batch traceability, factory reports and a dashboard block. Improvements continue on the traceability reports and the impact dashboard with metrics.",
    },
    decisions: [
      {
        title: { pt: "Rendimento esperado definido por empresa", en: "Expected yield set per company" },
        body: {
          pt: "A administração define a faixa de rendimento esperado da fábrica (mínimo e máximo, em %). Sem ela vale a configuração geral e, sem esta, a mediana das produções anteriores com uma margem de 10 pontos. Os lotes fora da faixa são assinalados nos relatórios e no painel.",
          en: "Administrators set the factory's expected yield range (minimum and maximum, in %). Without it the general setting applies and, failing that, the median of past production with a 10-point margin. Batches outside the range are flagged in reports and on the dashboard.",
        },
      },
      {
        title: { pt: "Leituras de acidez impossíveis não entram nas médias", en: "Impossible acidity readings stay out of averages" },
        body: {
          pt: "Valores de FFA fora de 0–100% aparecem assinalados e são excluídos das médias, para que um erro de digitação não distorça a qualidade reportada.",
          en: "FFA values outside 0–100% are flagged and left out of averages, so a typo does not distort the reported quality.",
        },
      },
      {
        title: { pt: "Uma página para seguir o lote", en: "One page to follow a batch" },
        body: {
          pt: "Lê-se ou escreve-se o código do lote e aparecem o estado, a linha, as datas, a copra de entrada, o óleo, o rendimento e o FFA, o percurso com as áreas de origem e, em separadores, guias, compras, depósitos e medições — com impressão, Excel e PDF.",
          en: "Scan or type the batch code to see its status, line, dates, incoming copra, oil, yield and FFA, the path with its source areas and, in tabs, waybills, purchases, tanks and measurements — ready to print or export.",
        },
      },
      {
        title: { pt: "Produção de copra separada do stock partilhado", en: "Copra production apart from shared stock" },
        body: {
          pt: "A produção de copra passou a módulo próprio (controlo de produção, rastreabilidade e relatórios), separado da gestão de stock que outros clientes também usam.",
          en: "Copra production became its own module (production control, traceability and reports), separate from the stock management other clients also use.",
        },
      },
    ],
    results: [
      {
        value: "2024 →",
        label: {
          pt: "compras de copra registadas no FAMS — no campo e na fábrica — desde a implementação até hoje",
          en: "copra purchases recorded in FAMS — in the field and at the factory — from go-live until today",
        },
        source: { pt: "Edson (Out 2026)", en: "Edson (Oct 2026)" },
      },
      {
        value: "1.º",
        label: { pt: "cliente a contratar o FAMS directamente, sem doadores", en: "client to contract FAMS directly, without donors" },
        source: { pt: "CV do Edson; histórico de clientes do FAMS", en: "Edson's CV; FAMS client history" },
      },
    ],
    learnings: {
      pt: "Um cliente que paga directamente pede números em que pode confiar. Assinalar o que está fora do esperado — rendimento, acidez — valeu mais do que acrescentar gráficos.",
      en: "A client paying directly wants numbers it can trust. Flagging what falls outside expectations — yield, acidity — was worth more than adding charts.",
    },
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "As compras de copra ficam ligadas às áreas de origem e aos produtores que venderam, com registo de quanto entregou cada um, no campo e à porta da fábrica.",
          en: "Copra purchases are linked to their source areas and the farmers who sold, recording what each delivered, in the field and at the factory gate.",
        },
      },
      {
        goal: 12,
        primary: true,
        contribution: {
          pt: "Lote, rendimento, acidez (FFA) e embarque ficam rastreados do campo ao óleo expedido, para reduzir perdas e inconsistências entre linhas de produção e depósitos.",
          en: "Batch, yield, acidity (FFA) and shipping stay traced from the field to the shipped oil, cutting losses and inconsistencies across production lines and tanks.",
        },
      },
      {
        goal: 8,
        contribution: {
          pt: "Compras registadas em sistema desde 2024, no primeiro cliente a contratar o FAMS directamente, sem financiamento de doadores.",
          en: "Purchases recorded in the system since 2024, at the first client to contract FAMS directly, without donor funding.",
        },
      },
    ],
    flow: [
      { pt: "Copra no campo", en: "Copra in the field" },
      { pt: "Guia de transporte", en: "Waybill" },
      { pt: "Recepção na linha", en: "Line intake" },
      { pt: "Lote de produção", en: "Production batch" },
      { pt: "Óleo + FFA", en: "Oil + FFA" },
      { pt: "Depósito", en: "Tank" },
      { pt: "Embarque", en: "Shipment" },
    ],
    images: [
      {
        src: "/work/olimax/01.webp",
        alt: {
          pt: "Compra de copra no campo: sacos de copra junto a um camião da OLIMAX à beira da estrada",
          en: "Buying copra in the field: sacks of copra next to an OLIMAX truck by the road",
        },
        width: 1600,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/olimax/02.webp",
        alt: {
          pt: "Copra a secar em grelhas antes de seguir para a fábrica",
          en: "Copra drying on racks before going to the factory",
        },
        width: 1600,
        height: 1205,
        device: "desktop",
      },
      {
        src: "/work/olimax/03.webp",
        alt: {
          pt: "Exterior da fábrica de óleo da OLIMAX, com camiões no pátio",
          en: "Outside the OLIMAX oil factory, with trucks in the yard",
        },
        width: 1600,
        height: 1205,
        device: "desktop",
      },
      {
        src: "/work/olimax/04.webp",
        alt: {
          pt: "Sacos de copra recebidos no armazém da fábrica",
          en: "Sacks of copra received in the factory warehouse",
        },
        width: 1600,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/olimax/05.webp",
        alt: {
          pt: "Equipas do FAMS e da OLIMAX no armazém de copra",
          en: "The FAMS and OLIMAX teams in the copra warehouse",
        },
        width: 1600,
        height: 1200,
        device: "desktop",
      },
      {
        src: "/work/olimax/06.webp",
        alt: {
          pt: "Reunião de trabalho com a equipa da OLIMAX",
          en: "Working meeting with the OLIMAX team",
        },
        width: 1600,
        height: 1205,
        device: "desktop",
      },
      {
        src: "/work/olimax/07.webp",
        alt: {
          pt: "Equipa do FAMS com a equipa da OLIMAX no escritório da fábrica",
          en: "The FAMS team with the OLIMAX team at the factory office",
        },
        width: 1205,
        height: 1600,
        device: "mobile",
      },
      {
        src: "/work/olimax/08.webp",
        alt: {
          pt: "Preparação dos dispositivos: FAMS web no portátil e telemóveis novos para a equipa de campo",
          en: "Device setup: FAMS web on the laptop and new phones for the field team",
        },
        width: 1600,
        height: 1205,
        device: "desktop",
      },
      {
        src: "/work/olimax/09.webp",
        alt: {
          pt: "Página de rastreabilidade de um lote de produção no FAMS: linha, datas, copra de entrada, óleo produzido, rácio e separadores de compras no campo, compras na fábrica e FFA",
          en: "Batch traceability page in FAMS: line, dates, incoming copra, oil produced, ratio and tabs for field purchases, factory purchases and FFA",
        },
        width: 1600,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/olimax/10.webp",
        alt: {
          pt: "App FAMS com a marca OLIMAX em dois telemóveis da equipa (nomes desfocados)",
          en: "The OLIMAX-branded FAMS app on two team phones (names blurred)",
        },
        width: 900,
        height: 1600,
        device: "mobile",
      },
    ],
    links: [],
    featured: true,
    order: 5,
  },

  // ───────────────────────────────────────────── Sociedade de Mutuali (cotton)
  {
    slug: "mutuali-cotton",
    name: { pt: "Sociedade de Mutuali — fábrica de fibra de algodão", en: "Sociedade de Mutuali — cotton fibre factory" },
    tagline: {
      pt: "Do registo do produtor e dos insumos a crédito à fibra classificada: compra de algodão com abate de dívida, transporte, armazém e produção no FAMS.",
      en: "From farmer registration and inputs on credit to graded fibre: cotton purchases with debt deduction, transport, storage and production in FAMS.",
    },
    period: "2023",
    status: "archived",
    categories: ["agritech"],
    tech: ["Laravel", "PHP", "MySQL"],
    role: {
      pt: "Consultor e líder técnico do FAMS: implementação, configuração e formação",
      en: "Consultant and FAMS technical lead: rollout, configuration and training",
    },
    authorship: "consulting",
    client: "Sociedade de Mutuali",
    partners: ["GIZ – ProEcon", "COMO Consult"],
    problem: {
      pt: "A Sociedade de Mutuali trabalha com produtores de algodão a quem adianta insumos a crédito e de quem compra o algodão de primeira e de segunda qualidade, que depois transporta, armazena e transforma em fibra na fábrica. Precisava de ligar cada compra ao produtor e à dívida dele, e de seguir o algodão até à fibra classificada.",
      en: "Sociedade de Mutuali works with cotton farmers to whom it advances inputs on credit and from whom it buys first- and second-grade cotton, which it then transports, stores and processes into fibre at its factory. It needed to link each purchase to the farmer and their debt, and follow the cotton through to graded fibre.",
    },
    solution: {
      pt: "Em 2023, no âmbito do projecto ProEcon da GIZ com a COMO Consult, o FAMS foi implementado de ponta a ponta: registo de produtores, distribuição de insumos a crédito, compra de algodão de primeira e de segunda qualidade com abate da dívida, transporte, armazenamento, produção e classificação da qualidade do algodão.",
      en: "In 2023, within GIZ's ProEcon project with COMO Consult, FAMS was rolled out end to end: farmer registration, inputs distributed on credit, purchases of first- and second-grade cotton with debt deduction, transport, storage, production and cotton quality grading.",
    },
    decisions: [
      {
        title: { pt: "A dívida é abatida no acto da compra", en: "Debt is deducted at the moment of purchase" },
        body: {
          pt: "Os insumos entregues a crédito ficam ligados ao produtor; quando ele vende o algodão, o valor da dívida é abatido na própria compra, separando primeira e segunda qualidade.",
          en: "Inputs delivered on credit stay linked to the farmer; when they sell their cotton, the debt is deducted in the purchase itself, keeping first and second grade apart.",
        },
      },
    ],
    results: [
      {
        value: "2023",
        label: {
          pt: "implementação do campo à fábrica, no âmbito do ProEcon (GIZ) com a COMO Consult",
          en: "field-to-factory rollout, within GIZ's ProEcon with COMO Consult",
        },
        source: { pt: "Edson (Out 2026)", en: "Edson (Oct 2026)" },
      },
    ],
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "Os produtores de algodão ficam registados, com os insumos a crédito e as vendas de cada um ligadas ao seu perfil.",
          en: "Cotton farmers are registered, with each one's inputs on credit and sales linked to their profile.",
        },
      },
      {
        goal: 8,
        contribution: {
          pt: "O abate da dívida na compra torna transparente o que cada produtor recebeu e o que ainda devia pelos insumos.",
          en: "Deducting debt at purchase makes it transparent what each farmer received and what they still owed for inputs.",
        },
      },
      {
        goal: 12,
        contribution: {
          pt: "O algodão é seguido da compra ao armazém e à produção, com a qualidade classificada.",
          en: "Cotton is followed from purchase to storage and production, with its quality graded.",
        },
      },
    ],
    flow: [
      { pt: "Registo do produtor", en: "Farmer registration" },
      { pt: "Insumos a crédito", en: "Inputs on credit" },
      { pt: "Compra 1.ª / 2.ª + abate de dívida", en: "1st / 2nd grade purchase + debt deduction" },
      { pt: "Transporte", en: "Transport" },
      { pt: "Armazém", en: "Storage" },
      { pt: "Produção", en: "Production" },
      { pt: "Classificação da qualidade", en: "Quality grading" },
    ],
    images: [],
    links: [],
    order: 6,
  },

  // ───────────────────────────────────────────── Moz Agri (goats and meat)
  {
    slug: "moz-agri-fams-implementation",
    name: { pt: "Moz Agri — implementação do FAMS", en: "Moz Agri — FAMS implementation" },
    tagline: {
      pt: "Compra de caprinos e de carne no FAMS: produtores registados, animais por espécie e sexo, validação no campo, na fábrica e no matadouro.",
      en: "Goat and meat purchases in FAMS: registered farmers, animals by species and sex, validated in the field, the factory and the slaughterhouse.",
    },
    period: "2026",
    status: "production",
    categories: ["agritech"],
    tech: ["Laravel", "PHP", "MySQL"],
    role: {
      pt: "Implementador técnico e formador: configuração, formação no terreno e seguimento",
      en: "Technical implementer and trainer: configuration, on-site training and follow-up",
    },
    authorship: "consulting",
    client: "Moz Agri, LDA",
    partners: ["NIRAS (VaMoz Competir)"],
    problem: {
      pt: "A Moz Agri, em Chuala (Bárue, Manica), compra a pequenos produtores — incluindo cabritos e carne — e precisava de registar quem vende, o quê e quanto, ligando o campo à fábrica e ao matadouro.",
      en: "Moz Agri, in Chuala (Bárue, Manica), buys from smallholders — including goats and meat — and needed to record who sells what and how much, linking the field to the factory and the slaughterhouse.",
    },
    solution: {
      pt: "Missão presencial de cinco dias (26–30 de Janeiro de 2026) de configuração e formação, com validação em ambiente real: escritório, campo, fábrica e matadouro. Depois, o registo de produtos foi alargado a gado caprino e bovino (macho e fêmea), para que as compras de animais e de carne fiquem no FAMS. Seguiu-se uma missão de reforço e seguimento em Julho de 2026 e suporte por WhatsApp.",
      en: "A five-day on-site mission (26–30 January 2026) of configuration and training, validated in real settings: office, field, factory and slaughterhouse. Afterwards the product register was extended to goats and cattle (male and female), so that animal and meat purchases are recorded in FAMS. A reinforcement and follow-up mission followed in July 2026, with support over WhatsApp.",
    },
    decisions: [
      {
        title: { pt: "Animais registados por espécie e sexo", en: "Animals recorded by species and sex" },
        body: {
          pt: "Em vez de um produto genérico \"gado\", o registo de produtos distingue caprino e bovino, macho e fêmea, porque o preço e o destino do animal dependem disso.",
          en: "Instead of a generic \"livestock\" product, the product register tells goats from cattle, male from female, because the animal's price and destination depend on it.",
        },
      },
      {
        title: { pt: "Validar onde o trabalho acontece", en: "Validate where the work happens" },
        body: {
          pt: "A formação não ficou no escritório: o fluxo foi testado no campo, na fábrica e no matadouro, com os dados de treino limpos antes do arranque.",
          en: "Training did not stay in the office: the flow was tested in the field, the factory and the slaughterhouse, with training data cleaned before go-live.",
        },
      },
    ],
    results: [
      {
        value: "4 780",
        label: { pt: "produtores da Moz Agri no FAMS — eram 72 em Jan 2026", en: "Moz Agri farmers in FAMS — up from 72 in Jan 2026" },
        source: { pt: "Relatório técnico geral do FAMS para a NIRAS (Out 2025 – Jul 2026), dados dos painéis a 10 Set 2026", en: "FAMS general technical report to NIRAS (Oct 2025 – Jul 2026), dashboard data as of 10 Sep 2026" },
      },
      {
        value: "5",
        label: { pt: "dias de missão presencial em Manica, do escritório ao matadouro", en: "days of on-site mission in Manica, from office to slaughterhouse" },
        source: { pt: "Relatório de viagem (Jan 2026)", en: "Trip report (Jan 2026)" },
      },
    ],
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "Os produtores que vendem animais e carne à Moz Agri ficam registados, com o que cada um entregou.",
          en: "Farmers selling animals and meat to Moz Agri are registered, with what each one delivered.",
        },
      },
      {
        goal: 8,
        contribution: {
          pt: "Compras registadas em sistema dão transparência ao que cada produtor vende e recebe.",
          en: "Purchases recorded in the system make what each farmer sells and receives transparent.",
        },
      },
    ],
    flow: [
      { pt: "Registo do produtor", en: "Farmer registration" },
      { pt: "Compra de caprinos", en: "Goat purchase" },
      { pt: "Compra de carne", en: "Meat purchase" },
      { pt: "Fábrica e matadouro", en: "Factory and slaughterhouse" },
    ],
    images: [],
    links: [],
    order: 7,
  },

  // ───────────────────────────────────────────── VaMoz Competir
  {
    slug: "vamoz-competir",
    name: "VaMoz Competir – GIZ / NIRAS",
    tagline: {
      pt: "Componente de digitalização de um programa da GIZ: o FAMS implementado em cinco agronegócios em quatro províncias.",
      en: "Digitalisation component of a GIZ programme: FAMS rolled out to five agribusinesses across four provinces.",
    },
    period: "2025–2026",
    status: "production",
    categories: ["agritech"],
    tech: [],
    role: {
      pt: "Especialista Técnico Nacional em Digitalização (NIRAS/GIZ): implementação, formação e liderança técnica do FAMS",
      en: "National Short-Term Expert for Digitalisation (NIRAS/GIZ): FAMS implementation, training and technical lead",
    },
    authorship: "consulting",
    client: "GIZ",
    partners: ["NIRAS", "BMZ"],
    problem: {
      pt: "O VaMoz Competir (Fortalecimento da competitividade em cadeias de valor seleccionadas em Moçambique) é um projecto da GIZ encomendado pelo BMZ e cofinanciado pela UE, de Setembro de 2023 a Março de 2029, implementado pela NIRAS. Liga empresas-âncora do agronegócio a PME e pequenos produtores, e uma das suas linhas de trabalho apoia soluções digitais para a gestão da cadeia de abastecimento. Para ter crédito, compradores e relatórios fiáveis, as empresas apoiadas precisavam de dados digitais sobre os seus produtores e compras.",
      en: "VaMoz Competir (Strengthening competitiveness in selected value chains in Mozambique) is a GIZ project commissioned by BMZ and co-financed by the EU, running from September 2023 to March 2029 and implemented by NIRAS. It links lead agribusinesses with MSMEs and smallholder farmers, and one of its work streams supports digital solutions for supply chain management. To access credit, buyers and reliable reporting, the supported companies needed digital data on their farmers and purchases.",
    },
    solution: {
      pt: "Entre Outubro de 2025 e 15 de Dezembro de 2026 o Edson coordenou, pela Associação Empoderando Moçambique, a implementação do FAMS nas empresas apoiadas pela NIRAS, em duas fases: implementação inicial (Nov 2025 – Fev 2026) e missões de reforço e seguimento (Jul 2026). Liderou no terreno as missões na DREAM Agro (Lichinga/Lumbi), Green Agro Commodities (Nampula), PROIMAC (Maganja da Costa) e Moz Agri (Bárue); as restantes foram feitas por colegas da equipa. Em cada empresa: FAMS web e mobile, perfis de utilizador, módulos de Produtores, Formações, Inquéritos, Compras, Insumos e Crédito, e formação em registo de produtores com georreferenciação. A Companhia de Búzi não chegou a iniciar. A OLIMAX (copra) e a MHC (mel), também ligadas a este trabalho, têm estudos de caso próprios.",
      en: "Between October 2025 and 15 December 2026 Edson coordinated, for Associação Empoderando Moçambique, the FAMS rollout to the companies supported by NIRAS, in two phases: initial implementation (Nov 2025 – Feb 2026) and reinforcement and follow-up missions (Jul 2026). He led the field missions at DREAM Agro (Lichinga/Lumbi), Green Agro Commodities (Nampula), PROIMAC (Maganja da Costa) and Moz Agri (Bárue); the others were run by team colleagues. At each company: FAMS web and mobile, user profiles, the Farmers, Trainings, Surveys, Purchases, Inputs and Credit modules, and training in farmer registration with georeferencing. Companhia de Búzi did not start. OLIMAX (copra) and MHC (honey), also linked to this work, have their own case studies.",
    },
    decisions: [
      {
        title: { pt: "Um roteiro igual para todas as empresas", en: "The same playbook for every company" },
        body: {
          pt: "Dados em Excel estruturados para importação, configuração, formação no local e validação com dados reais. Um processo repetível permitiu cobrir seis empresas em quatro províncias em poucos meses.",
          en: "Excel data structured for import, configuration, on-site training and validation with real data. A repeatable process made it possible to cover six companies in four provinces within a few months.",
        },
      },
      {
        title: { pt: "Medir a adopção, não só a instalação", en: "Measuring adoption, not just installation" },
        body: {
          pt: "A segunda fase foi desenhada para ver o uso real nas três empresas com mais operação. O que se encontrou — dados acumulados nos dispositivos, registos duplicados, pouca rede — virou lista de melhorias do produto: alerta de duplicados na criação de produtores, painel de sincronização por agente e melhorias ao módulo de Formações.",
          en: "The second phase was designed to check real usage at the three companies with the most activity. What it found — data piling up on devices, duplicate records, poor coverage — became product improvements: a duplicate warning when creating farmers, a per-agent sync dashboard and improvements to the Trainings module.",
        },
      },
      {
        title: { pt: "Integrar com a GIZ/Reframe sem ligação directa", en: "Integrating with GIZ/Reframe without a direct link" },
        body: {
          pt: "Para a análise de formações da GIZ/Reframe, acordou-se uma troca por modelo Excel em vez de uma ligação entre sistemas: os técnicos lançam as listas de presença no FAMS e o sistema exporta o ficheiro consolidado. O FAMS ganhou uma matriz de presenças por produtor e por sessão, alinhada com o critério de conclusão (pelo menos 8 sessões).",
          en: "For GIZ/Reframe's training analysis, an Excel template exchange was agreed instead of a link between systems: technicians enter attendance lists in FAMS and the system exports the consolidated file. FAMS gained an attendance matrix per farmer and per session, aligned with the completion criterion (at least 8 sessions).",
        },
      },
      {
        title: { pt: "Acesso directo para quem financia e monitoriza", en: "Direct access for funders and M&E" },
        body: {
          pt: "A NIRAS e a equipa de Monitoria e Avaliação da GIZ receberam acesso ao FAMS para ver produtores por empresa e listas de presença directamente, sem depender de extracções manuais.",
          en: "NIRAS and GIZ's Monitoring and Evaluation team were given FAMS access to see farmers per company and attendance lists directly, without relying on manual exports.",
        },
      },
    ],
    results: [
      {
        value: "5 + 1",
        label: { pt: "empresas implementadas, mais uma adiada", en: "companies implemented, plus one postponed" },
        source: { pt: "Relatório de Implementação do FAMS, NIRAS", en: "FAMS Implementation Report, NIRAS" },
      },
      {
        value: "4",
        label: { pt: "províncias: Niassa, Nampula, Zambézia e Manica", en: "provinces: Niassa, Nampula, Zambézia and Manica" },
        source: { pt: "Relatório de Implementação do FAMS, NIRAS", en: "FAMS Implementation Report, NIRAS" },
      },
      {
        value: "13 300+",
        label: { pt: "produtores registados no FAMS nas cinco empresas implementadas", en: "farmers registered in FAMS across the five companies where it was rolled out" },
        source: { pt: "Relatório técnico geral do FAMS para a NIRAS (Out 2025 – Jul 2026), dados dos painéis a 10 Set 2026", en: "FAMS general technical report to NIRAS (Oct 2025 – Jul 2026), dashboard data as of 10 Sep 2026" },
      },
      {
        value: "740",
        label: { pt: "registos de presença consolidados no FAMS nas 3 primeiras sessões (GIZ/Reframe)", en: "attendance records consolidated in FAMS for the first 3 sessions (GIZ/Reframe)" },
        source: { pt: "Relatório técnico geral do FAMS para a NIRAS (Out 2025 – Jul 2026), dados dos painéis a 10 Set 2026", en: "FAMS general technical report to NIRAS (Oct 2025 – Jul 2026), dashboard data as of 10 Sep 2026" },
      },
    ],
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "Cadastro georreferenciado de mais de 13 300 produtores nas cinco empresas implementadas, com formações, inquéritos e compras para acompanhar a produtividade e o rendimento dos pequenos produtores.",
          en: "Georeferenced registration of more than 13,300 farmers across the five companies where it was rolled out, with trainings, surveys and purchases to follow smallholder productivity and income.",
        },
      },
      {
        goal: 9,
        primary: true,
        contribution: {
          pt: "A linha de trabalho do programa de soluções digitais para a gestão da cadeia de abastecimento passou a assentar no FAMS: os dados dos produtores e das compras ficam acessíveis à NIRAS e à equipa de Monitoria e Avaliação da GIZ.",
          en: "The programme's work stream on digital solutions for supply chain management now rests on FAMS: farmer and purchase data are directly accessible to NIRAS and GIZ's Monitoring and Evaluation team.",
        },
      },
      {
        goal: 8,
        contribution: {
          pt: "Compras e créditos de insumos registados digitalmente nas empresas-âncora, para pagamentos mais exactos e relatórios fiáveis que sustentam o acesso a crédito e compradores.",
          en: "Purchases and input credit recorded digitally at the lead companies, for more accurate payments and reliable reports that support access to credit and buyers.",
        },
      },
    ],
    images: [],
    links: [
      { label: { pt: "Ficha do projecto VaMoz Competir (GIZ, PDF)", en: "VaMoz Competir project factsheet (GIZ, PDF)" }, href: "https://www.giz.de/sites/default/files/media/pkb-document/2025-12/giz2025-en-vamoz-competir-factsheet.pdf" },
      { label: { pt: "VaMoz Competir na NIRAS", en: "VaMoz Competir at NIRAS" }, href: "https://library.niras.com/capstat/agri/inclusive-resilient-agriculture-market-systems" },
    ],
    order: 8,
  },

  // ───────────────────────────────────────────── ProEcon
  {
    slug: "proecon",
    name: "ProEcon – GIZ / COMO Consult",
    tagline: {
      pt: "O programa da GIZ onde o FAMS nasceu: implementação em dez agronegócios de quatro cadeias de valor.",
      en: "The GIZ programme where FAMS was born: rollout to ten agribusinesses in four value chains.",
    },
    period: "2021–2023",
    status: "archived",
    categories: ["agritech"],
    tech: [],
    role: {
      pt: "Consultor, formador e líder técnico do FAMS",
      en: "Consultant, trainer and FAMS technical lead",
    },
    authorship: "consulting",
    client: "GIZ",
    partners: ["COMO Consult"],
    problem: {
      pt: "No programa de promoção de empresas locais da GIZ, em que a COMO Consult é parceira de implementação, cada parceria com uma empresa procura melhorar a competitividade e beneficiar os pequenos produtores que lhe vendem — e a COMO destaca a digitalização, como códigos de barras, para dar transparência e rastreabilidade às cadeias. As empresas parceiras do ProEcon trabalhavam com milhares de pequenos produtores, mas registavam tudo em papel. A GIZ decidiu em 2020 criar um software próprio para elas, depois de avaliar cerca de 20 empresas.",
      en: "In GIZ's local company promotion programme, with COMO Consult as implementing partner, each company partnership aims to improve competitiveness and benefit the smallholders who sell to it — and COMO highlights digital solutions, such as barcodes, for transparency and traceability in supply chains. ProEcon's partner companies worked with thousands of smallholders but recorded everything on paper. In 2020 GIZ decided to build its own software for them, after assessing around 20 companies.",
    },
    solution: {
      pt: "Desde o lançamento do FAMS em Fevereiro de 2021 até Novembro de 2023, o Edson levou o sistema a dez agronegócios: levantamento de requisitos, migração de dados, configuração, formação e suporte. Os pedidos destes clientes deram origem a módulos que ele próprio desenvolveu — entre eles, em 2023, a fábrica de fibra de algodão da Sociedade de Mutuali.",
      en: "From the FAMS launch in February 2021 until November 2023, Edson took the system to ten agribusinesses: requirements, data migration, configuration, training and support. Requests from these clients became modules he built himself — among them, in 2023, the cotton fibre factory of Sociedade de Mutuali.",
    },
    decisions: [
      {
        title: { pt: "Implementar e programar na mesma equipa", en: "Implementing and coding in the same team" },
        body: {
          pt: "Como o implementador era também quem desenvolvia o sistema, os pedidos do terreno passavam rapidamente para novas versões do produto.",
          en: "Because the implementer was also the person building the system, field requests quickly became product releases.",
        },
      },
    ],
    results: [
      {
        value: "10",
        label: { pt: "agronegócios com o FAMS implementado", en: "agribusinesses with FAMS deployed" },
        source: { pt: "CV do Edson no formato GIZ", en: "Edson's CV in GIZ format" },
      },
      {
        value: "4",
        label: { pt: "cadeias de valor", en: "value chains" },
        source: { pt: "CV do Edson no formato GIZ", en: "Edson's CV in GIZ format" },
      },
      {
        value: "Fev 2021",
        label: { pt: "lançamento oficial do FAMS", en: "official FAMS launch" },
        source: { pt: "Nota da GIZ sobre o FAMS, 2023", en: "GIZ note on FAMS, 2023" },
      },
    ],
    sdgs: [
      {
        goal: 2,
        primary: true,
        contribution: {
          pt: "Dez agronegócios e quatro cadeias de valor passaram de registos em papel para o cadastro e acompanhamento digital dos pequenos produtores que lhes vendem.",
          en: "Ten agribusinesses in four value chains moved from paper records to digital registration and follow-up of the smallholders who sell to them.",
        },
      },
      {
        goal: 9,
        contribution: {
          pt: "O FAMS nasceu neste programa como infra-estrutura digital das empresas parceiras da GIZ, com rastreabilidade e códigos de barras para transparência na cadeia.",
          en: "FAMS was born in this programme as the digital infrastructure of GIZ's partner companies, with traceability and barcodes for transparency along the chain.",
        },
      },
    ],
    images: [],
    links: [
      {
        label: { pt: "COMO Consult — promoção de empresas locais em Moçambique e dos seus fornecedores", en: "COMO Consult — promoting local companies in Mozambique and their suppliers" },
        href: "https://como-consult.de/en/cases/promotionoflocalcompaniesinmozambiqueandtheirsuppliers/",
      },
    ],
    order: 12,
  },

  // ───────────────────────────────────────────── FAMS website
  {
    slug: "fams-website",
    name: { pt: "Site do FAMS", en: "FAMS website" },
    tagline: {
      pt: "Site comercial bilingue do FAMS, com planos, dispositivos, página do Mahala e novidades do produto sempre actualizadas.",
      en: "Bilingual FAMS marketing site, with plans, devices, a Mahala page and always up-to-date product news.",
    },
    period: "2024–2026",
    status: "production",
    categories: ["agritech"],
    tech: ["HTML/CSS", "JavaScript", "Bootstrap", "PHP", "GitHub Actions"],
    role: {
      pt: "Maior contribuidor: redesenho, páginas em português e inglês, visibilidade nos motores de busca e publicação",
      en: "Main contributor: redesign, Portuguese and English pages, search visibility and publishing",
    },
    authorship: "main",
    problem: {
      pt: "O FAMS precisava de uma montra para agronegócios — módulos, plugins, planos, dispositivos, newsletter e pedido de demonstração — separada da aplicação. Com o Mahala, precisava também de um caminho directo para o registo gratuito.",
      en: "FAMS needed a storefront for agribusinesses — modules, plugins, plans, devices, newsletter and demo requests — separate from the application. With Mahala, it also needed a direct path to free sign-up.",
    },
    solution: {
      pt: "Um site simples e rápido, com um formulário de contacto. Em 2026 o Edson redesenhou as páginas em português e inglês, acrescentou a página do Mahala, pré-visualizações por idioma ao partilhar ligações e um processo de publicação mais seguro.",
      en: "A simple, fast site with a contact form. In 2026 Edson redesigned the Portuguese and English pages, added the Mahala page, per-language previews when links are shared and a safer publishing process.",
    },
    decisions: [
      {
        title: { pt: "Novidades do produto sempre actualizadas", en: "Product news that is always up to date" },
        body: {
          pt: "A página de novidades vai buscar as versões directamente ao FAMS, com uma alternativa caso o servidor principal falhe. O site nunca fica desactualizado face ao produto.",
          en: "The news page pulls releases straight from FAMS, with a fallback if the main server fails. The site never falls behind the product.",
        },
      },
      {
        title: { pt: "Português e inglês com as mesmas páginas", en: "Portuguese and English with the same pages" },
        body: {
          pt: "As duas línguas têm exactamente as mesmas páginas. Sem ferramentas complicadas, qualquer pessoa da equipa consegue editar o texto.",
          en: "Both languages have exactly the same pages. With no complicated tooling, anyone on the team can edit the copy.",
        },
      },
      {
        title: { pt: "Tema escuro sem piscar", en: "Dark theme without a flash" },
        body: {
          pt: "O site lembra o tema escolhido e aplica-o logo ao abrir, sem um clarão branco.",
          en: "The site remembers the chosen theme and applies it as soon as it opens, without a white flash.",
        },
      },
      {
        title: { pt: "Publicação mais segura", en: "Safer publishing" },
        body: {
          pt: "A publicação bloqueia o acesso público a ficheiros internos e recusa pedidos desnecessários.",
          en: "Publishing blocks public access to internal files and rejects unneeded requests.",
        },
      },
    ],
    results: [
      {
        value: "2",
        label: { pt: "idiomas com páginas espelhadas (PT e EN)", en: "languages with mirrored pages (PT and EN)" },
        source: { pt: "código-fonte do projecto", en: "project source code" },
      },
      {
        value: "3",
        label: { pt: "edições da newsletter publicadas no site", en: "newsletter issues published on the site" },
        source: { pt: "código-fonte do projecto", en: "project source code" },
      },
    ],
    images: [
      {
        src: "/work/fams-website/01.webp",
        alt: {
          pt: "Página de dispositivos recomendados para o terreno, com filtros por pesagem e consumíveis",
          en: "Recommended field devices page, with filters for weighing and consumables",
        },
        width: 1440,
        height: 700,
        device: "desktop",
      },
      {
        src: "/work/fams-website/02.webp",
        alt: {
          pt: "Página de planos e preços do FAMS com o menu de navegação e o botão do FAMS Mahala",
          en: "FAMS plans and pricing page with the navigation menu and the FAMS Mahala button",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/fams-website/03.webp",
        alt: {
          pt: "Página de planos e preços do FAMS em telemóvel",
          en: "FAMS plans and pricing page on a phone",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "fams.co.mz", en: "fams.co.mz" }, href: "https://fams.co.mz" },
      { label: { pt: "Página do Mahala", en: "Mahala page" }, href: "https://fams.co.mz/mahala.html" },
    ],
    order: 13,
  },

  // ───────────────────────────────────────────── laravel-teams-logging
  {
    slug: "laravel-teams-logging",
    name: "laravel-teams-logging",
    tagline: {
      pt: "Ferramenta mantida pelo Edson que envia os alertas de erro do sistema para o Microsoft Teams, usada em produção pelo FAMS.",
      en: "Tool maintained by Edson that sends the system's error alerts to Microsoft Teams, used in production by FAMS.",
    },
    period: "2022",
    status: "production",
    categories: ["reliability"],
    tech: ["PHP", "Laravel"],
    role: {
      pt: "Mantenedor da ferramenta e publicação para outras equipas",
      en: "Tool maintainer and publisher for other teams",
    },
    authorship: "contributor",
    problem: {
      pt: "A equipa do FAMS precisava de saber dos erros nos servidores dos clientes quando aconteciam, sem montar um sistema de monitorização complexo. A ferramenta original, de 2018, deixou de servir a versão do sistema que o FAMS usava.",
      en: "The FAMS team needed to know about errors on client servers as they happened, without running a complex monitoring system. The original 2018 tool no longer worked with the version of the system FAMS used.",
    },
    solution: {
      pt: "Em Novembro de 2022 o Edson pegou na ferramenta original, de Sabar Tampubolon, corrigiu-a, melhorou o aspecto das mensagens, refez os ícones por nível de gravidade e publicou-a para outras equipas usarem. O FAMS usa-a como canal de alertas, que se liga ou desliga por configuração.",
      en: "In November 2022 Edson took Sabar Tampubolon's original tool, fixed it, improved how the messages look, redid the icons per severity level and published it for other teams to use. FAMS uses it as an alert channel that can be switched on or off by configuration.",
    },
    decisions: [
      {
        title: { pt: "Liga-se sem mexer no sistema", en: "Plugs in without touching the system" },
        body: {
          pt: "Basta uma linha de configuração para ligar os alertas, sem alterar o código do sistema.",
          en: "A single configuration line switches the alerts on, without changing the system's code.",
        },
      },
      {
        title: { pt: "Cor e ícone por gravidade", en: "Colour and icon per severity" },
        body: {
          pt: "Cada nível, de simples informação a emergência, tem cor e ícone próprios, para distinguir um aviso de uma falha no meio da conversa.",
          en: "Each level, from simple information to emergency, has its own colour and icon, so a warning is easy to tell from a failure in the chat.",
        },
      },
      {
        title: { pt: "Activação por ambiente", en: "Enabled per environment" },
        body: {
          pt: "No FAMS o canal só fica activo quando está ligado na configuração, para os servidores de teste não encherem a conversa.",
          en: "In FAMS the channel is only active when switched on in the configuration, so test servers don't flood the chat.",
        },
      },
    ],
    results: [
      {
        value: "113",
        label: { pt: "instalações por outras equipas", en: "installs by other teams" },
        source: { pt: "packagist.org, consultado em 29/09/2026", en: "packagist.org, checked 29 Sep 2026" },
        url: "https://packagist.org/packages/edsonjorgef1/laravel-teams-logging",
      },
      {
        value: "FAMS",
        label: { pt: "usado em produção no sistema central", en: "used in production by the central system" },
        source: { pt: "código-fonte do projecto", en: "project source code" },
      },
    ],
    images: [
      {
        src: "/work/laravel-teams-logging/01.webp",
        alt: {
          pt: "Repositório da ferramenta no GitHub, com a indicação de que parte do projecto original",
          en: "The tool's repository on GitHub, marked as derived from the original project",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/laravel-teams-logging/02.webp",
        alt: {
          pt: "Página da ferramenta no Packagist, com instruções de instalação, dependências e estatísticas de utilização",
          en: "The tool's page on Packagist, with install instructions, dependencies and usage statistics",
        },
        width: 1440,
        height: 790,
        device: "desktop",
      },
    ],
    links: [
      { label: { pt: "GitHub", en: "GitHub" }, href: "https://github.com/Edsonjorgef1/laravel-teams-logging" },
      { label: { pt: "Packagist", en: "Packagist" }, href: "https://packagist.org/packages/edsonjorgef1/laravel-teams-logging" },
    ],
    order: 14,
  },
];
