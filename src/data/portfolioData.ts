import {
  ArchiveProject,
  BookItem,
  CertificationItem,
  ExperienceItem,
  FeaturedProject,
  GallerySlide,
  InterestItem,
  SkillGroup,
  UniversitySemester,
} from '../types/portfolio';

export const PROFILE_LINKS = {
  github: 'https://github.com/andreas-yuji-fujiki-dev',
  linkedin: 'https://www.linkedin.com/in/andreas-yuji-fujiki-dev/',
  instagram: 'https://www.instagram.com/sun.developer/',
  email: 'andreaspinheirocontato@gmail.com',
  whatsappNumber: '5511992351116',
  cvUrl: '/cv-andreas-yuji-fujiki.pdf', // Coloque seu PDF em /public/cv-andreas-yuji-fujiki.pdf
};

export const UI_COPY = {
  nav: {
    projects: { pt: 'Projetos', en: 'Projects' },
    experience: { pt: 'Trajetória', en: 'Journey' },
    skills: { pt: 'Skills', en: 'Skills' },
    education: { pt: 'Formação', en: 'Education' },
    books: { pt: 'Livros & Vida', en: 'Books & Life' },
    gallery: { pt: 'Galeria', en: 'Gallery' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  hero: {
    badge: {
      pt: 'Disponível para oportunidades CLT / PJ',
      en: 'Open to Full-Time / Contract roles',
    },
    eyebrow: {
      pt: 'ANDREAS YUJI FUJIKI · SÃO PAULO, BR',
      en: 'ANDREAS YUJI FUJIKI · SÃO PAULO, BR',
    },
    titleLine1: {
      pt: 'Engenheiro Fullstack',
      en: 'Fullstack Engineer',
    },
    titleLine2: {
      pt: 'product-driven.',
      en: 'product-driven.',
    },
    description: {
      pt: 'Escrevo código desde os 11 anos. Trabalho com desenvolvimento fullstack, microsserviços, AI aplicada (Claude, agentes, OCR) e Cloud (Cloudflare, AWS, Azure) sempre olhando pro produto - de legado otimizado em 30x a fluxos de pagamento e projetos open source.',
      en: 'Writing code since age 11. I work across fullstack development, microservices, applied AI (Claude, agents, OCR), and Cloud (Cloudflare, AWS, Azure) with a product lens - from 30x legacy optimizations to payment flows and open-source tools.',
    },
    objectiveLabel: {
      pt: 'OBJETIVO ATUAL',
      en: 'CURRENT GOAL',
    },
    objectiveText: {
      pt: 'Entrar em um time de engenharia voltado a produto (CLT ou PJ) para assumir entregas de ponta a ponta, discutir tradeoffs e construir coisas úteis.',
      en: 'Join a product-driven engineering team (full-time or contract) to own features end-to-end, navigate tradeoffs, and build useful software.',
    },
    ctaCv: { pt: 'Baixar CV', en: 'Download CV' },
    ctaContact: { pt: 'Vamos conversar', en: "Let's talk" },
  },
  metrics: [
    {
      value: '8+ anos',
      valueEn: '8+ yrs',
      label: { pt: 'De intimidade com código (desde os 11)', en: 'Hands-on with code (since age 11)' },
    },
    {
      value: '60s → 1.5s',
      valueEn: '60s → 1.5s',
      label: { pt: 'Otimização em sistema legado', en: 'Legacy system optimization' },
    },
    {
      value: '20+ projetos',
      valueEn: '20+ projects',
      label: { pt: 'Entre freelas, open source e produtos', en: 'Across client work, OSS & products' },
    },
    {
      value: 'Fullstack ·\nAI · Cloud',
      valueEn: 'Fullstack ·\nAI · Cloud',
      label: {
        pt: 'Cloudflare, AWS, Azure, Microservices & AI',
        en: 'Cloudflare, AWS, Azure, Microservices & AI',
      },
    },
  ],
  testimonials: [
    {
      id: 'jhony-freitas',
      quote: {
        pt: 'Tive o prazer de atuar como desenvolvedor ao lado do Andreas e, durante o período em que trabalhamos juntos, ficou evidente seu talento para liderança. Ele é extremamente organizado, comprometido e demonstra uma verdadeira paixão pelo que faz.',
        en: 'I had the pleasure of working alongside Andreas as a developer, and throughout our time together his talent for leadership was clear. He is extremely organized, committed, and shows genuine passion for what he builds.',
      },
      author: {
        pt: 'Jhony Freitas · Desenvolvedor & ex-colega de equipe',
        en: 'Jhony Freitas · Software Developer & Former Teammate',
      },
      context: {
        pt: 'Recomendação profissional · eCatalogos',
        en: 'Peer endorsement · eCatalogos',
      },
      isPlaceholder: false,
    },
    {
      id: 'recommendation-2',
      quote: {
        pt: '[Placeholder 02] Espaço reservado para uma segunda recomendação profissional - edite em UI_COPY.testimonials no arquivo src/data/portfolioData.ts.',
        en: '[Placeholder 02] Reserved slot for a second professional endorsement - edit UI_COPY.testimonials in src/data/portfolioData.ts.',
      },
      author: {
        pt: 'Nome da Pessoa · Cargo / Relação',
        en: 'Person Name · Role / Relationship',
      },
      context: {
        pt: 'Recomendação · Em breve',
        en: 'Endorsement · Coming soon',
      },
      isPlaceholder: true,
    },
    {
      id: 'recommendation-3',
      quote: {
        pt: '[Placeholder 03] Espaço reservado para uma terceira recomendação profissional - edite em UI_COPY.testimonials no arquivo src/data/portfolioData.ts.',
        en: '[Placeholder 03] Reserved slot for a third professional endorsement - edit UI_COPY.testimonials in src/data/portfolioData.ts.',
      },
      author: {
        pt: 'Nome da Pessoa · Cargo / Relação',
        en: 'Person Name · Role / Relationship',
      },
      context: {
        pt: 'Recomendação · Em breve',
        en: 'Endorsement · Coming soon',
      },
      isPlaceholder: true,
    },
  ],
  spotlightPhotos: [
    {
      id: 'photo-1',
      url: '/photos/foto-1.jpg',
      caption: {
        pt: '2017 · Vendo tutoriais e anotando tudo no caderno',
        en: '2017 · Watching tutorials and taking notes',
      },
      placeholderHint: '/public/photos/foto-1.jpg',
      position: 'center top',
    },
    {
      id: 'photo-2',
      url: '/photos/foto-2.jpg',
      caption: {
        pt: '2026 · Engenheiro Fullstack',
        en: '2026 · Fullstack Engineer',
      },
      placeholderHint: '/public/photos/foto-2.jpg',
      position: 'center 25%',
    },
  ],
  archiveSpotlightPhotos: [
    {
      id: 'photo-3',
      url: '/photos/foto-3.jpg',
      caption: {
        pt: 'Máquina principal, adesivos e mouse de guerra',
        en: 'Daily driver laptop, stickers & main mouse',
      },
      placeholderHint: '/public/photos/foto-3.jpg',
      position: 'center bottom',
    },
    {
      id: 'photo-4',
      url: '/photos/foto-4.jpg',
      caption: {
        pt: 'Meus olhos e minha antiga mesa',
        en: 'My glasses and my old desk',
      },
      placeholderHint: '/public/photos/foto-4.jpg',
    },
  ],
  skillsSpotlightPhotos: [
    {
      id: 'photo-5',
      url: '/photos/foto-5.jpg',
      caption: {
        pt: 'Outras pessoas leem o código que você escreve',
        en: 'Other people read the code you write',
      },
      placeholderHint: '/public/photos/foto-5.jpg',
      position: 'center bottom',
    },
    {
      id: 'photo-6',
      url: '/photos/foto-6.jpg',
      caption: {
        pt: 'Arquitetura de Software & Ultra-Aprendizado',
        en: 'Software Architecture & Ultralearning',
      },
      placeholderHint: '/public/photos/foto-6.jpg',
      position: 'center bottom',
    },
  ],
  booksSpotlightPhotos: [
    {
      id: 'photo-7',
      url: '/photos/foto-7.jpg',
      caption: {
        pt: 'Meu primeiro deck de Magic · Tidus Counter Blitz',
        en: 'My first Magic deck · Tidus Counter Blitz',
      },
      placeholderHint: '/public/photos/foto-7.jpg',
    },
    {
      id: 'photo-8',
      url: '/photos/foto-8.jpg',
      caption: {
        pt: 'Os clássicos da base, dois cadernos e uns bolinhos',
        en: 'The foundational books, two notebooks & snacks',
      },
      placeholderHint: '/public/photos/foto-8.jpg',
      position: 'center bottom',
    },
  ],
  sections: {
    projects: {
      index: '01',
      title: { pt: 'Projetos em Destaque', en: 'Featured Projects' },
      subtitle: {
        pt: 'Alguns projetos que mostram como eu penso arquitetura, produto e código no dia a dia.',
        en: 'A selection of projects showing how I approach architecture, product, and day-to-day engineering.',
      },
      archiveTitle: {
        pt: 'Arquivo Completo & Laboratório',
        en: 'Full Archive & Lab',
      },
      archiveSubtitle: {
        pt: 'Outros freelas, desafios técnicos, contribuições open source e projetos que construíram minha base.',
        en: 'Additional client projects, technical assessments, open-source work, and foundational builds.',
      },
    },
    experience: {
      index: '02',
      title: { pt: 'Experiência & Trajetória', en: 'Experience & Journey' },
      subtitle: {
        pt: 'Da primeira linha de código aos 11 anos até liderança técnica, produto, refatoração de legado e operação de freelas.',
        en: 'From my first line of code at age 11 to technical leadership, product discovery, legacy refactoring, and client delivery.',
      },
    },
    skills: {
      index: '03',
      title: { pt: 'Habilidades Técnicas & Produto', en: 'Technical & Product Skills' },
      subtitle: {
        pt: 'Sem barrinhas de porcentagem - só as ferramentas e práticas que uso no dia a dia.',
        en: 'No percentage bars - just the tools and practices I actually use.',
      },
    },
    education: {
      index: '04',
      title: { pt: 'Formação Contínua & Certificações', en: 'Education & Certifications' },
      subtitle: {
        pt: 'Acompanhe minha evolução em Engenharia de Software na UNISA (2026–2029) e certificações complementares.',
        en: 'Track my Software Engineering degree progress at UNISA (2026–2029) alongside certifications.',
      },
    },
    books: {
      index: '05',
      title: { pt: 'Biblioteca & Além do Código', en: 'Bookshelf & Beyond Code' },
      subtitle: {
        pt: 'Engenharia não é só sintaxe. Os livros que moldaram meu pensamento sistêmico e o que me move fora do terminal.',
        en: 'Engineering is more than syntax. The books that shaped my thinking and what fuels me outside the terminal.',
      },
    },
    gallery: {
      index: '06',
      title: { pt: 'Galeria & Bastidores', en: 'Gallery & Snapshots' },
      subtitle: {
        pt: 'Prints de projetos, setup Linux, home server e registros do dia a dia.',
        en: 'Project snapshots, Linux setup, home server, and behind-the-scenes moments.',
      },
    },
    contact: {
      index: '07',
      title: { pt: 'Vamos conversar?', en: "Let's talk?" },
      subtitle: {
        pt: 'Estou aberto a conversar sobre vagas CLT/PJ (Fullstack, Frontend ou Backend) e bons projetos.',
        en: 'Open to chatting about full-time or contract roles (Fullstack, Frontend, or Backend) and interesting projects.',
      },
    },
  },
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'webswitch-browser',
    title: 'Webswitch Browser',
    tagline: {
      pt: 'Navegador Linux minimalista e privado para devs em TypeScript, WebKitGTK 6 e GTK 4 - zero requests próprios, testes multi-browser dentro da aba, extensões MV3 e UI 100% via CSS.',
      en: 'Minimal, private Linux browser for developers in TypeScript, WebKitGTK 6 & GTK 4 - zero unsolicited requests, in-tab multi-browser testing, MV3 extensions & full CSS theming.',
    },
    category: { pt: 'Browser & Systems · Linux', en: 'Browser & Systems · Linux' },
    year: '2026',
    badge: { pt: 'Open Source · GPL-3.0', en: 'Open Source · GPL-3.0' },
    images: [
      {
        id: 'ws-1',
        url: '/projects/webswitch-1.jpg',
        caption: {
          pt: 'Tela inicial (.webswitch/?q=), barra minimalista e UI estilizável via user.css',
          en: 'Home screen (.webswitch/?q=), minimal toolbar & live user.css theming',
        },
        placeholderHint: '/public/projects/webswitch-1.jpg',
      },
      {
        id: 'ws-11',
        url: '/projects/webswitch-11.png',
        caption: {
          pt: 'Seletor rápido de mecanismo de busca direto na tela inicial (DuckDuckGo, Brave Search, Startpage, Ecosia, Google, Bing)',
          en: 'Quick search engine picker right on the home screen (DuckDuckGo, Brave Search, Startpage, Ecosia, Google, Bing)',
        },
        placeholderHint: '/public/projects/webswitch-11.png',
      },
      {
        id: 'ws-2',
        url: '/projects/webswitch-2.jpg',
        caption: {
          pt: 'webswitch://cookies - busca, controle por empresa e regra "Only on..." (ativa o cookie só no site escolhido)',
          en: 'webswitch://cookies - search, per-company rules & "Only on..." site-scoped activation',
        },
        placeholderHint: '/public/projects/webswitch-2.jpg',
      },
      {
        id: 'ws-3',
        url: '/projects/webswitch-3.jpg',
        caption: {
          pt: 'webswitch://settings - configurações gerais de performance, GPU integrada, privacidade e busca',
          en: 'webswitch://settings - general settings for performance, integrated GPU, privacy & search',
        },
        placeholderHint: '/public/projects/webswitch-3.jpg',
      },
      {
        id: 'ws-4',
        url: '/projects/webswitch-4.jpg',
        caption: {
          pt: 'webswitch://themes - crie seu próprio tema configurando as cores ou instale temas do VS Code',
          en: 'webswitch://themes - build custom color themes or install VS Code themes directly',
        },
        placeholderHint: '/public/projects/webswitch-4.jpg',
      },
      {
        id: 'ws-5',
        url: '/projects/webswitch-5.jpg',
        caption: {
          pt: 'webswitch://extensions - instala da Chrome Web Store exibindo APIs suportadas e avisos de rastreamento/permissões antes de aceitar',
          en: 'webswitch://extensions - install from Chrome Web Store with supported API breakdown and clear privacy warnings before confirming',
        },
        placeholderHint: '/public/projects/webswitch-5.jpg',
      },
      {
        id: 'ws-6',
        url: '/projects/webswitch-6.jpg',
        caption: {
          pt: 'webswitch://keybindings - atalhos de teclado 100% customizáveis salvos em JSON',
          en: 'webswitch://keybindings - fully customizable keyboard shortcuts saved in JSON',
        },
        placeholderHint: '/public/projects/webswitch-6.jpg',
      },
      {
        id: 'ws-7',
        url: '/projects/webswitch-7.jpg',
        caption: {
          pt: 'webswitch://history - histórico local agrupado por dia com busca instantânea',
          en: 'webswitch://history - local-only browsing history grouped by day with instant search',
        },
        placeholderHint: '/public/projects/webswitch-7.jpg',
      },
      {
        id: 'ws-8',
        url: '/projects/webswitch-8.jpg',
        caption: {
          pt: 'webswitch://dev-settings - alterne, instale, atualize ou remova versões de DevTools (Chrome DevTools e Safari Web Inspector)',
          en: 'webswitch://dev-settings - switch, install, update or remove DevTools releases (Chrome DevTools & Safari Web Inspector)',
        },
        placeholderHint: '/public/projects/webswitch-8.jpg',
      },
      {
        id: 'ws-9',
        url: '/projects/webswitch-9.jpg',
        caption: {
          pt: 'webswitch://browsers - instale, atualize ou remova apenas as bases de outros navegadores (Chrome/Blink, Firefox/Gecko, Opera) sem instalar o browser inteiro, com perfil descartável por aba',
          en: 'webswitch://browsers - install, update or remove lightweight browser bases (Chrome/Blink, Firefox/Gecko, Opera) instead of full browsers, with an ephemeral profile per tab',
        },
        placeholderHint: '/public/projects/webswitch-9.jpg',
      },
      {
        id: 'ws-10',
        url: '/projects/webswitch-10.jpg',
        caption: {
          pt: 'YouTube rodando dentro do Opera 142 embarcado diretamente em uma aba do Webswitch',
          en: 'YouTube running inside Opera 142 embedded directly within a Webswitch tab',
        },
        placeholderHint: '/public/projects/webswitch-10.jpg',
      },
    ],
    problem: {
      pt: 'Navegadores tradicionais disparam telemetria e requests em segundo plano, poluem a interface com recursos fora do fluxo de engenharia e obrigam a manter vários browsers abertos para testar compatibilidade ou isolar cookies e extensões.',
      en: 'Mainstream browsers fire background telemetry, clutter the UI outside dev workflows, and force engineers to juggle multiple standalone browsers just to test cross-browser rendering or isolate cookies and extensions.',
    },
    solution: {
      pt: 'Escrevi o browser do zero em TypeScript sobre GJS, GTK 4 e WebKitGTK 6 (migrado do Electron). Implementei política medida de zero requests próprios, abertura de Chrome, Firefox, Edge e Opera dentro da própria aba via XWayland/Xlib com perfis descartáveis, suporte a extensões da Chrome Web Store (compilando 124 mil regras MV3 do uBlock para WebKit), Chrome DevTools via message bridge interno, controle de cookies por empresa, temas do Open VSX e hot-reload de user.css.',
      en: 'Built from scratch in TypeScript on GJS, GTK 4, and WebKitGTK 6 (migrated from Electron). Implemented measured zero-request privacy, in-tab Chrome/Firefox/Edge/Opera embedding via XWayland/Xlib with ephemeral profiles, Chrome Web Store extension support (compiling 124k uBlock MV3 rules to WebKit), portless Chrome DevTools via internal bridge, per-company cookie policies, Open VSX themes, and live-reloading user.css.',
    },
    impact: {
      pt: 'Engenharia de sistemas em Linux desktop: bindings GTK 4/WebKitGTK 6, sandboxing com bubblewrap, bridge interno de DevTools sem abrir portas, verificação SHA-256 de binários e suíte de selftest com screenshots.',
      en: 'Systems engineering on Linux desktop: GTK 4/WebKitGTK 6 bindings, bubblewrap sandboxing, portless DevTools bridge, SHA-256 binary verification, and automated screenshot selftests.',
    },
    stack: ['TypeScript', 'WebKitGTK 6', 'GTK 4 / GJS', 'XWayland / Xlib', 'Manifest V3', 'Linux'],
    githubUrl: 'https://github.com/andreas-yuji-fujiki-dev/webswitch-browser',
  },
  {
    id: 'makkina-soul',
    title: 'Makkina.soul (Macchina Core)',
    tagline: {
      pt: 'Sistema pessoal self-hosted em React, TypeScript e Node HTTP puro - Kanban com WIP limit, rotina semanal, tracker de hábitos, overview mensal e assistente Claude executando ações tipadas via CLI.',
      en: 'Self-hosted personal OS in React, TypeScript & pure Node HTTP - Kanban with WIP limits, weekly routines, habit tracking, monthly overview, and a Claude assistant executing typed JSON actions via CLI.',
    },
    category: { pt: 'Fullstack · AI Agents · Self-Hosted', en: 'Fullstack · AI Agents · Self-Hosted' },
    year: '2026',
    badge: { pt: 'Ubuntu Home Server + Claude', en: 'Ubuntu Home Server + Claude' },
    images: [
      {
        id: 'mk-1',
        url: '',
        caption: {
          pt: 'Kanban com áreas/prioridades customizáveis, WIP limit e painel do Claude',
          en: 'Kanban with custom areas/priorities, WIP limit & Claude side panel',
        },
        placeholderHint: '/public/projects/makkina-1.png',
      },
      {
        id: 'mk-2',
        url: '',
        caption: {
          pt: 'Rotina semanal de hábitos, controle de redução e overview mensal',
          en: 'Weekly habits grid, reduction tracker & monthly overview',
        },
        placeholderHint: '/public/projects/makkina-2.png',
      },
    ],
    problem: {
      pt: 'Organização pessoal normalmente fica espalhada entre apps separados (Kanban em um, hábitos em outro, metas em outro) sem automação conectada ao estado do dia a dia ou controle local dos dados.',
      en: 'Personal management usually ends up scattered across disconnected apps (Kanban, habits, goals) with no local data ownership or automation tied directly to daily state.',
    },
    solution: {
      pt: 'Construí a aplicação em React + TypeScript com servidor HTTP próprio em Node.js puro (sem framework), rodando no meu Ubuntu Server. O diferencial é a camada de IA: o backend invoca o Claude Code CLI autenticado em modo isolado (--restricted, cwd neutro, --resume por sessão) usando um protocolo de 15 ações JSON tipadas (ClaudeAction) para criar/mover cards, editar rotinas e atualizar metas direto pelo chat - além de alertas no WhatsApp e camada social.',
      en: 'Built with React + TypeScript and a zero-framework Node.js HTTP server running on my Ubuntu home server. The backend invokes the authenticated Claude Code CLI in isolated non-interactive mode (--restricted, neutral cwd, --resume sessions) over a protocol of 15 typed JSON actions (ClaudeAction) so the assistant can mutate Kanban cards, routines, and trackers directly from chat - alongside WhatsApp alerts and a social layer.',
    },
    impact: {
      pt: 'Em uso diário no meu home server: integra arquitetura fullstack limpa, manipulação de processos filho no Node (stdio otimizado sem stall de stdin), protocolo estruturado de ações para LLMs e persistência local.',
      en: 'Running daily on my home server: combines clean fullstack architecture, Node child-process orchestration (stdin-optimized stdio), structured LLM action protocols, and local persistence.',
    },
    stack: ['TypeScript', 'React', 'Node.js (HTTP)', 'Claude CLI Protocol', 'WhatsApp', 'Ubuntu Server'],
    githubUrl: 'https://github.com/andreas-yuji-fujiki-dev/makkina.soul',
  },
  {
    id: 'me-indica-la',
    title: 'Me Indica Lá',
    tagline: {
      pt: 'Plataforma fullstack estilo TripAdvisor para negócios locais com planos de assinatura e gateway de pagamento.',
      en: 'TripAdvisor-style fullstack local services marketplace with tiered subscriptions and payment gateway.',
    },
    category: { pt: 'Produto Fullstack · Freela', en: 'Fullstack Product · Client' },
    year: '2025',
    badge: { pt: 'Pagamentos & Produto', en: 'Payments & Product' },
    images: [
      {
        id: 'mi-1',
        url: '',
        caption: { pt: 'Exploração de negócios locais e avaliações', en: 'Local business discovery & reviews' },
        placeholderHint: '/public/projects/me-indica-1.png',
      },
      {
        id: 'mi-2',
        url: '',
        caption: { pt: 'Planos de assinatura e painel do prestador', en: 'Subscription plans & provider dashboard' },
        placeholderHint: '/public/projects/me-indica-2.png',
      },
    ],
    problem: {
      pt: 'Conectar clientes a prestadores de serviço confiáveis, permitindo que negócios se cadastrem, gerenciem horários e impulsionem sua visibilidade de forma recorrente.',
      en: 'Connect consumers to trusted local service providers while enabling businesses to manage listings and boost visibility via recurring plans.',
    },
    solution: {
      pt: 'Conduzi análise de requisitos, prototipação de telas com pensamento sistêmico e desenvolvimento fullstack: cadastro de negócios, avaliações, horários/endereços, contas, planos de assinatura e integração com gateway de pagamento.',
      en: 'Led requirements analysis, UI prototyping, and fullstack implementation: business profiles, reviews, opening hours, user accounts, subscription tiers, and payment gateway integration.',
    },
    impact: {
      pt: 'Entrega ponta a ponta atuando simultaneamente como analista de produto, designer de fluxo e engenheiro fullstack.',
      en: 'End-to-end delivery combining product discovery, systems thinking, and fullstack execution.',
    },
    stack: ['TypeScript', 'React', 'Node.js', 'Subscriptions', 'Payment Gateway', 'Prototyping'],
    githubUrl: 'https://github.com/andreas-yuji-fujiki-dev/me-indica-la',
  },
  {
    id: 'omarchy-plugins',
    title: 'Omarchy Linux Plugins',
    tagline: {
      pt: 'Contribuições open source para o ecossistema Omarchy Linux: gerenciador de apps e seletor de layout de teclado.',
      en: 'Open-source plugins for Omarchy Linux: streamlined app storefront and quick keyboard layout picker.',
    },
    category: { pt: 'Open Source · Linux', en: 'Open Source · Linux' },
    year: '2026',
    badge: { pt: 'Open Source', en: 'Open Source' },
    images: [
      {
        id: 'om-1',
        url: '',
        caption: { pt: 'omarchy-storefront - gestão simplificada de apps', en: 'omarchy-storefront - streamlined app management' },
        placeholderHint: '/public/projects/omarchy-storefront.png',
      },
      {
        id: 'om-2',
        url: '',
        caption: { pt: 'omarchy-keymap-picker - seletor rápido de layout', en: 'omarchy-keymap-picker - quick keyboard layout picker' },
        placeholderHint: '/public/projects/omarchy-keymap.png',
      },
    ],
    problem: {
      pt: 'Instalar/remover/atualizar pacotes e alternar layouts de teclado rapidamente no desktop Linux exigia comandos manuais repetitivos.',
      en: 'Installing, removing, and updating packages or switching keyboard layouts on Linux desktops required repetitive manual steps.',
    },
    solution: {
      pt: 'Desenvolvi dois plugins dedicados para a comunidade Omarchy: omarchy-storefront (instalação, remoção e atualização simplificada de apps) e omarchy-keymap-picker (troca rápida de layout de teclado).',
      en: 'Built two community plugins for Omarchy: omarchy-storefront (unified app install/remove/update) and omarchy-keymap-picker (instant keyboard layout switcher).',
    },
    impact: {
      pt: 'Contribuição open source para a comunidade do Omarchy, trabalhando direto com o ecossistema Linux e shell.',
      en: 'Open-source contribution for the Omarchy community, working directly with the Linux desktop and shell ecosystem.',
    },
    stack: ['Linux', 'Omarchy', 'QML / Shell', 'Open Source', 'DX'],
    githubUrl: 'https://github.com/andreas-yuji-fujiki-dev/omarchy-storefront',
    liveUrl: 'https://github.com/andreas-yuji-fujiki-dev/omarchy-keymap-picker',
  },
  {
    id: 'fivetoone-payment',
    title: 'FiveToOne Payment Fix',
    tagline: {
      pt: 'Correção crítica de fluxo de assinaturas com API do Asaas (crédito, débito e cartões internacionais).',
      en: 'Mission-critical subscription payment flow overhaul using Asaas API (credit, debit & international cards).',
    },
    category: { pt: 'Fintech / Pagamentos · Freela', en: 'Payments · Client' },
    year: '2025',
    images: [
      {
        id: 'fto-1',
        url: '/projects/fivetoone-1.jpg',
        caption: {
          pt: 'Landing page da Five To One English School',
          en: 'Five To One English School landing page',
        },
        placeholderHint: '/public/projects/fivetoone-1.jpg',
      },
      {
        id: 'fto-2',
        url: '/projects/fivetoone-2.jpg',
        caption: {
          pt: 'Seleção do plano e período antes de iniciar a contratação',
          en: 'Plan and billing period selection before starting checkout',
        },
        placeholderHint: '/public/projects/fivetoone-2.jpg',
      },
      {
        id: 'fto-3',
        url: '/projects/fivetoone-3.jpg',
        caption: {
          pt: 'Etapa 1 do checkout: dados pessoais simplificados (sem exigir endereço)',
          en: 'Checkout step 1: streamlined personal details (no address required)',
        },
        placeholderHint: '/public/projects/fivetoone-3.jpg',
      },
      {
        id: 'fto-4',
        url: '/projects/fivetoone-4.jpg',
        caption: {
          pt: 'Etapa 2: troca rápida de plano e período de fidelidade dentro do modal',
          en: 'Step 2: quick plan and commitment switching inside the modal',
        },
        placeholderHint: '/public/projects/fivetoone-4.jpg',
      },
      {
        id: 'fto-5',
        url: '/projects/fivetoone-5.jpg',
        caption: {
          pt: 'Etapa 2: revisão do pedido com resumo dos dados e valor do plano',
          en: 'Step 2: order review summarizing customer details and plan pricing',
        },
        placeholderHint: '/public/projects/fivetoone-5.jpg',
      },
      {
        id: 'fto-6',
        url: '/projects/fivetoone-6.jpg',
        caption: {
          pt: 'Etapa 3: pagamento via Pix integrado à API do Asaas',
          en: 'Step 3: Pix payment option integrated with the Asaas API',
        },
        placeholderHint: '/public/projects/fivetoone-6.jpg',
      },
      {
        id: 'fto-7',
        url: '/projects/fivetoone-7.jpg',
        caption: {
          pt: 'QR Code e código Pix Copia e Cola gerado em tempo real via Asaas',
          en: 'Real-time Pix QR code and copy-paste payload generated via Asaas',
        },
        placeholderHint: '/public/projects/fivetoone-7.jpg',
      },
      {
        id: 'fto-8',
        url: '/projects/fivetoone-8.jpg',
        caption: {
          pt: 'Etapa 3: checkout de cartão (crédito, débito e internacional) com detecção de bandeira',
          en: 'Step 3: card checkout (credit, debit & international) with brand detection',
        },
        placeholderHint: '/public/projects/fivetoone-8.jpg',
      },
    ],
    problem: {
      pt: 'Uma escola de inglês enfrentava falhas no fluxo de assinatura, impedindo alunos de cadastrar cartões e pagar via débito, crédito ou cartão internacional.',
      en: 'An English school was losing conversions due to broken subscription billing across credit, debit, and international cards.',
    },
    solution: {
      pt: 'Diagnostiquei e corrigi a integração com a API do Asaas, reestruturando o cadastro seguro de cartões e o tratamento dos diferentes meios de pagamento.',
      en: 'Diagnosed and rebuilt the Asaas API integration, enabling reliable card tokenization and multi-method checkout.',
    },
    impact: {
      pt: 'Fluxo de assinaturas estabilizado, permitindo pagamentos por crédito, débito e cartão internacional sem falhas.',
      en: 'Stabilized subscription billing across credit, debit, and international cards.',
    },
    stack: ['Node.js', 'TypeScript', 'Asaas API', 'Billing & Subscriptions'],
    githubUrl: 'https://github.com/andreas-yuji-fujiki-dev/fivetoone-payment-fix',
  },
  {
    id: 'habilita',
    title: 'Habilita (Produto, Fluxos & Web)',
    tagline: {
      pt: 'Discovery de produto, desenho completo de fluxos de usuário no Figma (Auth, matching de instrutores, Pix, Safe Women e edge cases financeiros), arquitetura inicial e plataforma web multi-público.',
      en: 'Product discovery, end-to-end Figma user flows (Auth, instructor matching, Pix, Safe Women & financial edge cases), initial architecture, and multi-audience web platform.',
    },
    category: { pt: 'Produto, UX Flows & Arquitetura', en: 'Product, UX Flows & Architecture' },
    year: '2025',
    badge: { pt: 'Fluxos Figma + Web', en: 'Figma Flows + Web' },
    images: [
      {
        id: 'hab-1',
        url: '/projects/habilita-1.png',
        caption: {
          pt: 'Plataforma web da Habilita - proposta de valor para alunos, instrutores autônomos e autoescolas',
          en: 'Habilita web platform - value proposition for students, independent instructors & driving schools',
        },
        placeholderHint: '/public/projects/habilita-1.png',
      },
      {
        id: 'hab-2',
        url: '/projects/habilita-2.png',
        caption: {
          pt: 'Figma: mapa macro dos fluxos desenhados (Auth + jornada completa do Aluno fora do MVP)',
          en: 'Figma: macro overview of user flows designed (Auth + full ideal Student journey)',
        },
        placeholderHint: '/public/projects/habilita-2.png',
      },
      {
        id: 'hab-3',
        url: '/projects/habilita-3.png',
        caption: {
          pt: 'Fluxo de Auth no Figma: login, primeiro acesso/redefinição condicional, recuperação por código e cadastro multi-perfil',
          en: 'Figma Auth flow: login, conditional first-access reset, email code recovery & multi-role signup',
        },
        placeholderHint: '/public/projects/habilita-3.png',
      },
      {
        id: 'hab-4',
        url: '/projects/habilita-4.png',
        caption: {
          pt: 'Base UI e Home do aluno no Figma: estados de navegação, pendências de documentos, barra de progresso da CNH e insights',
          en: 'Figma Student Base UI & Home: navigation states, pending docs, license progress bar & insights',
        },
        placeholderHint: '/public/projects/habilita-4.png',
      },
      {
        id: 'hab-5',
        url: '/projects/habilita-5.png',
        caption: {
          pt: 'Fluxo de solicitação de aula: mapa de instrutores no raio de 5km, endereços salvos, quantidade de aulas e escolha de pagamento',
          en: 'Class request flow: 5km nearby instructor map, saved addresses, lesson count & payment method picker',
        },
        placeholderHint: '/public/projects/habilita-5.png',
      },
      {
        id: 'hab-6',
        url: '/projects/habilita-6.jpg',
        caption: {
          pt: 'Matching e pagamento: busca em tempo real, fallback sem instrutor, cancelamento com reembolso, perfil/veículo e modal Pix com toasts',
          en: 'Matching & checkout: live search, no-instructor fallback, refund cancellation, instructor/vehicle card & Pix modal with states',
        },
        placeholderHint: '/public/projects/habilita-6.jpg',
      },
      {
        id: 'hab-7',
        url: '/projects/habilita-7.jpg',
        caption: {
          pt: 'Segurança durante a aula: política Safe Women, compartilhamento de trajeto ao vivo, placa Mercosul e código de verificação na chegada',
          en: 'In-lesson safety: Safe Women policy, real-time trip sharing, license plate verification & arrival PIN code',
        },
        placeholderHint: '/public/projects/habilita-7.jpg',
      },
      {
        id: 'hab-8',
        url: '/projects/habilita-8.jpg',
        caption: {
          pt: 'Edge cases financeiros: alteração de quantidade de aulas com reembolso automático via Pix ou cobrança da diferença',
          en: 'Financial edge cases: modifying lesson count with automatic Pix refund or delta payment flow',
        },
        placeholderHint: '/public/projects/habilita-8.jpg',
      },
      {
        id: 'hab-9',
        url: '/projects/habilita-9.png',
        caption: {
          pt: 'Página "Para Pais": rastreamento do trajeto ao vivo e verificação de CNH, DETRAN e certidão do instrutor',
          en: '"For Parents" page: live route tracking and instructor CNH, DETRAN & background verification',
        },
        placeholderHint: '/public/projects/habilita-9.png',
      },
      {
        id: 'hab-10',
        url: '/projects/habilita-10.png',
        caption: {
          pt: 'Feed de notícias integrado ao Google News acompanhando a nova regulamentação de instrutores autônomos',
          en: 'Google News-powered feed tracking new driving instructor regulations',
        },
        placeholderHint: '/public/projects/habilita-10.png',
      },
      {
        id: 'hab-11',
        url: '/projects/habilita-11.png',
        caption: {
          pt: 'Visão do marketplace de 3 pontas: proposta integrada para Autoescolas, Instrutores e Alunos',
          en: 'Three-sided marketplace overview: unified value for Driving Schools, Instructors & Students',
        },
        placeholderHint: '/public/projects/habilita-11.png',
      },
    ],
    problem: {
      pt: 'Estruturar um marketplace de aulas de direção do zero (alunos, instrutores autônomos, autoescolas e pais), alinhando visão de negócio, regras de segurança, fluxos financeiros e viabilidade técnica.',
      en: 'Structure a three-sided driving lessons marketplace from zero (students, independent instructors, driving schools & parents), aligning business rules, safety, payments, and technical feasibility.',
    },
    solution: {
      pt: 'Trabalhei ao lado do Product Designer Sênior Thiago Ballock (ex-Amil/Santander) no discovery, arquitetura inicial e desenho completo dos fluxos do app no Figma - cobrindo Auth multi-perfil, busca de instrutores por mapa, matching com fallbacks, Pix/Cartão, Safe Women, compartilhamento de rota em tempo real e edge cases de reembolso/diferença - além de desenvolver a plataforma web multi-público.',
      en: 'Partnered with Senior Product Designer Thiago Ballock (ex-Amil/Santander) on discovery, initial architecture, and end-to-end Figma app flows - covering multi-role Auth, map-based instructor search, matching fallbacks, Pix/Card checkout, Safe Women, live route sharing, and refund/delta edge cases - alongside building the multi-audience web platform.',
    },
    impact: {
      pt: 'Marco decisivo que consolidou meu perfil como engenheiro orientado a produto, unindo modelagem de fluxos/regras de negócio, arquitetura e execução frontend.',
      en: 'Pivotal milestone that solidified my profile as a product-minded engineer combining user flow modeling, business rules, architecture, and frontend execution.',
    },
    stack: ['Figma User Flows', 'Product Discovery', 'System Architecture', 'Information Architecture', 'Frontend'],
    githubUrl: 'https://github.com/andreas-yuji-fujiki-dev/habilita-landing-page',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'psichywrite',
    name: 'Psichywrite',
    description: {
      pt: 'Backend de editor de texto estilo Obsidian voltado para psicólogos acompanharem pacientes com profundidade.',
      en: 'Obsidian-inspired text editor backend helping psychologists track patient sessions in detail.',
    },
    category: 'freelance',
    stack: ['Node.js', 'TypeScript', 'Backend'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/psichywrite',
  },
  {
    id: 'auraly',
    name: 'Auraly (Acessibilidade + IA)',
    description: {
      pt: 'Ferramenta assistiva com IA e OCR projetada para ajudar um produtor musical com ~5% de visão a operar o computador.',
      en: 'AI & OCR assistive desktop tool designed to help a music producer with ~5% vision operate his computer.',
    },
    category: 'freelance',
    stack: ['AI', 'OCR', 'Accessibility'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/auraly',
  },
  {
    id: 'timeshift',
    name: 'TimeShift (Web + Blog)',
    description: {
      pt: 'Landing page corporativa com sistema de blog e autenticação em WordPress em produção.',
      en: 'Production company landing page with blog engine and authentication in WordPress.',
    },
    category: 'freelance',
    stack: ['WordPress', 'Auth', 'Web'],
    url: 'https://timeshift.com.br',
  },
  {
    id: 'korisko',
    name: 'Korisko Landing Page',
    description: {
      pt: 'Landing page criada para iniciativa de vertical de desenvolvimento sob medida.',
      en: 'Landing page built for a custom software development vertical.',
    },
    category: 'freelance',
    stack: ['Frontend', 'UI/UX', 'Product'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/korisko-landing-page-v1',
  },
  {
    id: 'landing-ecatalogos',
    name: 'eCatalogos Landing Pages',
    description: {
      pt: '3 a 4 páginas institucionais codadas pixel-perfect a partir do Figma antes mesmo de completar 18 anos.',
      en: '3–4 pixel-perfect frontend pages built from Figma designs before turning 18.',
    },
    category: 'freelance',
    stack: ['Frontend', 'Figma', 'CSS'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/landing-page-ecatalogos',
  },
  {
    id: 'insight-box',
    name: 'Insight Box',
    description: {
      pt: 'Primeiro freela profissional: ferramenta dedicada para coleta estruturada de feedbacks.',
      en: 'First paid freelance project: dedicated tool for structured user feedback collection.',
    },
    category: 'freelance',
    stack: ['JavaScript', 'HTML', 'CSS'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/insight-box',
  },
  {
    id: 'codebr',
    name: 'Code.com.br (Antiga LP)',
    description: {
      pt: 'Segundo freela profissional: desenvolvimento da antiga landing page do portal code.com.br.',
      en: 'Second freelance engagement: built the former landing page for code.com.br.',
    },
    category: 'freelance',
    stack: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/codebr',
  },
  {
    id: 'gtk3-purple',
    name: 'Material GTK3 Purple MOD',
    description: {
      pt: 'Primeiro projeto open source: tema GTK3 para Linux temático em roxo/Gengar com bordas customizadas.',
      en: 'First open-source project: Gengar-inspired purple GTK3 theme for Linux with custom borders.',
    },
    category: 'opensource',
    stack: ['Linux', 'GTK3', 'CSS', 'Open Source'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/Material-GTK3-Purple-MOD-With-Borders',
  },
  {
    id: 'omarchy-keymap',
    name: 'Omarchy Keymap Picker',
    description: {
      pt: 'Plugin open source para alternância rápida de layout de teclado no Omarchy Linux.',
      en: 'Open-source plugin for quick keyboard layout switching in Omarchy Linux.',
    },
    category: 'opensource',
    stack: ['Omarchy', 'Linux', 'Plugin'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/omarchy-keymap-picker',
  },
  {
    id: 'cinema-ticketing',
    name: 'Cinema Ticketing System',
    description: {
      pt: 'API backend em NestJS para reserva de ingressos de cinema (desafio técnico).',
      en: 'NestJS backend API for cinema ticket booking (technical assessment).',
    },
    category: 'backend',
    stack: ['NestJS', 'TypeScript', 'Backend'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/cinema-ticketing-system',
  },
  {
    id: 'teste-backend-ecatalogos',
    name: 'eCatalogos Backend Challenge',
    description: {
      pt: 'Teste técnico aprovado que consolidou minha transição para Fullstack (Express, Prisma, MariaDB).',
      en: 'Approved technical assessment that propelled my transition to Fullstack (Express, Prisma, MariaDB).',
    },
    category: 'backend',
    stack: ['Express.js', 'Prisma', 'MariaDB'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/teste-tecnico-backend-ecatalogos',
  },
  {
    id: 'nest-podcast',
    name: 'NestJS Podcast & Users APIs',
    description: {
      pt: 'APIs REST estruturadas com NestJS explorando módulos, DTOs e boas práticas de arquitetura.',
      en: 'Structured REST APIs built with NestJS exploring modules, DTOs, and clean architecture.',
    },
    category: 'backend',
    stack: ['NestJS', 'TypeScript', 'REST'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/nest-podcast-api',
  },
  {
    id: 'meeting-rooms',
    name: 'Meeting Rooms Challenge',
    description: {
      pt: 'Desafio algorítmico em JavaScript para agendamento e alocação eficiente de salas.',
      en: 'JavaScript algorithmic challenge for scheduling and room allocation.',
    },
    category: 'backend',
    stack: ['JavaScript', 'Algorithms'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/meeting-rooms-challenge',
  },
  {
    id: 'php-pizza',
    name: 'PHP Pizza Index (CRUD)',
    description: {
      pt: 'CRUD completo com PHP, MySQL e phpMyAdmin para dominar o ecossistema backend clássico.',
      en: 'Full CRUD app built with PHP, MySQL, and phpMyAdmin.',
    },
    category: 'backend',
    stack: ['PHP', 'MySQL'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/php-pizza-index',
  },
  {
    id: 'svelte-pollstorm',
    name: 'Pollstorm & Futurama (Svelte)',
    description: {
      pt: 'Exploração prática de reatividade compilada e estado com Svelte.',
      en: 'Hands-on exploration of compiled reactivity and state management with Svelte.',
    },
    category: 'foundations',
    stack: ['Svelte', 'Frontend'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/pollstorm-svelte',
  },
  {
    id: 'desmascarando-fake-news',
    name: 'Desmascarando Fake News',
    description: {
      pt: 'Projeto de extensão universitária voltado à conscientização e combate à desinformação.',
      en: 'University extension project focused on media literacy and combating misinformation.',
    },
    category: 'foundations',
    stack: ['Extension', 'Web', 'UNISA'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/desmascarando-fake-news',
  },
  {
    id: 'leetcode',
    name: 'LeetCode & Algoritmos',
    description: {
      pt: 'Prática contínua de estruturas de dados, complexidade e resolução de problemas.',
      en: 'Ongoing practice in data structures, complexity, and algorithmic problem solving.',
    },
    category: 'foundations',
    stack: ['Algorithms', 'Data Structures'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/leetcode',
  },
  {
    id: 'biccas-teaching',
    name: 'Biccas Landing Page (Mentoria)',
    description: {
      pt: 'Projeto desenvolvido didaticamente para ensinar HTML e CSS na prática para minha namorada.',
      en: 'Built as a hands-on teaching project to mentor my girlfriend in HTML and CSS.',
    },
    category: 'foundations',
    stack: ['HTML', 'CSS', 'Mentorship'],
    url: 'https://github.com/andreas-yuji-fujiki-dev/biccas-landing-page',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'freelance-oss',
    period: { pt: '2025 - Atual', en: '2025 - Present' },
    role: { pt: 'Desenvolvedor Fullstack Independente & Open Source', en: 'Independent Fullstack Engineer & Open Source' },
    company: 'Freelas · Produtos Próprios · Omarchy Linux',
    type: { pt: 'Autônomo / Produtos', en: 'Freelance / Products' },
    summary: {
      pt: 'Freelas para clientes (pagamentos, marketplaces, infra VPS) em paralelo a projetos próprios e contribuições open source.',
      en: 'Client work (payments, marketplaces, VPS infra) alongside personal projects and open-source contributions.',
    },
    highlights: [
      {
        pt: 'Desenvolvimento do WebSwitch Browser (browser focado em devs) e do Makkina.soul (sistema pessoal/social self-hosted com WhatsApp e integração Claude).',
        en: 'Built WebSwitch Browser (dev-focused browser) and Makkina.soul (self-hosted personal/social OS with WhatsApp & Claude AI).',
      },
      {
        pt: 'Construção fullstack do Me Indica Lá (plataforma estilo TripAdvisor com planos e gateway) e correção crítica de assinaturas da FiveToOne via API Asaas.',
        en: 'Fullstack build of Me Indica Lá (marketplace with subscriptions & gateway) and critical Asaas billing fix for FiveToOne.',
      },
      {
        pt: 'Configuração de servidor VPS e Firefly III para ibell.com.br, portal TimeShift, backend Psichywrite e 2 plugins open source para Omarchy Linux.',
        en: 'VPS & Firefly III setup for ibell.com.br, TimeShift portal, Psichywrite backend, and 2 open-source plugins for Omarchy Linux.',
      },
    ],
    tags: ['TypeScript', 'React', 'Node.js', 'NestJS', 'Asaas API', 'Linux / VPS', 'AI'],
  },
  {
    id: 'habilita-product',
    period: { pt: 'Início de 2025', en: 'Early 2025' },
    role: { pt: 'Arquitetura Inicial, Produto & Frontend', en: 'Initial Architecture, Product & Frontend' },
    company: 'Projeto Habilita (com Thiago Ballock)',
    type: { pt: 'Produto & Estratégia', en: 'Product & Strategy' },
    summary: {
      pt: 'Atuação próxima a um Product Designer Sênior (ex-Amil/Santander), participando de pesquisas, arquitetura inicial e alinhamento com stakeholders multidisciplinares.',
      en: 'Worked closely with a Senior Product Designer (ex-Amil/Santander) across product discovery, initial architecture, and cross-functional stakeholder alignment.',
    },
    highlights: [
      {
        pt: 'Desenho da arquitetura inicial imaginada do sistema, análise de requisitos e estudos de viabilidade técnica.',
        en: 'Designed the initial target system architecture, requirements analysis, and technical feasibility studies.',
      },
      {
        pt: 'Interlocução direta com times de produto, investidor, marketing e jurídico, traduzindo regras de negócio em decisões técnicas.',
        en: 'Collaborated directly with product, investor, marketing, and legal stakeholders, translating business needs into technical decisions.',
      },
      {
        pt: 'Proposta de arquitetura de informação para um fluxo-chave de usuário e desenvolvimento da landing page oficial.',
        en: 'Proposed information architecture for a core user journey and developed the official landing page.',
      },
    ],
    tags: ['Product Thinking', 'System Architecture', 'Requirements', 'Stakeholders', 'Landing Page'],
  },
  {
    id: 'ecatalogos',
    period: { pt: '2024 - 2025 (17–18 anos)', en: '2024 - 2025 (Age 17–18)' },
    role: { pt: 'Desenvolvedor Fullstack Júnior', en: 'Junior Fullstack Developer' },
    company: 'eCatalogos',
    type: { pt: 'Empresa · Fullstack', en: 'Company · Fullstack' },
    summary: {
      pt: 'Aprovado em entrevista técnica e 2 testes (React & React Native) ainda aos 17 anos. Evoluí rapidamente para Fullstack (MariaDB, Prisma, Express, TS), cabecei um projeto B2B e assumi responsabilidade de revisões de PR, performance e processos.',
      en: 'Passed technical interviews and React/React Native tests at age 17. Quickly stepped up to Fullstack (MariaDB, Prisma, Express, TS), spearheaded a B2B project, and owned PR reviews, performance, and team workflows.',
    },
    highlights: [
      {
        pt: 'Cabecei o desenvolvimento de um projeto B2B e atuava na revisão de PRs do time, garantindo padrão de código, arquitetura limpa e entregas seguras.',
        en: 'Spearheaded a B2B project and conducted team PR code reviews, ensuring code quality, clean architecture, and reliable releases.',
      },
      {
        pt: 'Refatoração de sistemas legados e otimização extrema de backend/frontend: reduzi o carregamento de um projeto de 1+ minuto para 1–2 segundos.',
        en: 'Refactored legacy systems and optimized backend/frontend performance: cut load times from 1+ minute down to 1–2 seconds.',
      },
      {
        pt: 'Introduzi Kanban na equipe para resolver gargalos operacionais, além de criar testes técnicos, avaliar entregas e entrevistar candidatos.',
        en: 'Introduced Kanban to fix workflow bottlenecks, created technical hiring tests, reviewed submissions, and interviewed candidates.',
      },
      {
        pt: 'Comunicação direta com clientes, explicação de trade-offs e viabilidade para liderança, e modernização do parque de máquinas (instalação de Pop!_OS em Mac Minis de 2015).',
        en: 'Communicated directly with clients, explained technical trade-offs to leadership, and modernized legacy 2015 Mac Minis with Pop!_OS.',
      },
    ],
    tags: ['React', 'React Native', 'TypeScript', 'Express.js', 'Prisma', 'MariaDB', 'B2B', 'PR Reviews', 'Kanban'],
  },
  {
    id: 'early-years',
    period: { pt: '2018 - 2024 (11–16 anos)', en: '2018 - 2024 (Age 11–16)' },
    role: { pt: 'Fundação, Primeiros Freelas & Open Source', en: 'Foundations, First Freelances & Open Source' },
    company: 'Estudo Autodidata · Projetos Reais',
    type: { pt: 'Origem & Base', en: 'Origins & Craft' },
    summary: {
      pt: 'Apresentado à programação pelo meu tio aos 10/11 anos com a vontade de criar jogos. Escrevi minha primeira linha de código aos 11 e nunca mais parei.',
      en: 'Introduced to coding by my uncle around age 10–11 wanting to build games. Wrote my first line of code at 11 and fell in love with engineering.',
    },
    highlights: [
      {
        pt: 'Aos 16 anos já dominava HTML, CSS, JavaScript e Node.js, com dezenas de projetos práticos e exercícios de algoritmos no GitHub.',
        en: 'By age 16, already proficient in HTML, CSS, JavaScript, and Node.js with dozens of practice projects and algorithms on GitHub.',
      },
      {
        pt: 'Entreguei meus dois primeiros freelas comerciais: Insight Box (coleta de feedbacks) e a antiga landing page do code.com.br.',
        en: 'Delivered my first two commercial freelance projects: Insight Box (feedback tool) and the former code.com.br landing page.',
      },
      {
        pt: 'Publiquei meu primeiro projeto open source: Material GTK3 Purple MOD (tema customizado para Linux inspirado em Gengar).',
        en: 'Published my first open-source project: Material GTK3 Purple MOD (custom Linux desktop theme inspired by Gengar).',
      },
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Algorithms', 'Linux GTK3'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: { pt: 'Frontend & Interfaces', en: 'Frontend & UI' },
    subtitle: {
      pt: 'Interfaces rápidas, tipadas e fiéis à intenção do produto.',
      en: 'Fast, type-safe interfaces true to product intent.',
    },
    skills: [
      'TypeScript',
      'React',
      'React Native',
      'Svelte',
      'SCSS / CSS Moderno',
      'HTML5 Semântico',
      'Figma-to-Code',
      'Design Systems',
    ],
  },
  {
    id: 'backend',
    title: { pt: 'Backend, Dados & Arquitetura', en: 'Backend, Data & Architecture' },
    subtitle: {
      pt: 'APIs escaláveis, microsserviços, modelagem relacional e fluxos críticos de negócio.',
      en: 'Scalable APIs, microservices, relational modeling, and mission-critical flows.',
    },
    skills: [
      'Node.js',
      'NestJS',
      'Microservices',
      'Express.js',
      'Prisma ORM',
      'MariaDB / MySQL',
      'REST APIs',
      'Asaas / Gateways',
      'PHP & Laravel',
    ],
  },
  {
    id: 'infra',
    title: { pt: 'AI, Cloud & Infraestrutura', en: 'AI, Cloud & Infrastructure' },
    subtitle: {
      pt: 'Engenharia acelerada por AI, deploy em nuvem (Cloudflare, AWS, Azure) e servidores Linux.',
      en: 'AI-accelerated engineering, cloud infrastructure (Cloudflare, AWS, Azure), and Linux servers.',
    },
    skills: [
      'Cloudflare',
      'AWS',
      'Azure',
      'Ubuntu Server & VPS',
      'Claude & LLM Agents',
      'Antigravity',
      'Engenharia de Prompts',
      'AI Code Review',
      'Self-Hosting / Linux',
    ],
  },
  {
    id: 'product',
    title: { pt: 'Produto, Processo & Liderança', en: 'Product, Process & Leadership' },
    subtitle: {
      pt: 'O que ajuda a alinhar código, negócio e time no dia a dia.',
      en: 'What helps keep code, business context, and teams aligned.',
    },
    skills: [
      'Code Review (PRs)',
      'Liderança de Projeto B2B',
      'Análise de Requisitos',
      'Trade-offs & Viabilidade',
      'Arquitetura de Informação',
      'Kanban & Gestão Ágil',
      'Comunicação com Clientes',
      'Entrevistas Técnicas',
    ],
  },
];

export const LINUX_DISTROS = [
  { name: 'Linux Mint', current: false },
  { name: 'Pop!_OS', current: false },
  { name: 'Ubuntu', current: false },
  { name: 'Arch Linux', current: false },
  { name: 'Fedora', current: false },
  { name: 'MX Linux', current: false },
  { name: 'Kubuntu', current: false },
  { name: 'Omarchy', current: true },
];

export const UNISA_TIMELINE: UniversitySemester[] = [
  {
    number: 1,
    period: '2026.1',
    status: 'completed',
    focus: { pt: 'Fundamentos & Lógica', en: 'Foundations & Logic' },
    subjects: [
      { pt: 'Algoritmos e Lógica de Programação', en: 'Algorithms & Programming Logic' },
      { pt: 'Introdução à Engenharia de Software', en: 'Intro to Software Engineering' },
      { pt: 'Arquitetura e Organização de Computadores', en: 'Computer Architecture & Organization' },
      { pt: 'Matemática para Computação', en: 'Mathematics for Computing' },
      { pt: 'Projeto Integrador I', en: 'Integrative Project I' },
    ],
  },
  {
    number: 2,
    period: '2026.2',
    status: 'current',
    focus: { pt: 'POO, Requisitos & Extensão', en: 'OOP, Requirements & Extension' },
    subjects: [
      { pt: 'Programação Orientada a Objetos', en: 'Object-Oriented Programming' },
      { pt: 'Estruturas de Dados', en: 'Data Structures' },
      { pt: 'Engenharia de Requisitos', en: 'Requirements Engineering' },
      { pt: 'Atividade Extensionista (Desmascarando Fake News)', en: 'Extension Project (Fake News Literacy)' },
      { pt: 'Projeto Integrador II', en: 'Integrative Project II' },
    ],
  },
  {
    number: 3,
    period: '2027.1',
    status: 'upcoming',
    focus: { pt: 'Dados & Sistemas', en: 'Data & Systems' },
    subjects: [
      { pt: 'Modelagem e Banco de Dados SQL', en: 'Database Modeling & SQL' },
      { pt: 'Sistemas Operacionais', en: 'Operating Systems' },
      { pt: 'Análise e Projeto de Software', en: 'Software Analysis & Design' },
    ],
  },
  {
    number: 4,
    period: '2027.2',
    status: 'upcoming',
    focus: { pt: 'Redes, Web & Qualidade', en: 'Networking, Web & QA' },
    subjects: [
      { pt: 'Redes de Computadores', en: 'Computer Networks' },
      { pt: 'Desenvolvimento Web Fullstack', en: 'Fullstack Web Development' },
      { pt: 'Qualidade e Testes de Software', en: 'Software Quality & Testing' },
    ],
  },
  {
    number: 5,
    period: '2028.1',
    status: 'upcoming',
    focus: { pt: 'Arquitetura & Métodos Ágeis', en: 'Architecture & Agile' },
    subjects: [
      { pt: 'Arquitetura de Software e Padrões de Projeto', en: 'Software Architecture & Design Patterns' },
      { pt: 'Gestão de Projetos e Metodologias Ágeis', en: 'Project Management & Agile' },
      { pt: 'Desenvolvimento Mobile', en: 'Mobile Development' },
    ],
  },
  {
    number: 6,
    period: '2028.2',
    status: 'upcoming',
    focus: { pt: 'Cloud & Segurança', en: 'Cloud & Security' },
    subjects: [
      { pt: 'Computação em Nuvem (Cloud)', en: 'Cloud Computing' },
      { pt: 'Segurança e Auditoria de Sistemas', en: 'Systems Security & Auditing' },
      { pt: 'Sistemas Distribuídos', en: 'Distributed Systems' },
    ],
  },
  {
    number: 7,
    period: '2029.1',
    status: 'upcoming',
    focus: { pt: 'IA & Ciência de Dados', en: 'AI & Data Science' },
    subjects: [
      { pt: 'Inteligência Artificial Aplicada', en: 'Applied Artificial Intelligence' },
      { pt: 'Ciência de Dados e Analytics', en: 'Data Science & Analytics' },
      { pt: 'Estágio Supervisionado', en: 'Supervised Internship' },
    ],
  },
  {
    number: 8,
    period: '2029.2',
    status: 'upcoming',
    focus: { pt: 'Conclusão & TCC', en: 'Capstone & Graduation' },
    subjects: [
      { pt: 'Trabalho de Conclusão de Curso (TCC)', en: 'Capstone Thesis (TCC)' },
      { pt: 'Governança e Ética em TI', en: 'IT Governance & Ethics' },
      { pt: 'Inovação e Empreendedorismo Tecnológico', en: 'Tech Innovation & Entrepreneurship' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-fullstack',
    title: 'Fullstack TypeScript & Node.js Architecture',
    issuer: 'Formação Prática & Projetos em Produção',
    year: '2025',
    skills: ['TypeScript', 'Node.js', 'NestJS', 'Prisma'],
  },
  {
    id: 'cert-react',
    title: 'React & React Native Engineering',
    issuer: 'Aprovação Técnica & Experiência Comercial',
    year: '2024',
    skills: ['React', 'React Native', 'UX'],
  },
  {
    id: 'cert-unisa-ext',
    title: 'Projeto de Extensão Universitária - Combate à Desinformação',
    issuer: 'UNISA · Universidade Santo Amaro',
    year: '2026',
    credentialUrl: 'https://github.com/andreas-yuji-fujiki-dev/desmascarando-fake-news',
    skills: ['Extensão', 'Web', 'Impacto Social'],
  },
];

export const BOOKS: BookItem[] = [
  // Técnicos
  {
    id: 'fundamentos-arq',
    title: 'Fundamentos da Arquitetura de Software',
    author: 'Mark Richards & Neal Ford',
    category: 'tech',
    takeaway: {
      pt: 'Tudo em arquitetura é trade-off - não existe bala de prata, existe contexto.',
      en: 'Everything in architecture is a trade-off - no silver bullets, only context.',
    },
  },
  {
    id: 'padroes-projeto',
    title: 'Padrões de Projeto (Design Patterns)',
    author: 'Erich Gamma et al. (GoF)',
    category: 'tech',
    takeaway: {
      pt: 'Vocabulário comum e soluções elegantes para problemas recorrentes de design.',
      en: 'Shared vocabulary and battle-tested solutions for recurring design problems.',
    },
  },
  {
    id: 'js-guia-definitivo',
    title: 'JavaScript: O Guia Definitivo',
    author: 'David Flanagan',
    category: 'tech',
    takeaway: {
      pt: 'Aprofundamento nos fundamentos reais da linguagem por baixo dos frameworks.',
      en: 'Deep mastery of the language fundamentals underneath modern frameworks.',
    },
  },
  {
    id: 'css-maujor',
    title: 'CSS - O Dinossauro do CSS',
    author: 'Maurício "Maujor" Samy Silva',
    category: 'tech',
    takeaway: {
      pt: 'Base sólida de layout, cascata e estilização sem depender de muletas.',
      en: 'Solid foundation in layout, cascade, and styling without crutches.',
    },
  },
  {
    id: 'html-maujor',
    title: 'HTML5 - O Dinossauro do CSS',
    author: 'Maurício "Maujor" Samy Silva',
    category: 'tech',
    takeaway: {
      pt: 'Semântica, acessibilidade e estruturação limpa da web desde cedo.',
      en: 'Semantics, accessibility, and clean web structure from early on.',
    },
  },
  {
    id: 'jquery-cookbook',
    title: 'jQuery Cookbook',
    author: 'Cody Lindley',
    category: 'tech',
    takeaway: {
      pt: 'Compreensão histórica do DOM e de como a web moderna evoluiu.',
      en: 'Historical understanding of DOM manipulation and how modern web evolved.',
    },
  },
  // Cultura Geral, Filosofia, Produto & Estratégia
  {
    id: 'startup-enxuta',
    title: 'A Startup Enxuta',
    author: 'Eric Ries',
    category: 'culture',
    takeaway: {
      pt: 'Construir, medir, aprender - base da minha mentalidade de dev orientado a produto.',
      en: 'Build, measure, learn - the foundation of my product-minded engineering.',
    },
  },
  {
    id: 'discurso-metodo',
    title: 'Discurso do Método',
    author: 'René Descartes',
    category: 'culture',
    takeaway: {
      pt: 'Dividir problemas complexos em partes menores e validar cada premissa.',
      en: 'Break complex problems into smaller parts and verify every premise.',
    },
  },
  {
    id: 'arte-da-guerra',
    title: 'A Arte da Guerra',
    author: 'Sun Tzu',
    category: 'culture',
    takeaway: {
      pt: 'Planejamento, leitura de cenário e escolha estratégica antes de agir.',
      en: 'Preparation, situational awareness, and strategic positioning before acting.',
    },
  },
  {
    id: 'o-principe',
    title: 'O Príncipe',
    author: 'Nicolau Maquiavel',
    category: 'culture',
    takeaway: {
      pt: 'Realismo pragmático sobre poder, liderança e dinâmica de organizações.',
      en: 'Pragmatic realism on leadership, incentives, and organizational dynamics.',
    },
  },
  {
    id: 'zaratustra',
    title: 'Assim Falava Zaratustra',
    author: 'Friedrich Nietzsche',
    category: 'culture',
    takeaway: {
      pt: 'Autonomia de pensamento, superação pessoal e criação dos próprios valores.',
      en: 'Independent thinking, self-overcoming, and forging your own path.',
    },
  },
  {
    id: 'como-fazer-amigos',
    title: 'Como Fazer Amigos e Influenciar Pessoas',
    author: 'Dale Carnegie',
    category: 'culture',
    takeaway: {
      pt: 'Comunicação empática com clientes, stakeholders e colegas de time.',
      en: 'Empathetic communication with clients, stakeholders, and teammates.',
    },
  },
  {
    id: 'manual-fbi',
    title: 'Manual de Persuasão do FBI',
    author: 'Jack Schafer',
    category: 'culture',
    takeaway: {
      pt: 'Escuta ativa, leitura de contexto humano e construção genuína de rapport.',
      en: 'Active listening, reading human context, and building genuine rapport.',
    },
  },
  {
    id: 'vencer-debate',
    title: 'Como Vencer um Debate Sem Precisar Ter Razão',
    author: 'Arthur Schopenhauer',
    category: 'culture',
    takeaway: {
      pt: 'Reconhecer falácias e manter clareza lógica em discussões técnicas.',
      en: 'Spotting fallacies and keeping logical clarity in technical debates.',
    },
  },
  {
    id: 'moby-dick',
    title: 'Moby Dick',
    author: 'Herman Melville',
    category: 'culture',
    takeaway: {
      pt: 'Obsessão, resiliência e o peso das grandes jornadas.',
      en: 'Obsession, resilience, and the weight of ambitious quests.',
    },
  },
  {
    id: 'pequeno-principe',
    title: 'O Pequeno Príncipe',
    author: 'Antoine de Saint-Exupéry',
    category: 'culture',
    takeaway: {
      pt: 'Simplicidade, curiosidade genuína e o que realmente importa nas conexões.',
      en: 'Simplicity, genuine curiosity, and what truly matters in relationships.',
    },
  },
  {
    id: 'chave-virada',
    title: 'A Chave da Virada',
    author: 'Desenvolvimento Pessoal',
    category: 'culture',
    takeaway: {
      pt: 'Disciplina prática e constância para virar o jogo nos momentos difíceis.',
      en: 'Practical discipline and consistency to turn the tide in tough moments.',
    },
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: 'mtg',
    title: { pt: 'Magic: The Gathering', en: 'Magic: The Gathering' },
    tag: { pt: 'ESTRATÉGIA & SISTEMAS', en: 'STRATEGY & SYSTEMS' },
    description: {
      pt: 'Deckbuilding é praticamente arquitetura de software: sinergia, gestão de recursos, probabilidades e adaptação ao meta.',
      en: 'Deckbuilding is basically software architecture: synergy, resource management, odds, and adapting to the meta.',
    },
    icon: 'sparkles',
    accent: true,
  },
  {
    id: 'anime',
    title: { pt: 'One Piece & Naruto', en: 'One Piece & Naruto' },
    tag: { pt: 'NARRATIVA & AMBIÇÃO', en: 'STORYTELLING & DRIVE' },
    description: {
      pt: 'Fã de longas jornadas, construção de mundo absurda e times onde cada pessoa tem um papel insubstituível.',
      en: 'Fan of grand journeys, deep world-building, and crews where every member has an irreplaceable role.',
    },
    icon: 'flame',
  },
  {
    id: 'games',
    title: { pt: 'Videogames (RE & Luta)', en: 'Gaming (RE & Fighters)' },
    tag: { pt: 'SURVIVAL & FRAME DATA', en: 'SURVIVAL & FRAME DATA' },
    description: {
      pt: 'Curto muito Resident Evil (gestão de recursos sob pressão) e jogos de luta - onde timing, leitura do oponente e execução fazem toda a diferença.',
      en: 'Big fan of Resident Evil (resource management under pressure) and fighting games - where timing, reads, and execution decide everything.',
    },
    icon: 'gamepad',
  },
  {
    id: 'gym',
    title: { pt: 'Academia & Disciplina', en: 'Gym & Discipline' },
    tag: { pt: 'CONSISTÊNCIA', en: 'CONSISTENCY' },
    description: {
      pt: 'Treino como válvula de escape e lembrete diário de que progresso real vem de consistência, não de atalhos.',
      en: 'Training as an outlet and daily reminder that real progress comes from consistency, not shortcuts.',
    },
    icon: 'dumbbell',
  },
  {
    id: 'cooking',
    title: { pt: 'Cozinhar', en: 'Cooking' },
    tag: { pt: 'CRIATIVIDADE', en: 'CREATIVITY' },
    description: {
      pt: 'Gosto de testar receitas, equilibrar sabores e cozinhar em casa - moro com minha namorada há quase 1 ano.',
      en: 'Love experimenting with recipes and cooking at home - living with my girlfriend for almost a year now.',
    },
    icon: 'utensils',
  },
  {
    id: 'homelab',
    title: { pt: 'Home Server & Linux', en: 'Home Server & Linux' },
    tag: { pt: 'INFRA PRÓPRIA', en: 'SELF-HOSTING' },
    description: {
      pt: 'Mantenho meu próprio servidor em casa (Ubuntu Server) rodando projetos reais como o Makkina.soul e customizo meu desktop Omarchy.',
      en: 'Running my own home server (Ubuntu Server) for real projects like Makkina.soul and tweaking my Omarchy desktop.',
    },
    icon: 'server',
  },
  {
    id: 'vision',
    title: { pt: 'Visão de Longo Prazo', en: 'Long-Term Vision' },
    tag: { pt: 'OBJETIVO PESSOAL', en: 'PERSONAL GOAL' },
    description: {
      pt: 'Crescer como engenheiro de software voltado a produto, construir carreira sólida com estabilidade (CLT/PJ) e seguir contribuindo para o ecossistema open source.',
      en: 'Grow as a product-minded software engineer, build a stable long-term career, and keep shipping open-source software.',
    },
    icon: 'target',
    wide: true,
  },
];

// Coloque suas imagens na pasta /public/gallery/ e ajuste imageUrl + legendas abaixo
export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'slide-1',
    imageUrl: '/projects/webswitch-1.jpg',
    tag: { pt: 'PROJETO AUTORAL', en: 'FLAGSHIP BUILD' },
    title: { pt: 'Webswitch Browser em ação', en: 'Webswitch Browser in action' },
    caption: {
      pt: 'Tela inicial minimalista (.webswitch/?q=) rodando no Omarchy Linux com interface customizável via user.css.',
      en: 'Minimal home screen (.webswitch/?q=) running on Omarchy Linux with live user.css theming.',
    },
    placeholderHint: '/public/projects/webswitch-1.jpg',
  },
  {
    id: 'slide-2',
    imageUrl: '/gallery/setup-homelab.jpg',
    tag: { pt: 'LINUX & HOME SERVER', en: 'LINUX & HOME SERVER' },
    title: { pt: 'Omarchy Linux + Ubuntu Home Server (SSH)', en: 'Omarchy Linux + Ubuntu Home Server (SSH)' },
    caption: {
      pt: 'Setup de 3 telas: Omarchy Linux no ultrawide, notebook conectado via SSH no servidor Ubuntu em casa (makkina) e o monitor secundário apoiado no JavaScript: O Guia Definitivo.',
      en: 'Three-screen workstation: Omarchy Linux on the ultrawide, laptop SSHed into my Ubuntu home server (makkina), and the side monitor propped up on JavaScript: The Definitive Guide.',
    },
    placeholderHint: '/public/gallery/setup-homelab.jpg',
  },
  {
    id: 'slide-3',
    imageUrl: '/gallery/workstation.jpg',
    tag: { pt: 'BASTIDORES · WORKSTATION', en: 'BEHIND THE SCENES · WORKSTATION' },
    title: { pt: 'Estação de trabalho em casa', en: 'Home workstation' },
    caption: {
      pt: 'Onde saem os projetos, estudos e o homelab rodando no dia a dia.',
      en: 'Where projects, studies, and the home server come together every day.',
    },
    placeholderHint: '/public/gallery/workstation.jpg',
  },
  {
    id: 'slide-4',
    imageUrl: '/gallery/books-stack.jpg',
    tag: { pt: 'ESTUDOS & BIBLIOTECA', en: 'STUDY & LIBRARY' },
    title: { pt: 'Algoritmos, UX, Produto & Marca', en: 'Algorithms, UX, Product & Brand' },
    caption: {
      pt: 'Pilha de leitura da biblioteca: Grokking Algorithms, Não Me Faça Pensar!, Guia de Estilo da Web, UX Design, Design de Identidade da Marca, Marketing de Permissão e Malcolm X Fala.',
      en: 'Library stack: Grokking Algorithms, Don’t Make Me Think!, Web Style Guide, UX Design, Designing Brand Identity, Permission Marketing, and Malcolm X Speaks.',
    },
    placeholderHint: '/public/gallery/books-stack.jpg',
  },
  {
    id: 'slide-5',
    imageUrl: '/gallery/magic-deck.jpg',
    tag: { pt: 'BASTIDORES · MTG', en: 'BEHIND THE SCENES · MTG' },
    title: { pt: 'Magic: The Gathering (Tidus, Yuna’s Guardian)', en: 'Magic: The Gathering (Tidus, Yuna’s Guardian)' },
    caption: {
      pt: 'Fora do terminal: deck Commander de Magic: The Gathering × Final Fantasy X.',
      en: 'Off the clock: Magic: The Gathering × Final Fantasy X Commander deck.',
    },
    placeholderHint: '/public/gallery/magic-deck.jpg',
  },
  {
    id: 'slide-6',
    imageUrl: '/gallery/black-cat.jpg',
    tag: { pt: 'COMPANHEIRO DE DEBUG', en: 'DEBUGGING COMPANION' },
    title: { pt: 'O gatinho preto da vida real', en: 'The real-life black cat' },
    caption: {
      pt: 'A inspiração real do gatinho preto que fica em cima do terminal na hero do portfólio.',
      en: 'The real inspiration behind the black cat perched on top of the hero terminal.',
    },
    placeholderHint: '/public/gallery/black-cat.jpg',
    position: 'center 35%',
  },
  {
    id: 'slide-7',
    imageUrl: '/gallery/fora-do-terminal.jpg',
    tag: { pt: 'FORA DO TERMINAL', en: 'AWAY FROM KEYBOARD' },
    title: {
      pt: 'Minha namorada e eu (juntos há 4 anos)',
      en: 'My girlfriend and me (together for 4 years)',
    },
    caption: {
      pt: 'Momentos leves fora do terminal, longe do código e dos deploys.',
      en: 'Light moments away from the keyboard, code, and deploys.',
    },
    placeholderHint: '/public/gallery/fora-do-terminal.jpg',
  },
];
