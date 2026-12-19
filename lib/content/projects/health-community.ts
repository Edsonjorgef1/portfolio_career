import type { Project } from "@/types/content";

export const projects: Project[] = [
  // ───────────────────────── Consultare ─────────────────────────
  {
    slug: "consultare",
    name: "Consultare",
    tagline: {
      pt: "Conteúdo de primeiros socorros da app Consultare, pensado para funcionar sem internet.",
      en: "First-aid content for the Consultare app, designed to work without internet.",
    },
    period: "2019–2021",
    status: "production",
    categories: ["health", "offline-first"],
    tech: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap", "Azure DevOps"],
    role: {
      pt: "Programador principal do backend e do back-office",
      en: "Lead developer of the backend and back-office",
    },
    authorship: "main",
    client: "EQUIP Moçambique",
    partners: ["Associação Empoderando Moçambique"],
    problem: {
      pt: "Perante acidentes domésticos comuns (mordeduras, queimaduras, traumatismos, intoxicações) falta informação fiável de primeiros socorros, muitas vezes sem internet. A app precisava de conteúdo médico estruturado e de o ter disponível no telemóvel mesmo offline.",
      en: "For common household accidents (bites, burns, injuries, poisoning) reliable first-aid information is scarce, and often there is no internet. The app needed structured medical content that stays available on the phone offline.",
    },
    solution: {
      pt: "Construí o sistema que alimenta a app móvel e a web app: categorias, incidentes com sintomas, tratamentos passo-a-passo e prevenções, destaques e informações de saúde pública. O painel de gestão permite à equipa de conteúdo editar tudo isto, ordenar passos e publicar ou retirar conteúdo sem o apagar. A app móvel e a web app são da equipa.",
      en: "I built the system that feeds the mobile app and the web app: categories, incidents with symptoms, step-by-step treatments and prevention, featured items and public-health information. The management panel lets the content team edit all of it, reorder steps and publish or withdraw content without deleting it. The mobile and web apps were built by the team.",
    },
    decisions: [
      {
        title: {
          pt: "Todo o conteúdo disponível offline",
          en: "All content available offline",
        },
        body: {
          pt: "A app descarrega o conteúdo completo de uma só vez e guarda-o no telemóvel, para funcionar sem rede.",
          en: "The app downloads the full content in one go and stores it on the phone, so it works without a network.",
        },
      },
      {
        title: {
          pt: "Ícones incluídos com o conteúdo",
          en: "Icons shipped with the content",
        },
        body: {
          pt: "Os ícones de categorias e destaques seguem junto com o conteúdo, o que permite um \"pacote de ícones\" descarregável e ilustrações offline.",
          en: "Category and featured-item icons travel with the content, enabling a downloadable \"icon pack\" and offline illustrations.",
        },
      },
      {
        title: {
          pt: "Só sincroniza quando há novidades",
          en: "Syncs only when there is something new",
        },
        body: {
          pt: "A app pergunta a data da última alteração e só volta a descarregar quando há conteúdo novo.",
          en: "The app asks for the last change date and only downloads again when there is new content.",
        },
      },
      {
        title: {
          pt: "Prevenções partilhadas entre incidentes",
          en: "Prevention tips shared across incidents",
        },
        body: {
          pt: "A mesma prevenção serve vários incidentes, sem ser repetida em cada um.",
          en: "The same prevention tip serves many incidents, without being repeated for each one.",
        },
      },
      {
        title: {
          pt: "Retirar em vez de apagar",
          en: "Withdraw instead of delete",
        },
        body: {
          pt: "Categorias e incidentes podem ser retirados da app sem perder o conteúdo revisto.",
          en: "Categories and incidents can be removed from the app without losing reviewed content.",
        },
      },
    ],
    results: [
      {
        value: "158",
        label: { pt: "incidentes no back-office (80 activos)", en: "incidents in the back-office (80 active)" },
        source: {
          pt: "painel de administração, captura de Julho 2024",
          en: "admin dashboard, July 2024 screenshot",
        },
      },
      {
        value: "366",
        label: { pt: "ícones inseridos", en: "icons uploaded" },
        source: {
          pt: "painel de administração, captura de Julho 2024",
          en: "admin dashboard, July 2024 screenshot",
        },
      },
    ],
    learnings: {
      pt: "Desenhar um sistema para uma app offline: conteúdo completo no telemóvel e uma data de actualização para decidir quando sincronizar.",
      en: "Designing a system for an offline app: full content on the phone and an update date to decide when to sync.",
    },
    sdgs: [
      {
        goal: 3,
        primary: true,
        contribution: {
          pt: "Informação de primeiros socorros estruturada — sintomas, tratamentos passo-a-passo e prevenção — disponível no telemóvel mesmo sem internet, para acidentes domésticos e doenças comuns.",
          en: "Structured first-aid information — symptoms, step-by-step treatments and prevention — available on the phone even without internet, for household accidents and common diseases.",
        },
      },
    ],
    images: [
      {
        src: "/work/consultare/01.webp",
        alt: {
          pt: "Página inicial do Consultare com três telemóveis a mostrar categorias de incidentes e um tratamento passo-a-passo",
          en: "Consultare home page with three phones showing incident categories and a step-by-step treatment",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/consultare/02.webp",
        alt: {
          pt: "Painel do back-office com contagens de ícones, categorias, incidentes e destaques, e menu de gestão de conteúdo",
          en: "Back-office dashboard with counts of icons, categories, incidents and featured items, plus the content menu",
        },
        width: 1600,
        height: 915,
        device: "desktop",
      },
      {
        src: "/work/consultare/03.webp",
        alt: {
          pt: "Web app num portátil com incidentes em destaque: COVID-19, cólera, HIV/SIDA, malária e diabetes",
          en: "Web app on a laptop showing featured topics: COVID-19, cholera, HIV/AIDS, malaria and diabetes",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/consultare/04.webp",
        alt: {
          pt: "Secção do site que apresenta a versão móvel e a versão web do Consultare",
          en: "Site section presenting the Consultare mobile and web versions",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/consultare/05.webp",
        alt: {
          pt: "Web app no telemóvel com o aviso de uso offline e o botão para descarregar o pacote de ícones",
          en: "Mobile web app with the offline notice and the button to download the icon pack",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/consultare/06.webp",
        alt: {
          pt: "Quatro ecrãs da app Consultare: incidentes, tipos de queimadura, pesquisa por incidente e doenças transmissíveis, com ícones grandes",
          en: "Four Consultare app screens: incidents, burn types, incident search and communicable diseases, with large icons",
        },
        width: 1600,
        height: 739,
        device: "desktop",
      },
    ],
    links: [
      { label: { pt: "Site do Consultare", en: "Consultare website" }, href: "https://consultare.app" },
      { label: { pt: "Web app", en: "Web app" }, href: "https://web.consultare.app" },
      { label: { pt: "Consultare no Google Play", en: "Consultare on Google Play" }, href: "https://play.google.com/store/apps/details?id=org.equipmoz.consultare" },
      { label: { pt: "Página do projecto na Equip Moçambique", en: "Project page at Equip Mozambique" }, href: "https://equipmoz.org/projects/tech-team/consultare-health-app/" },
    ],
    featured: false,
    order: 40,
  },

  // ───────────────────────── JURIS ─────────────────────────
  {
    slug: "juris",
    name: "JURIS",
    tagline: {
      pt: "A lei moçambicana em linguagem simples, com denúncias anónimas e, desde 30 de Setembro de 2026, o Juris Bot no WhatsApp — construí grande parte do sistema e do painel de gestão e hoje supervisiono a equipa técnica.",
      en: "Mozambican law in plain language, with anonymous reporting and, since 30 September 2026, the Juris Bot on WhatsApp — I built much of the system and management panel and now supervise the technical team.",
    },
    period: "2020–2026",
    status: "production",
    categories: ["govtech"],
    tech: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap", "HTML/CSS", "GitHub Actions"],
    role: {
      pt: "Supervisor do departamento técnico que mantém o projecto; antes, programador backend (sistema e painel de administração) e primeira versão do website",
      en: "Supervisor of the technical department that maintains the project; earlier, backend developer (system and admin panel) and first version of the website",
    },
    authorship: "contributor",
    client: "EQUIP Moçambique",
    partners: ["AMAC", "Woord en Daad", "Mozilla IRL Fund", "African Union Civic Tech Fund 2.0"],
    problem: {
      pt: "Grande parte da população não conhece as leis que a protegem, e os textos legais são difíceis de ler. Quem sofre uma injustiça precisa de a poder denunciar sem se expor.",
      en: "Much of the population does not know the laws that protect them, and legal texts are hard to read. People facing injustice need a way to report it without exposing themselves.",
    },
    solution: {
      pt: "Fui o primeiro programador a seguir ao arranque do projecto: construí a gestão de leis, categorias e perguntas com ilustração e áudio, curiosidades, quiz, e o módulo de denúncias com código de acompanhamento. Acrescentei notificações por email e no painel, e a ligação ao bot de WhatsApp. No website fiz a newsletter, o formulário de contacto e, em 2024, a publicação automática. Hoje supervisiono o departamento técnico que mantém o JURIS em produção. O projecto ganhou novas proporções com o Juris Bot, um novo sistema de chat no WhatsApp lançado a 30 de Setembro de 2026: basta guardar o número e perguntar, e o bot responde em linguagem simples citando a lei e os artigos de referência, com o aviso de que é informação legal e não aconselhamento jurídico.",
      en: "I was the first developer after the project started: I built the management of laws, categories and Q&A with illustrations and audio, trivia, quizzes, and the reporting module with tracking codes. I added email and in-panel notifications, and the connection to the WhatsApp bot. On the website I built the newsletter, contact form and, in 2024, automated publishing. Today I supervise the technical department that keeps JURIS in production. The project took on new proportions with Juris Bot, a new chat system on WhatsApp launched on 30 September 2026: save the number and ask, and the bot answers in plain language citing the law and the articles it relies on, with a notice that it is legal information, not legal advice.",
    },
    decisions: [
      {
        title: {
          pt: "Actualizações só quando há novidades",
          en: "Updates only when something changed",
        },
        body: {
          pt: "A app verifica a data da última alteração em leis, categorias, perguntas e curiosidades e só descarrega quando há novidades.",
          en: "The app checks the latest change date across laws, categories, questions and trivia and only downloads when something changed.",
        },
      },
      {
        title: {
          pt: "Denúncias anónimas com código de acompanhamento",
          en: "Anonymous reports with a tracking code",
        },
        body: {
          pt: "Qualquer pessoa pode submeter e consultar uma denúncia através de um código, sem criar conta nem ligar a denúncia à sua identidade.",
          en: "Anyone can submit and check a report using a code, without creating an account or tying the report to their identity.",
        },
      },
      {
        title: {
          pt: "Notificações em dois canais",
          en: "Two-channel notifications",
        },
        body: {
          pt: "Aviso no painel e email aos envolvidos, com email como alternativa quando o SMS falha.",
          en: "An in-panel alert and email to those involved, with email as fallback when SMS fails.",
        },
      },
      {
        title: {
          pt: "Conversa do bot retomada onde ficou",
          en: "Bot conversation resumes where it left off",
        },
        body: {
          pt: "O sistema guarda o passo em que cada contacto está, para o bot retomar a conversa onde ficou.",
          en: "The system stores each contact's current step so the bot can resume the conversation where it left off.",
        },
      },
    ],
    results: [
      {
        value: "30 Set 2026",
        label: { pt: "lançamento do Juris Bot, o novo sistema de chat no WhatsApp", en: "launch of Juris Bot, the new chat system on WhatsApp" },
        source: { pt: "informação do Edson, supervisor técnico do projecto (4 Out 2026)", en: "information from Edson, the project's technical supervisor (4 Oct 2026)" },
      },
      {
        value: "10 mil+",
        label: { pt: "downloads da app Android", en: "Android app downloads" },
        source: { pt: "Google Play, página da app (Out 2026)", en: "Google Play, app page (Oct 2026)" },
        url: "https://play.google.com/store/apps/details?id=org.equipmoz.juris",
      },
    ],
    learnings: {
      pt: "Passar de gestão simples de conteúdo para um sistema com notificações, controlo de acesso e sincronização para uma app offline; e a minha primeira publicação automática.",
      en: "Moving from plain content management to a system with notifications, access control and sync for an offline app; and my first automated publishing.",
    },
    sdgs: [
      {
        goal: 16,
        primary: true,
        contribution: {
          pt: "A lei moçambicana em linguagem simples, denúncias anónimas com código de acompanhamento e, desde 2026, um bot no WhatsApp que responde citando os artigos da lei.",
          en: "Mozambican law in plain language, anonymous reports with a tracking code and, since 2026, a WhatsApp bot that answers citing the articles of the law.",
        },
      },
      {
        goal: 5,
        contribution: {
          pt: "Conteúdo gratuito sobre direito de família, violência doméstica e uniões prematuras, na app, no site e pelo WhatsApp, com perguntas ilustradas e áudio.",
          en: "Free content on family law, domestic violence and early marriage, on the app, website and WhatsApp, with illustrated questions and audio.",
        },
      },
    ],
    images: [
      {
        src: "/work/juris/01.webp",
        alt: {
          pt: "Página inicial do Juris: \"Lei de forma Simplificada\", com botões para baixar a app e ver campanhas",
          en: "Juris home page: \"Law made simple\", with buttons to download the app and view campaigns",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/juris/06.webp",
        alt: {
          pt: "Campanha do Juris Bot: conversa no WhatsApp em que o bot responde sobre multas do Código da Estrada, citando os artigos da lei",
          en: "Juris Bot campaign: a WhatsApp chat in which the bot answers about Highway Code fines, citing the articles of the law",
        },
        width: 1080,
        height: 1080,
        device: "mobile",
      },
      {
        src: "/work/juris/07.webp",
        alt: {
          pt: "Instruções para usar o Juris Bot: guardar o número oficial, abrir uma conversa no WhatsApp e fazer uma pergunta sobre as leis moçambicanas",
          en: "How to use Juris Bot: save the official number, open a WhatsApp chat and ask a question about Mozambican law",
        },
        width: 1080,
        height: 1080,
        device: "mobile",
      },
      {
        src: "/work/juris/08.webp",
        alt: {
          pt: "Banner de lançamento do Juris Bot — «Esclareça as suas dúvidas sobre as leis moçambicanas pelo WhatsApp» — com os parceiros do projecto",
          en: "Juris Bot launch banner — “Get answers about Mozambican law on WhatsApp” — with the project partners",
        },
        width: 659,
        height: 1600,
        device: "mobile",
      },
      {
        src: "/work/juris/09.webp",
        alt: {
          pt: "Cartaz com o código QR que abre a conversa com o Juris Bot no WhatsApp",
          en: "Poster with the QR code that opens the Juris Bot chat on WhatsApp",
        },
        width: 1080,
        height: 1516,
        device: "mobile",
      },
      {
        src: "/work/juris/10.webp",
        alt: {
          pt: "Bolo com a marca do Juris Bot na cerimónia de lançamento, a 30 de Setembro de 2026",
          en: "Cake with the Juris Bot brand at the launch ceremony on 30 September 2026",
        },
        width: 1600,
        height: 1066,
        device: "desktop",
      },
      {
        src: "/work/juris/02.webp",
        alt: {
          pt: "Secção \"Sobre o Projecto Juris\" com a app num telemóvel a mostrar uma pergunta ilustrada sobre direito à terra",
          en: "\"About the Juris project\" section with the app on a phone showing an illustrated land-rights question",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/juris/03.webp",
        alt: {
          pt: "Grelha de leis disponíveis: família, terra, trabalho, consumidor, violência doméstica e uniões prematuras",
          en: "Grid of available laws: family, land, labour, consumer, domestic violence and early marriage",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/juris/04.webp",
        alt: {
          pt: "Secção de download da app Juris para iOS e Android",
          en: "Juris app download section for iOS and Android",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/juris/05.webp",
        alt: {
          pt: "Página inicial do Juris no telemóvel",
          en: "Juris home page on a phone",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "Site do Juris", en: "Juris website" }, href: "https://juris.co.mz" },
      { label: { pt: "JURIS no Google Play", en: "JURIS on Google Play" }, href: "https://play.google.com/store/apps/details?id=org.equipmoz.juris" },
      { label: { pt: "Página do projecto na Equip Moçambique", en: "Project page at Equip Mozambique" }, href: "https://equipmoz.org/projects/tech-team/juris-law-rights-app/" },
    ],
    featured: true,
    order: 2,
  },

  // ───────────────────────── Fonte da Vida ─────────────────────────
  {
    slug: "fonte-da-vida",
    name: "Fonte da Vida",
    tagline: {
      pt: "Recursos cristãos gratuitos em línguas africanas — fui o programador principal do sistema e do painel de gestão.",
      en: "Free Christian resources in African languages — I was the main developer of the system and management panel.",
    },
    period: "2021–2022",
    status: "production",
    categories: ["community"],
    tech: ["Laravel", "PHP", "MySQL", "Livewire", "JavaScript", "Node.js", "WhatsApp Cloud API", "GitHub Actions"],
    role: {
      pt: "Programador principal do sistema e do painel de administração (2021–22)",
      en: "Main developer of the system and admin panel (2021–22)",
    },
    authorship: "main",
    client: "EQUIP Moçambique",
    problem: {
      pt: "Igrejas e pregadores precisavam de publicar pregações e recursos para a app móvel, e a equipa precisava de gerir países, línguas, organizações e licenças. O sistema anterior já não servia.",
      en: "Churches and preachers needed to publish sermons and resources for the mobile app, and the team needed to manage countries, languages, organisations and licences. The previous system no longer fit.",
    },
    solution: {
      pt: "Migrei os dados do sistema anterior e construí o sistema que alimenta a app e o painel de gestão: pregações por pastor e organização, áudio com duração, fotos e ficheiros, localização da igreja, e gestão de línguas, recursos, vídeos e licenças. Os pregadores entram pela app com uma conta própria. O bot de WhatsApp, que envia a Bíblia em áudio, é da equipa; o meu contributo aí foi a publicação de testes.",
      en: "I migrated the data from the previous system and built the system behind the app and the management panel: sermons per pastor and organisation, audio with duration, photos and files, church location, and management of languages, resources, videos and licences. Preachers sign in through the app with their own account. The WhatsApp bot, which sends the audio Bible, is the team's work; my part there was the test publishing.",
    },
    decisions: [
      {
        title: {
          pt: "Contas separadas para pregadores",
          en: "Separate accounts for preachers",
        },
        body: {
          pt: "Os pregadores entram pela app com contas próprias, separadas das contas de administrador do painel — as duas nunca se misturam.",
          en: "Preachers sign in through the app with their own accounts, separate from the panel's admin accounts — the two never mix.",
        },
      },
      {
        title: {
          pt: "Terminar sessão em todos os dispositivos",
          en: "Sign out from all devices",
        },
        body: {
          pt: "Ao sair, a app termina todas as sessões do pregador, o que simplifica o suporte quando um telemóvel se perde.",
          en: "On sign-out the app ends all of the preacher's sessions, which simplifies support when a phone is lost.",
        },
      },
      {
        title: {
          pt: "Migrar o sistema anterior em vez de recomeçar",
          en: "Migrating the previous system instead of starting over",
        },
        body: {
          pt: "Importei os dados existentes para manter livros, pregações e recursos já publicados.",
          en: "I imported the existing data to keep books, sermons and resources already published.",
        },
      },
    ],
    results: [
      {
        value: "15",
        label: { pt: "línguas disponíveis", en: "languages available" },
        source: { pt: "código-fonte do projecto", en: "project source code" },
      },
      {
        value: "50 mil+",
        label: { pt: "downloads da app Android", en: "Android app downloads" },
        source: { pt: "Google Play, página da app (Out 2026)", en: "Google Play, app page (Oct 2026)" },
        url: "https://play.google.com/store/apps/details?id=com.equipmozambique.fontedavida",
      },
    ],
    learnings: {
      pt: "Contas separadas para clientes móveis e migrar dados de um sistema anterior sem perder conteúdo.",
      en: "Separate accounts for mobile users, and migrating data from a previous system without losing content.",
    },
    images: [
      {
        src: "/work/fonte-da-vida/01.webp",
        alt: {
          pt: "Página inicial da Fonte da Vida: Bíblia em áudio com texto sincronizado, com um telemóvel a mostrar Mateus 1",
          en: "Fonte da Vida home page: audio Bible with synced text, with a phone showing Matthew 1",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/fonte-da-vida/02.webp",
        alt: {
          pt: "Página inicial da Fonte da Vida no telemóvel",
          en: "Fonte da Vida home page on a phone",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/fonte-da-vida/03.webp",
        alt: {
          pt: "Ecrã inicial da app Fonte da Vida com o devocional do dia e atalhos para eventos, vídeos e favoritos",
          en: "Fonte da Vida app home screen with the daily devotional and shortcuts to events, videos and favourites",
        },
        width: 1080,
        height: 1728,
        device: "mobile",
      },
      {
        src: "/work/fonte-da-vida/04.webp",
        alt: {
          pt: "Imagem da loja de apps: mais de 10 línguas, incluindo português, inglês, chewa, chopi, lomwe, macua, ndau e ronga",
          en: "App store image: more than 10 languages, including Portuguese, English, Chewa, Chopi, Lomwe, Makhuwa, Ndau and Ronga",
        },
        width: 1080,
        height: 1920,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "Site da Fonte da Vida", en: "Fonte da Vida website" }, href: "https://fontedavida.org" },
      { label: { pt: "Fonte da Vida no Google Play", en: "Fonte da Vida on Google Play" }, href: "https://play.google.com/store/apps/details?id=com.equipmozambique.fontedavida" },
      { label: { pt: "Página do projecto na Equip Moçambique", en: "Project page at Equip Mozambique" }, href: "https://equipmoz.org/projects/tech-team/fountain-of-life-bible-app/" },
    ],
    order: 42,
  },

  // ───────────────────────── Kukura ─────────────────────────
  {
    slug: "kukura",
    name: "Kukura",
    tagline: {
      pt: "Plataforma para organizações comunitárias provarem impacto e captarem fundos — sistema de apoio, publicação automática e verificação de contas.",
      en: "A platform for community organisations to prove impact and raise funds — supporting system, automated publishing and account verification.",
    },
    period: "2024–2026",
    status: "production",
    categories: ["community"],
    tech: ["Laravel", "PHP", "MySQL", "Ionic", "Angular", "Capacitor", "Twilio", "Docker", "GitHub Actions"],
    role: {
      pt: "Backend e publicação: criei o sistema de apoio à app, a publicação automática e a verificação por email/SMS; revisão e integração do trabalho da equipa",
      en: "Backend and publishing: created the system behind the app, automated publishing and email/SMS verification; review and integration of the team's work",
    },
    authorship: "contributor",
    client: "EQUIP Moçambique",
    partners: ["ECO-MICAIA"],
    problem: {
      pt: "Organizações da sociedade civil em Moçambique têm dificuldade em formalizar processos, mostrar impacto e chegar a doadores. Precisam de uma ferramenta simples, no telemóvel.",
      en: "Civil-society organisations in Mozambique struggle to formalise processes, show impact and reach donors. They need a simple tool on the phone.",
    },
    solution: {
      pt: "A app móvel é da equipa: perfil da organização, questionário de avaliação, biblioteca de recursos e causas. Eu criei o sistema de apoio em 2024, montei a publicação automática com testes, e implementei o registo com verificação por email e SMS e a recuperação de senha. Revejo e integro o trabalho da equipa no sistema. O projecto começou como protótipo \"Doar Para Transformar\" (DPT App), feito por um colega, e foi renomeado Kukura.",
      en: "The mobile app is the team's work: organisation profile, assessment questionnaire, resource library and causes. I created the supporting system in 2024, set up automated publishing with tests, and implemented sign-up with email and SMS verification and password recovery. I review and merge the team's work on the system. The project started as the \"Doar Para Transformar\" prototype (DPT App), built by a colleague, and was renamed Kukura.",
    },
    decisions: [
      {
        title: {
          pt: "Verificação por email e SMS em paralelo",
          en: "Email and SMS verification in parallel",
        },
        body: {
          pt: "O código de verificação segue pelos dois canais; se um falhar, o outro chega. O email sozinho não era fiável em produção.",
          en: "The verification code goes out on both channels; if one fails, the other arrives. Email alone was not reliable in production.",
        },
      },
      {
        title: {
          pt: "Números moçambicanos aceites em qualquer formato",
          en: "Mozambican numbers accepted in any format",
        },
        body: {
          pt: "O número é uniformizado antes do envio, porque os utilizadores escrevem-no de várias formas.",
          en: "The number is standardised before sending, because users type it in many formats.",
        },
      },
      {
        title: {
          pt: "Publicação automática sem servidor dedicado",
          en: "Automated publishing without a dedicated server",
        },
        body: {
          pt: "Cada nova versão é publicada e testada automaticamente, num alojamento simples e barato.",
          en: "Each new version is published and tested automatically, on simple, low-cost hosting.",
        },
      },
      {
        title: {
          pt: "Biblioteca de recursos partilhada",
          en: "Shared resource library",
        },
        body: {
          pt: "A app e o sistema usam os mesmos conteúdos, para os recursos não divergirem.",
          en: "The app and the system use the same content, so the resources never drift apart.",
        },
      },
    ],
    results: [],
    learnings: {
      pt: "A fiabilidade do email em produção pede um segundo canal; e a publicação automática em alojamento simples exige muitas iterações até ficar estável.",
      en: "Email reliability in production calls for a second channel; and automated publishing on simple hosting takes many iterations to get stable.",
    },
    sdgs: [
      {
        goal: 17,
        primary: true,
        contribution: {
          pt: "Perfil da organização, questionário de avaliação e causas dão às organizações da sociedade civil uma forma de provar impacto e de chegar a doadores.",
          en: "An organisation profile, an assessment questionnaire and causes give civil-society organisations a way to prove impact and reach donors.",
        },
      },
      {
        goal: 10,
        contribution: {
          pt: "Pequenas organizações fora dos grandes centros ganham um canal digital de captação numa app para o telemóvel.",
          en: "Small organisations outside the main cities gain a digital fundraising channel in an app on the phone.",
        },
      },
    ],
    images: [
      {
        src: "/work/kukura/01.webp",
        alt: {
          pt: "Página inicial do Kukura: \"A Sua Comunidade Precisa de Si Agora\", com links para Google Play e App Store",
          en: "Kukura home page: \"Your community needs you now\", with Google Play and App Store links",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/kukura/02.webp",
        alt: {
          pt: "Página inicial do Kukura no telemóvel",
          en: "Kukura home page on a phone",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/kukura/03.webp",
        alt: {
          pt: "Ecrã de login da app Kukura com email, senha e opção de criar conta",
          en: "Kukura app login screen with email, password and create-account option",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [{ label: { pt: "Site do Kukura", en: "Kukura website" }, href: "https://kukura.co.mz" }],
    featured: true,
    order: 3,
  },

  // ───────────────────────── H-Link ─────────────────────────
  {
    slug: "hlink",
    name: "H-Link",
    tagline: {
      pt: "Sistema para referenciar pacientes entre unidades sanitárias, com filtro por camas, testes e ventiladores disponíveis.",
      en: "A system to refer patients between health facilities, filtered by available beds, tests and ventilators.",
    },
    period: "2021–2022",
    status: "archived",
    categories: ["health"],
    tech: ["Laravel", "PHP", "MySQL", "Ionic"],
    role: {
      pt: "Programador principal do backend e do painel de administração",
      en: "Main developer of the backend and admin panel",
    },
    authorship: "main",
    client: "EQUIP Moçambique",
    problem: {
      pt: "Durante a COVID-19, profissionais de saúde e agentes comunitários precisavam de encontrar depressa uma unidade com cama, teste ou ventilador disponível, e de referir o paciente de forma rastreável. Hospitais, clínicas e farmácias quase não comunicam entre si, por isso quem não é atendido num sítio é mandado de porta em porta. A ideia nasceu em 2020, quando a equipa técnica participou num hackathon global lançado pelo MIT sobre sistemas de saúde africanos na pandemia.",
      en: "During COVID-19, health workers and community health agents needed to quickly find a facility with a free bed, test or ventilator, and refer the patient in a traceable way. Hospitals, clinics and pharmacies barely communicate, so people turned away in one place are sent from door to door. The idea started in 2020, when the tech team took part in a global MIT-initiated hackathon on African health systems during the pandemic.",
    },
    solution: {
      pt: "Sistema consumido pela app móvel da equipa: registo e entrada de utilizadores, lista de unidades por país e por distância, criação da referência com os dados do paciente, e confirmação pela unidade receptora, que então vê a localização de origem e destino. Um painel permite aprovar utilizadores novos e gerir as unidades sanitárias.",
      en: "A system used by the team's mobile app: user sign-up and login, facilities by country and distance, referral creation with patient data, and confirmation by the receiving facility, which then sees origin and destination locations. An admin panel approves new users and manages facilities.",
    },
    decisions: [
      {
        title: {
          pt: "Só a unidade receptora confirma a referência",
          en: "Only the receiving facility can confirm a referral",
        },
        body: {
          pt: "Um utilizador de outra unidade não consegue aceitar a referência.",
          en: "A user from another facility cannot accept the referral.",
        },
      },
      {
        title: {
          pt: "Contas pendentes até aprovação",
          en: "Accounts pending until approved",
        },
        body: {
          pt: "Quem se regista pela app só entra depois de um administrador aprovar, com email de aprovação ou rejeição — os dados são de pacientes.",
          en: "Users registering through the app can only sign in after an admin approves them, with an approval or rejection email — the data is patient data.",
        },
      },
      {
        title: {
          pt: "Filtro por recursos e distância",
          en: "Filtering by resources and distance",
        },
        body: {
          pt: "As unidades são filtradas por disponibilidade de cama, teste e ventilador e ordenadas pela distância ao utilizador.",
          en: "Facilities are filtered by bed, test and ventilator availability and ordered by distance from the user.",
        },
      },
      {
        title: {
          pt: "Preparado para vários países",
          en: "Ready for several countries",
        },
        body: {
          pt: "Filtro por país, para poder crescer além de Moçambique.",
          en: "Filtering by country, so it could grow beyond Mozambique.",
        },
      },
    ],
    results: [
      {
        value: "1 589",
        label: { pt: "unidades sanitárias no conjunto de dados", en: "health facilities in the dataset" },
        source: { pt: "código-fonte do projecto", en: "project source code" },
      },
    ],
    learnings: {
      pt: "Regras de autorização ligadas ao negócio, listas rápidas sobre muitas unidades, e integração com a app móvel.",
      en: "Business-rule authorisation, fast lists over many facilities, and integration with the mobile app.",
    },
    sdgs: [
      {
        goal: 3,
        primary: true,
        contribution: {
          pt: "Referência de pacientes entre unidades sanitárias com informação de camas, testes e ventiladores disponíveis, criada durante a COVID-19 para acabar com o 'porta a porta' em busca de atendimento.",
          en: "Patient referral between health facilities with data on available beds, tests and ventilators, built during COVID-19 to end the door-to-door search for care.",
        },
      },
    ],
    images: [
      {
        src: "/work/hlink/01.webp",
        alt: {
          pt: "Maqueta da app H-Link: lista das unidades sanitárias mais próximas, com distância e botão para referir",
          en: "H-Link app mockup: list of the nearest health facilities, with distance and a refer button",
        },
        width: 540,
        height: 960,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "Página \"Other Apps\" na Equip Moçambique", en: "\"Other Apps\" page at Equip Mozambique" }, href: "https://equipmoz.org/projects/tech-team/other-apps/" },
    ],
    order: 44,
  },

  // ───────────────────────── Abastece ─────────────────────────
  {
    slug: "abastece",
    name: "Abastece",
    tagline: {
      pt: "Que postos têm combustível e fila, reportado pela comunidade — fiz o site com dados em tempo real e o mapa público.",
      en: "Which fuel stations have fuel and queues, reported by the community — I built the site with live data and the public map.",
    },
    period: "2026",
    status: "production",
    categories: ["community"],
    tech: ["JavaScript", "HTML/CSS"],
    role: {
      pt: "Site de marketing e mapa público: dados reais da comunidade, funcionamento offline, pinos por estado e PT/EN",
      en: "Marketing site and public map: real community data, offline fallback, status pins and PT/EN",
    },
    authorship: "contributor",
    problem: {
      pt: "Em períodos de escassez, os condutores não sabem que postos têm gasolina ou gasóleo nem o tamanho da fila. O site precisava de mostrar os dados reais da comunidade, não uma lista fixa.",
      en: "During shortages, drivers don't know which stations have petrol or diesel, or how long the queue is. The site needed to show the community's real data, not a fixed list.",
    },
    solution: {
      pt: "Troquei a lista fixa de postos por dados reais do Abastece, guardados no navegador com alternativa offline. Acrescentei filtros por estado (com combustível, sem combustível, com fila) com pinos verdes, vermelhos e amarelos, navegação até ao posto e o site em português e inglês. A app móvel e o sistema de dados são da equipa.",
      en: "I replaced the fixed station list with real Abastece data, saved in the browser with an offline fallback. I added status filters (fuel, no fuel, queue) with green, red and yellow pins, navigation to the station, and the site in Portuguese and English. The mobile app and the data system are the team's work.",
    },
    decisions: [
      {
        title: {
          pt: "Página leve e simples de publicar",
          en: "A light page that is simple to publish",
        },
        body: {
          pt: "Sem ferramentas pesadas: a página carrega depressa e é fácil de actualizar.",
          en: "No heavy tooling: the page loads fast and is easy to update.",
        },
      },
      {
        title: {
          pt: "Funciona mesmo sem rede",
          en: "Works even without a network",
        },
        body: {
          pt: "Os postos ficam guardados durante 10 minutos; sem rede, o mapa mostra os últimos dados em vez de ficar vazio.",
          en: "Stations are kept for 10 minutes; with no network, the map shows the last data instead of going blank.",
        },
      },
      {
        title: {
          pt: "Estatísticas calculadas a partir de dados reais",
          en: "Stats computed from real data",
        },
        body: {
          pt: "Total de postos, marcas e cobertura vêm dos mesmos dados do mapa, sem números escritos à mão.",
          en: "Station totals, brands and coverage come from the same data as the map, with no hand-written numbers.",
        },
      },
    ],
    results: [
      {
        value: "187",
        label: { pt: "postos no mapa público", en: "stations on the public map" },
        source: { pt: "abastece.co.mz/bombas, 29 Set 2026", en: "abastece.co.mz/bombas, 29 Sep 2026" },
        url: "https://abastece.co.mz/bombas",
      },
    ],
    learnings: {
      pt: "Passar um site de dados estáticos para dados reais sem piorar a experiência quando a rede falha.",
      en: "Moving a site from static data to real data without hurting the experience when the network fails.",
    },
    sdgs: [
      {
        goal: 7,
        primary: true,
        contribution: {
          pt: "Em períodos de escassez, o mapa comunitário mostra que postos têm combustível e onde há fila, reduzindo deslocações à procura de combustível.",
          en: "During shortages, the community map shows which stations have fuel and where queues are, cutting the trips made hunting for fuel.",
        },
      },
    ],
    images: [
      {
        src: "/work/abastece/01.webp",
        alt: {
          pt: "Página inicial do Abastece: \"A Bomba Certa, No Momento Certo\", com um telemóvel a mostrar o mapa de postos",
          en: "Abastece home page: \"The right pump, at the right time\", with a phone showing the station map",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/abastece/02.webp",
        alt: {
          pt: "Página inicial do Abastece no telemóvel, com links para App Store, Google Play e versão web",
          en: "Abastece home page on a phone, with App Store, Google Play and web version links",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/abastece/03.webp",
        alt: {
          pt: "Mapa de postos com filtros por estado e pinos verdes, vermelhos e amarelos em Moçambique",
          en: "Station map with status filters and green, red and yellow pins across Mozambique",
        },
        width: 590,
        height: 770,
        device: "desktop",
      },
    ],
    links: [
      { label: { pt: "Site do Abastece", en: "Abastece website" }, href: "https://abastece.co.mz" },
      { label: { pt: "Mapa de postos", en: "Station map" }, href: "https://abastece.co.mz/bombas/" },
    ],
    order: 45,
  },

  // ───────────────────────── C-Yanga ─────────────────────────
  {
    slug: "c-yanga",
    name: "C-Yanga",
    tagline: {
      pt: "App para igrejas partilharem eventos, cultos e avisos — escrevi todo o sistema de apoio.",
      en: "An app for churches to share events, services and notices — I wrote the whole supporting system.",
    },
    period: "2020–2021",
    status: "archived",
    categories: ["community"],
    tech: ["Laravel", "PHP", "MySQL", "Docker", "Ionic", "Angular", "Azure DevOps"],
    role: {
      pt: "Autor do sistema de apoio; a app móvel é da equipa",
      en: "Author of the supporting system; the mobile app is the team's",
    },
    authorship: "contributor",
    client: "EQUIP Moçambique",
    problem: {
      pt: "As igrejas comunicam horários, eventos e avisos de forma dispersa, em papel e grupos de mensagens. Parte dos membros não tem smartphone.",
      en: "Churches share schedules, events and notices in scattered ways, on paper and in message groups. Some members don't have a smartphone.",
    },
    solution: {
      pt: "Escrevi o sistema que alimenta a app móvel da equipa, criada no contexto do #HACK2020: igrejas, actividades, links úteis e horários de cultos, com entrada por conta social. Cada recurso tem um campo para envio por SMS, preparado para quem não tem internet.",
      en: "I wrote the system behind the team's mobile app, created during #HACK2020: churches, activities, useful links and service times, with social sign-in. Each resource has a field for SMS delivery, prepared for people without internet.",
    },
    decisions: [
      {
        title: {
          pt: "Autenticação simplificada a meio do projecto",
          en: "Simpler sign-in approach midway",
        },
        body: {
          pt: "Passei para um método de acesso mais simples, que bastava para uma app móvel.",
          en: "I moved to a simpler access method, which was enough for a mobile app.",
        },
      },
      {
        title: {
          pt: "Entrada com conta social",
          en: "Social sign-in",
        },
        body: {
          pt: "Entrada com contas de redes sociais, a par do login Google da app.",
          en: "Sign-in with social accounts, matching the app's Google sign-in.",
        },
      },
      {
        title: {
          pt: "Identificadores aleatórios para igrejas",
          en: "Random identifiers for churches",
        },
        body: {
          pt: "Cada igreja tem uma chave aleatória para ser partilhada sem expor números sequenciais.",
          en: "Each church has a random key so it can be shared without exposing sequential numbers.",
        },
      },
      {
        title: {
          pt: "SMS preparado mas adiado",
          en: "SMS prepared but deferred",
        },
        body: {
          pt: "O envio por SMS ficou pronto a ligar — adiei o custo até haver utilização real.",
          en: "SMS delivery was ready to switch on — I deferred the cost until there was real usage.",
        },
      },
    ],
    results: [
    ],
    learnings: {
      pt: "O meu primeiro sistema completo de apoio a uma app, com contas de utilizador e entrada social, feito em equipa.",
      en: "My first complete supporting system for an app, with user accounts and social sign-in, built as a team.",
    },
    images: [],
    links: [],
    order: 46,
  },

  // ───────────────────────── MozSaúde ─────────────────────────
  {
    slug: "mozsaude",
    name: "MozSaúde",
    tagline: {
      pt: "App de informação de saúde pública com painel de administração — o meu Trabalho de Conclusão de Curso.",
      en: "A public-health information app with an admin panel — my university final project.",
    },
    period: "2022–2025",
    status: "prototype",
    categories: ["health"],
    tech: ["Ionic", "Angular", "Capacitor", "TypeScript", "Laravel", "PHP"],
    role: {
      pt: "Autor do painel de administração e da maior parte da app",
      en: "Author of the admin panel and most of the app",
    },
    authorship: "lead",
    client: "Universidade Zambeze",
    problem: {
      pt: "Tornar acessível informação básica de saúde pública: doenças comuns, prevenção e cuidados básicos, numa app simples para qualquer pessoa.",
      en: "Make basic public-health information accessible: common diseases, prevention and basic care, in a simple app for anyone.",
    },
    solution: {
      pt: "Um painel de gestão para editar doenças (causas, sintomas, prevenção, tratamento), dicas de saúde e informações, com acesso público mínimo aos conteúdos. A app tem três separadores — Doenças, Dicas de Saúde e Sobre — com cartões e detalhe de cada tema. Trabalho de Conclusão de Curso (TCC) na Universidade Zambeze.",
      en: "A management panel to edit diseases (causes, symptoms, prevention, treatment), health tips and information, with minimal public access to the content. The app has three tabs — Diseases, Health Tips and About — with cards and detail for each topic. Final-year project (TCC) at Universidade Zambeze.",
    },
    decisions: [
      {
        title: {
          pt: "Conteúdo publicado como ficheiros estáticos",
          en: "Content published as static files",
        },
        body: {
          pt: "A app lê conteúdos publicados online; o painel serve para os editar e exportar. Não é preciso um servidor em produção e o alojamento custa zero.",
          en: "The app reads content published online; the panel is for editing and exporting it. No production server is needed and hosting costs nothing.",
        },
      },
      {
        title: {
          pt: "Painel pronto a usar para ganhar tempo",
          en: "Ready-made panel to save time",
        },
        body: {
          pt: "Gestão de conteúdos, permissões e imagens gerada automaticamente, para concentrar o tempo no conteúdo e na app.",
          en: "Content management, permissions and images generated automatically, to spend the time on content and the app.",
        },
      },
      {
        title: {
          pt: "Painel em português",
          en: "Panel in Portuguese",
        },
        body: {
          pt: "O painel foi traduzido para português para quem edita o conteúdo.",
          en: "The panel was translated into Portuguese for the people editing content.",
        },
      },
    ],
    results: [
      {
        value: "8 + 8",
        label: { pt: "doenças e dicas de saúde publicadas", en: "diseases and health tips published" },
        source: {
          pt: "doenças e dicas de saúde publicadas online, 30 Set 2026",
          en: "diseases and health tips published online, 30 Sep 2026",
        },
      },
    ],
    learnings: {
      pt: "Para um projecto académico, publicar o conteúdo como ficheiros estáticos em vez de manter um servidor foi a escolha mais simples e barata.",
      en: "For an academic project, publishing the content as static files instead of running a server was the simplest and cheapest option to maintain.",
    },
    sdgs: [
      {
        goal: 3,
        primary: true,
        contribution: {
          pt: "Informação de saúde pública — causas, sintomas, prevenção e tratamento de doenças comuns — numa app simples e em português, para qualquer pessoa.",
          en: "Public-health information — causes, symptoms, prevention and treatment of common diseases — in a simple app in Portuguese, for anyone.",
        },
      },
    ],
    images: [
      {
        src: "/work/mozsaude/01.webp",
        alt: {
          pt: "Separador Doenças com cartões de HIV/SIDA, malária, coronavírus e conjuntivite",
          en: "Diseases tab with cards for HIV/AIDS, malaria, coronavirus and conjunctivitis",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/mozsaude/02.webp",
        alt: {
          pt: "Separador Dicas de Saúde com orientações sobre COVID-19, higiene pessoal e actividade física",
          en: "Health Tips tab with guidance on COVID-19, personal hygiene and physical activity",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
      {
        src: "/work/mozsaude/03.webp",
        alt: {
          pt: "Separador Sobre: aplicativo informativo de saúde pública, TCC na Universidade Zambeze",
          en: "About tab: public-health information app, final project at Universidade Zambeze",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [],
    order: 47,
  },

  // ───────────────────────── Donante ─────────────────────────
  {
    slug: "donante",
    name: "Donante",
    tagline: {
      pt: "Protótipo de uma plataforma que liga doadores a pessoas e instituições com necessidades — 3 pessoas, 3 dias.",
      en: "A prototype platform connecting donors with people and institutions in need — 3 people, 3 days.",
    },
    period: "2021",
    status: "prototype",
    categories: ["community"],
    tech: ["HTML/CSS", "Bootstrap", "JavaScript"],
    role: {
      pt: "Montagem da base do protótipo, páginas de registo, tradução e integração do trabalho da equipa",
      en: "Set up the prototype base, registration pages, translation and merging the team's work",
    },
    authorship: "main",
    problem: {
      pt: "Pessoas vulneráveis e igrejas ou instituições não têm um canal organizado para publicar necessidades concretas, e os doadores não sabem onde ajudar com confiança.",
      en: "Vulnerable people and churches or institutions lack an organised channel to publish concrete needs, and donors don't know where to help with confidence.",
    },
    solution: {
      pt: "Em três dias, com dois colegas, construímos um protótipo navegável. Adaptei o modelo base e fiz as páginas de registo de doador e de igreja/instituição, traduzi o conteúdo para português e integrei o trabalho da equipa. Os colegas fizeram o login, o menu e os links de doação.",
      en: "In three days, with two colleagues, we built a clickable prototype. I adapted the base template and built the donor and church/institution registration pages, translated the content to Portuguese and merged the team's work. My colleagues built login, the menu and donation links.",
    },
    decisions: [
      {
        title: {
          pt: "Três perfis de registo",
          en: "Three registration profiles",
        },
        body: {
          pt: "Doador (com província e tipo de doador), igreja/instituição e solicitante de ajuda, cada um com o seu formulário.",
          en: "Donor (with province and donor type), church/institution and help requester, each with its own form.",
        },
      },
      {
        title: {
          pt: "Adaptado a Moçambique",
          en: "Adapted to Mozambique",
        },
        body: {
          pt: "Campo de província, telefone moçambicano e textos em português.",
          en: "Province field, Mozambican phone numbers and Portuguese copy.",
        },
      },
      {
        title: {
          pt: "Modelo gratuito para ganhar tempo",
          en: "Free template to save time",
        },
        body: {
          pt: "Com três dias, partir de um modelo permitiu gastar o tempo nos fluxos de registo.",
          en: "With three days, starting from a template let us spend the time on the registration flows.",
        },
      },
    ],
    results: [],
    images: [
      {
        src: "/work/donante/01.webp",
        alt: {
          pt: "Formulário \"Novo Doador\" com nome, email, telemóvel, província e tipo de doador",
          en: "\"New Donor\" form with name, email, phone, province and donor type",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/donante/02.webp",
        alt: {
          pt: "Formulário \"Registo das Necessidades\" com dados do solicitante e género",
          en: "\"Needs registration\" form with requester details and gender",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/donante/03.webp",
        alt: {
          pt: "Página inicial do Donante: \"Vamos despertar para impactar vidas\"",
          en: "Donante home page: \"Let's wake up to impact lives\"",
        },
        width: 1440,
        height: 900,
        device: "desktop",
      },
      {
        src: "/work/donante/04.webp",
        alt: {
          pt: "Formulário de novo doador no telemóvel",
          en: "New donor form on a phone",
        },
        width: 780,
        height: 1688,
        device: "mobile",
      },
    ],
    links: [],
    order: 48,
  },

  // ───────────────────────── DoaMoz ─────────────────────────
  {
    slug: "doamoz",
    name: "DoaMoz",
    tagline: {
      pt: "Conceito de gestão de dadores de sangue com cartão digital do dador — documento de produto e protótipo de interface.",
      en: "A blood-donor management concept with a digital donor card — product document and UI prototype.",
    },
    period: "2026",
    status: "concept",
    categories: ["health"],
    tech: [],
    role: {
      pt: "Autor do documento de conceito, numa equipa de 3",
      en: "Author of the concept document, in a team of 3",
    },
    authorship: "team",
    problem: {
      pt: "A rede transfusional tem dados fragmentados, dificuldade em acompanhar dadores e baixa adesão comunitária. Os cartões de dador em papel perdem-se.",
      en: "The blood transfusion network has fragmented data, trouble tracking donors and low community uptake. Paper donor cards get lost.",
    },
    solution: {
      pt: "O conceito tem duas partes: gestão hospitalar em níveis (nível central, administração hospitalar e técnicos que registam dadores e doações) e uma app do dador com perfil, histórico, cartão digital com QR e calendário de elegibilidade. Existe o documento de produto e um protótipo de interface web e móvel; ainda não há código funcional.",
      en: "The concept has two parts: tiered hospital management (central level, hospital admins and technicians who record donors and donations) and a donor app with profile, history, a digital QR card and an eligibility calendar. What exists is the product document and a web and mobile UI prototype; there is no working code yet.",
    },
    decisions: [
      {
        title: {
          pt: "Vários hospitais, dados separados",
          en: "Several hospitals, separate data",
        },
        body: {
          pt: "Cada hospital vê só os seus dados; o nível central não pertence a nenhum hospital. (Proposta no documento.)",
          en: "Each hospital sees only its own data; the central level belongs to no hospital. (Proposed in the document.)",
        },
      },
      {
        title: {
          pt: "Elegibilidade por sexo: 90 ou 120 dias",
          en: "Eligibility by sex: 90 or 120 days",
        },
        body: {
          pt: "O calendário de retenção calcula a próxima doação possível segundo o intervalo para homens e mulheres. (Proposta no documento.)",
          en: "The retention calendar computes the next possible donation from the interval for men and women. (Proposed in the document.)",
        },
      },
      {
        title: {
          pt: "Cartão digital sem dados pessoais visíveis",
          en: "Digital card with no visible personal data",
        },
        body: {
          pt: "O código QR do cartão não expõe dados pessoais. (Proposta no documento.)",
          en: "The card's QR code doesn't expose personal data. (Proposed in the document.)",
        },
      },
      {
        title: {
          pt: "Fidelizar dadores antes de gerir stock",
          en: "Donor retention before stock management",
        },
        body: {
          pt: "A gestão de inventário de sangue fica para uma segunda fase; o MVP foca-se no fluxo de dadores.",
          en: "Blood inventory management is left for a second phase; the MVP focuses on the donor flow.",
        },
      },
    ],
    sdgs: [
      {
        goal: 3,
        primary: true,
        contribution: {
          pt: "Gestão de dadores de sangue com cartão digital e calendário de elegibilidade, para apoiar uma rede transfusional com dados fragmentados e dadores que se perdem.",
          en: "Blood donor management with a digital card and an eligibility calendar, to support a transfusion network with fragmented data and donors who get lost.",
        },
      },
    ],
    results: [],
    images: [
      {
        src: "/work/doamoz/01.webp",
        alt: {
          pt: "Protótipo da landing page do DoaMOZ: \"Junte-se a esta missão de salvar vidas\" e benefícios de ser dador",
          en: "DoaMOZ landing page prototype: \"Join this life-saving mission\" and donor benefits",
        },
        width: 1600,
        height: 920,
        device: "desktop",
      },
      {
        src: "/work/doamoz/02.webp",
        alt: {
          pt: "Protótipo do cartão digital do dador com tipo sanguíneo e espaço para o código QR (dados de demonstração)",
          en: "Digital donor card prototype with blood type and a QR code area (demo data)",
        },
        width: 916,
        height: 1862,
        device: "mobile",
      },
      {
        src: "/work/doamoz/03.webp",
        alt: {
          pt: "Protótipo do ecrã inicial do dador com estado de elegibilidade, pontos e resumo de doações (dados de demonstração)",
          en: "Donor home screen prototype with eligibility status, points and donation summary (demo data)",
        },
        width: 916,
        height: 1862,
        device: "mobile",
      },
      {
        src: "/work/doamoz/04.webp",
        alt: {
          pt: "Protótipo da secção \"Por que ser dador?\" com contadores de demonstração",
          en: "\"Why donate?\" section prototype with placeholder counters",
        },
        width: 1600,
        height: 920,
        device: "desktop",
      },
    ],
    links: [],
    featured: false,
    order: 49,
  },

  // ───────────────────────── Kukanela ─────────────────────────
  {
    slug: "kukanela",
    name: "Kukanela",
    tagline: {
      pt: "Ideia de app para apoiar a comunicação em língua gestual moçambicana; chegou a um esqueleto da app.",
      en: "An app idea to support communication in Mozambican sign language; it reached an app scaffold.",
    },
    period: "2021–2022",
    status: "prototype",
    categories: ["community"],
    tech: ["Ionic", "Angular", "Capacitor"],
    role: {
      pt: "Co-criador da ideia (equipa); o código é de um colega",
      en: "Co-creator of the idea (team); the code is a colleague's",
    },
    authorship: "team",
    client: "EQUIP Moçambique",
    problem: {
      pt: "A comunicação entre ouvintes e pessoas surdas que usam língua gestual moçambicana é difícil no dia-a-dia, e há poucas ferramentas digitais para a apoiar.",
      en: "Everyday communication between hearing people and deaf people who use Mozambican sign language is hard, and few digital tools support it.",
    },
    solution: {
      pt: "O repositório tem o esqueleto de uma app com três separadores, feito por um colega. Existe também um vídeo de apresentação do conceito (2022). A tradução entre português e língua gestual não chegou a ser implementada.",
      en: "The repository holds an app scaffold with three tabs, built by a colleague. There is also a concept video (2022). Translation between Portuguese and sign language was never implemented.",
    },
    decisions: [],
    results: [],
    images: [],
    links: [],
    sdgs: [
      {
        goal: 10,
        primary: true,
        contribution: {
          pt: "Apoio à comunicação em língua gestual moçambicana no dia-a-dia, pensado para a inclusão de pessoas surdas.",
          en: "Support for everyday communication in Mozambican sign language, designed for the inclusion of deaf people.",
        },
      },
    ],
    order: 50,
  },

  // ───────────────────────── SEMMO ─────────────────────────
  {
    slug: "semmo",
    name: "SEMMO",
    tagline: {
      pt: "Guia digital de protocolos de urgência obstétrica para profissionais de saúde.",
      en: "A digital guide to obstetric emergency protocols for health workers.",
    },
    period: "2021",
    status: "concept",
    categories: ["health"],
    tech: [],
    role: { pt: "Co-criador", en: "Co-creator" },
    authorship: "team",
    problem: {
      pt: "Em urgências de parto, as equipas precisam de aceder depressa aos protocolos clínicos, muitas vezes em unidades com poucos recursos.",
      en: "In childbirth emergencies, teams need fast access to clinical protocols, often in facilities with few resources.",
    },
    solution: {
      pt: "Uma aplicação que reúne protocolos obstétricos e guia a equipa passo a passo, pensada para acesso rápido e uso simples.",
      en: "An application that gathers obstetric protocols and guides the team step by step, designed for quick access and simple use.",
    },
    decisions: [],
    results: [],
    images: [],
    links: [],
    sdgs: [
      {
        goal: 3,
        primary: true,
        contribution: {
          pt: "Protocolos de urgência obstétrica acessíveis em segundos, para apoiar a redução da mortalidade materna em unidades com poucos recursos.",
          en: "Obstetric emergency protocols reachable in seconds, to help reduce maternal mortality in facilities with few resources.",
        },
      },
    ],
    order: 51,
  },

  // ───────────────────────── Aidai ─────────────────────────
  {
    slug: "aidai",
    name: "Aidai",
    tagline: {
      pt: "App com mapa em tempo real que mostrava aos sobreviventes do ciclone Idai onde encontrar ajuda.",
      en: "An app with a live map showing Cyclone Idai survivors where to find relief.",
    },
    period: "2019",
    status: "archived",
    categories: ["community"],
    tech: [],
    role: {
      pt: "Arquitecto de soluções e coordenação tecnológica",
      en: "Solutions architect and technology coordination",
    },
    authorship: "team",
    problem: {
      pt: "O ciclone Idai devastou a região centro de Moçambique em Março de 2019. Clínicas improvisadas, pontos de distribuição de comida e abrigos em escolas mudavam de lugar constantemente, e os sobreviventes tinham dificuldade em encontrá-los.",
      en: "Cyclone Idai devastated central Mozambique in March 2019. Pop-up clinics, food distribution points and school shelters kept moving, and survivors struggled to find them.",
    },
    solution: {
      pt: "Mesmo sem electricidade e internet estáveis, a equipa técnica da Equip Moçambique criou e lançou rapidamente a AIDai, uma app com um mapa em tempo real dos pontos de ajuda (abrigos, clínicas, comida), além de guia e formulário de reporte. Segundo a Equip Moçambique, o Programa Alimentar Mundial referiu que a app era útil e que a usava também noutros desastres.",
      en: "Even without reliable electricity and internet, the Equip Mozambique tech team quickly built and launched AIDai, an app with a live map of relief points (shelters, clinics, food), plus a guide and a report form. According to Equip Mozambique, the World Food Programme said the app was useful and was using it for other disasters too.",
    },
    decisions: [],
    results: [],
    images: [
      {
        src: "/work/aidai/01.webp",
        alt: {
          pt: "App AIDai: mapa da Beira com marcadores de abrigos, clínicas e pontos de comida",
          en: "AIDai app: map of Beira with markers for shelters, clinics and food points",
        },
        width: 540,
        height: 960,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "Página \"Other Apps\" na Equip Moçambique", en: "\"Other Apps\" page at Equip Mozambique" }, href: "https://equipmoz.org/projects/tech-team/other-apps/" },
    ],
    sdgs: [
      {
        goal: 11,
        primary: true,
        contribution: {
          pt: "Mapa em tempo real de abrigos, clínicas e pontos de comida depois do ciclone Idai, com recurso reconhecido pelo Programa Alimentar Mundial, que o usou noutros desastres.",
          en: "A live map of shelters, clinics and food points after Cyclone Idai, with use acknowledged by the World Food Programme, which also used it in other disasters.",
        },
      },
      {
        goal: 13,
        contribution: {
          pt: "Informação de socorro que funcionou sem electricidade nem internet estáveis — o cenário típico em que os desastres climáticos deixam as comunidades.",
          en: "Relief information that worked without stable electricity or internet — the typical situation climate disasters leave communities in.",
        },
      },
    ],
    order: 52,
  },

  // ───────────────────────── KULTUARE ─────────────────────────
  {
    slug: "kultuare",
    name: "KULTUARE",
    tagline: {
      pt: "App de registo de fiéis para as igrejas cumprirem as regras de rastreio da COVID-19, feita em 3 semanas.",
      en: "An attendee registration app that helped churches meet COVID-19 contact-tracing rules, built in 3 weeks.",
    },
    period: "2020",
    status: "archived",
    categories: ["community"],
    tech: [],
    role: { pt: "Equipa técnica da Empoderando Moçambique", en: "Empoderando Moçambique tech team" },
    authorship: "team",
    problem: {
      pt: "Quando as igrejas reabriram em 2020, depois de meses fechadas pela pandemia, tinham de registar cada pessoa à entrada — idade, morada, contacto e outros dados — para o rastreio de contactos. Feito em papel, o registo era lento e pesado para as equipas de recepção.",
      en: "When churches reopened in 2020, after months closed by the pandemic, they had to register every person at the door — age, address, contact details and more — for contact tracing. Done on paper, registration was slow and tiring for the welcome teams.",
    },
    solution: {
      pt: "Dois membros da equipa técnica, que faziam esse registo nas suas igrejas, propuseram uma app; a direcção aprovou e a app foi desenvolvida e lançada em 3 semanas. Cada lista regista temperatura, nome, bairro e contacto de quem entra, e permite procurar membros já registados por código ou nome.",
      en: "Two tech team members who did this registration at their own churches proposed an app; leadership approved it and it was built and launched in 3 weeks. Each list records the temperature, name, neighbourhood and phone number of people entering, and lets the team look up already registered members by code or name.",
    },
    decisions: [],
    results: [
      {
        value: "1 h → ~10 min",
        label: { pt: "tempo de registo dos fiéis à entrada, do papel para a app", en: "time to register attendees at the door, from paper to app" },
        source: { pt: "equipmoz.org, página \"Other Apps\"", en: "equipmoz.org, \"Other Apps\" page" },
        url: "https://equipmoz.org/projects/tech-team/other-apps",
      },
    ],
    images: [
      {
        src: "/work/kultuare/01.webp",
        alt: {
          pt: "App KULTUARE: lista de registo com campos de temperatura, nome, bairro e telemóvel",
          en: "KULTUARE app: registration list with temperature, name, neighbourhood and phone fields",
        },
        width: 540,
        height: 960,
        device: "mobile",
      },
    ],
    links: [
      { label: { pt: "Página \"Other Apps\" na Equip Moçambique", en: "\"Other Apps\" page at Equip Mozambique" }, href: "https://equipmoz.org/projects/tech-team/other-apps/" },
    ],
    sdgs: [
      {
        goal: 3,
        primary: true,
        contribution: {
          pt: "Registo digital à entrada das igrejas durante a reabertura na pandemia, para o rastreio de contactos cumprir as regras de saúde sem travar a recepção.",
          en: "Digital check-in at church doors during the pandemic reopening, so contact tracing met health rules without stalling the welcome team.",
        },
      },
    ],
    order: 53,
  },
];
