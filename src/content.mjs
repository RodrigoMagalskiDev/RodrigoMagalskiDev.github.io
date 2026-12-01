// Todo o conteúdo do site, nos dois idiomas.
// Campos de texto usam { pt, en }. Listas de tecnologias e imagens são compartilhadas.

const img = (name, alt) => ({ src: `/assets/img/projects/${name}.jpg`, alt });

export const ui = {
  pt: {
    htmlLang: 'pt-BR',
    title: 'Rodrigo Magalski Rubin — Software Engineer · Soluções com IA',
    description:
      'Engenheiro de software especializado em soluções com IA: sistemas, aplicativos, integrações e sites que automatizam processos, com IA no produto e no desenvolvimento. Delphi, Java, Go, Flutter, React e SQL.',
    nav: { about: 'Sobre', services: 'Serviços', experience: 'Experiência', projects: 'Projetos', stack: 'Stack', education: 'Formação', contact: 'Contato' },
    skip: 'Pular para o conteúdo',
    otherLang: { label: 'EN', title: 'Read in English', href: '/en/' },
    theme: 'Alternar tema claro/escuro',
    menu: 'Abrir menu',
    hero: {
      eyebrow: 'Software Engineer · Soluções com IA',
      lead: 'Crio sistemas, aplicativos, integrações e sites com IA — para automatizar processos e entregar software de mais qualidade, do modelo de dados à produção.',
      sub: 'Hoje construo software de gestão pública na Digifred e produtos SaaS na Eidara. Também atendo projetos sob medida para empresas.',
      location: 'Frederico Westphalen, RS · Brasil',
      ctaProjects: 'Ver projetos',
      ctaContact: 'Fale comigo',
      ctaResume: 'Currículo (PDF)',
      photoAlt: 'Foto de Rodrigo Magalski Rubin',
    },
    stats: [
      { value: '5+', label: 'anos desenvolvendo software' },
      { value: '700+', label: 'empresas usando o ERP em que atuei' },
      { value: '8+', label: 'apps e sistemas levados à produção' },
      { value: '~2h', label: 'por dia economizadas com automação' },
    ],
    about: {
      title: 'Sobre',
      kicker: 'Do suporte à arquitetura',
      paragraphs: [
        'Sou engenheiro de software e uso IA em duas frentes: no meu processo de desenvolvimento — da ideia e do protótipo ao código, à refatoração e à correção de bugs — para entregar mais rápido sem abrir mão da qualidade, e dentro dos próprios produtos, como no gerador de desafios do Desconecte.',
        'Comecei em 2019 no suporte de um ERP usado por mais de 700 empresas de varejo, distribuição, farmácias, agropecuárias e supermercados. Conhecer o sistema pelo lado de quem usa me levou ao desenvolvimento: passei a criar módulos em Delphi, apps Android nativos em Java e Kotlin e integrações com APIs externas.',
        'Hoje, na Digifred, trabalho com GRP — software de gestão para órgãos públicos — em folha de pagamento, ponto eletrônico, licitações, compras e contabilidade, com integrações ao PNCP, LicitaCon e eSocial. Em paralelo, na Eidara, desenho e construo produtos SaaS completos: backend, web e mobile, com IA em todo o processo de desenvolvimento.',
        'Gosto de problemas que atravessam camadas: migrar dados entre sistemas, levar um legado Delphi para a web, ou fazer um app conversar com um ERP sem perder consistência — e de encontrar onde a IA tira trabalho repetitivo das pessoas.',
      ],
    },
    services: {
      title: 'Serviços',
      intro: 'Projetos sob medida para empresas — da ideia à produção, com IA onde ela gera resultado.',
      items: [
        { title: 'Automação de processos com IA', text: 'Rotinas manuais e repetitivas viram fluxos automáticos: leitura e preenchimento de documentos, triagem de mensagens, geração de relatórios e integrações que dispensam retrabalho.' },
        { title: 'Integrações com IA', text: 'Modelos como ChatGPT e Claude conectados aos seus sistemas: ERP, WhatsApp, APIs e bancos de dados — com regras claras sobre o que a IA pode ver e fazer.' },
        { title: 'Sistemas e SaaS com IA', text: 'Plataformas web completas, do modelo de dados ao deploy, com recursos de IA dentro do produto: assistentes, geração de conteúdo, sugestões e análises.' },
        { title: 'Apps mobile', text: 'Flutter e Android nativo: offline-first, notificações push, assinaturas no app, recursos de IA e publicação na Play Store e App Store.' },
        { title: 'Sites e landing pages', text: 'Sites rápidos, bilíngues e otimizados para buscadores e para ferramentas de IA, como este.' },
        { title: 'Sistemas corporativos e legado', text: 'ERP e GRP em Delphi e SQL, integrações com o governo (PNCP, LicitaCon, eSocial) e modernização de legado com apoio de IA na análise e na migração.' },
      ],
      processTitle: 'Como uso IA no desenvolvimento',
      process: [
        { title: 'Entendimento', text: 'Levantamento do processo e dos requisitos, organizados no Jira com apoio do Rovo.' },
        { title: 'Protótipo', text: 'Ideias validadas rápido, com ChatGPT para explorar alternativas antes de escrever código.' },
        { title: 'Desenvolvimento', text: 'Claude Code e Codex aceleram código, testes e documentação — com as decisões de arquitetura nas minhas mãos.' },
        { title: 'Revisão e testes', text: 'Todo código gerado com IA passa por revisão humana e testes antes de ir para produção.' },
        { title: 'Entrega e evolução', text: 'Deploy contínuo, monitoramento e melhorias a partir do uso real.' },
      ],
      careTitle: 'Cuidados com qualidade e segurança',
      care: [
        'Revisão humana de tudo o que a IA produz',
        'Testes automatizados nos fluxos críticos',
        'Privacidade e LGPD: dados sensíveis só vão para um modelo quando é necessário e permitido',
        'Custo de API previsível e monitorado',
        'Código, dados e acessos ficam com o cliente',
      ],
      cta: 'Conte sobre seu projeto',
    },
    experience: { title: 'Experiência', kicker: 'Trajetória', current: 'atual' },
    projects: {
      title: 'Projetos',
      kicker: 'Trabalho selecionado',
      intro: 'Produtos que desenhei e construí, da arquitetura à publicação.',
      role: 'Meu papel',
      challenge: 'Desafio',
      solution: 'O que construí',
      ai: 'Uso de IA',
      highlights: 'Destaques',
      others: 'Outros projetos',
      gallery: 'Capturas de tela',
      open: 'Ampliar imagem',
      close: 'Fechar',
      prev: 'Anterior',
      next: 'Próxima',
    },
    stack: { title: 'Stack', kicker: 'Ferramentas do dia a dia' },
    education: { title: 'Formação', kicker: 'Estudo contínuo', certs: 'Certificações e cursos', languages: 'Idiomas' },
    contact: {
      title: 'Contato',
      kicker: 'Vamos conversar',
      text: 'Quer automatizar um processo, integrar IA aos seus sistemas ou tirar um produto do papel? Mande uma mensagem — respondo por e-mail.',
      name: 'Nome',
      email: 'E-mail',
      message: 'Mensagem',
      send: 'Enviar mensagem',
      sending: 'Enviando…',
      ok: 'Mensagem enviada. Obrigado! Respondo em breve.',
      fail: 'Não foi possível enviar agora. Tente pelo e-mail ao lado.',
      or: 'Ou, se preferir:',
    },
  },
  en: {
    htmlLang: 'en',
    title: 'Rodrigo Magalski Rubin — Software Engineer · AI Solutions',
    description:
      'Software engineer specializing in AI solutions: systems, apps, integrations and websites that automate processes, with AI in the product and in the development process. Delphi, Java, Go, Flutter, React and SQL.',
    nav: { about: 'About', services: 'Services', experience: 'Experience', projects: 'Projects', stack: 'Stack', education: 'Education', contact: 'Contact' },
    skip: 'Skip to content',
    otherLang: { label: 'PT', title: 'Ler em português', href: '/' },
    theme: 'Toggle light/dark theme',
    menu: 'Open menu',
    hero: {
      eyebrow: 'Software Engineer · AI Solutions',
      lead: 'I build systems, apps, integrations and websites with AI — to automate processes and ship higher-quality software, from the data model all the way to production.',
      sub: 'Today I build public-sector management software at Digifred and SaaS products at Eidara. I also take on custom projects for businesses.',
      location: 'Frederico Westphalen, RS · Brazil',
      ctaProjects: 'See projects',
      ctaContact: 'Get in touch',
      ctaResume: 'Résumé (PDF, PT-BR)',
      photoAlt: 'Photo of Rodrigo Magalski Rubin',
    },
    stats: [
      { value: '5+', label: 'years building software' },
      { value: '700+', label: 'companies running the ERP I worked on' },
      { value: '8+', label: 'apps and systems shipped to production' },
      { value: '~2h', label: 'a day saved through automation' },
    ],
    about: {
      title: 'About',
      kicker: 'From support to architecture',
      paragraphs: [
        'I’m a software engineer who uses AI on two fronts: in my development process — from idea and prototype to code, refactoring and bug fixing — to ship faster without giving up quality, and inside the products themselves, like the Desconecte challenge generator.',
        'I started in 2019 supporting an ERP used by more than 700 companies in retail, distribution, pharmacies, agribusiness and supermarkets. Learning the system from the user’s side pulled me into development: I began building Delphi modules, native Android apps in Java and Kotlin, and integrations with external APIs.',
        'Today, at Digifred, I work on GRP — management software for public agencies — across payroll, time tracking, procurement, purchasing and accounting, integrating with Brazilian government platforms such as PNCP, LicitaCon and eSocial. Alongside that, at Eidara, I design and build complete SaaS products — backend, web and mobile — with AI throughout the development process.',
        'I enjoy problems that cut across layers: migrating data between systems, moving a legacy Delphi system to the web, or making a mobile app talk to an ERP without losing consistency — and finding where AI can take repetitive work off people’s plates.',
      ],
    },
    services: {
      title: 'Services',
      intro: 'Custom projects for businesses — from idea to production, with AI where it pays off.',
      items: [
        { title: 'AI process automation', text: 'Manual, repetitive routines become automated flows: reading and filling in documents, triaging messages, generating reports and integrations that remove rework.' },
        { title: 'AI integrations', text: 'Models such as ChatGPT and Claude connected to your systems: ERP, WhatsApp, APIs and databases — with clear rules on what the AI can see and do.' },
        { title: 'AI-powered systems & SaaS', text: 'Complete web platforms, from data model to deploy, with AI features inside the product: assistants, content generation, suggestions and analytics.' },
        { title: 'Mobile apps', text: 'Flutter and native Android: offline-first, push notifications, in-app subscriptions, AI features and release to Google Play and the App Store.' },
        { title: 'Websites & landing pages', text: 'Fast, bilingual websites optimized for search engines and AI tools, like this one.' },
        { title: 'Enterprise & legacy systems', text: 'ERP and GRP in Delphi and SQL, Brazilian government integrations (PNCP, LicitaCon, eSocial) and legacy modernization with AI-assisted analysis and migration.' },
      ],
      processTitle: 'How I use AI in development',
      process: [
        { title: 'Discovery', text: 'Mapping the process and requirements, organized in Jira with help from Rovo.' },
        { title: 'Prototype', text: 'Ideas validated quickly, using ChatGPT to explore alternatives before writing code.' },
        { title: 'Build', text: 'Claude Code and Codex speed up code, tests and documentation — while architecture decisions stay with me.' },
        { title: 'Review & test', text: 'Every piece of AI-generated code goes through human review and testing before production.' },
        { title: 'Ship & evolve', text: 'Continuous deployment, monitoring and improvements driven by real usage.' },
      ],
      careTitle: 'Quality and safety',
      care: [
        'Human review of everything AI produces',
        'Automated tests on critical flows',
        'Privacy and LGPD (Brazil’s GDPR): sensitive data only reaches a model when necessary and allowed',
        'Predictable, monitored API costs',
        'Code, data and access stay with the client',
      ],
      cta: 'Tell me about your project',
    },
    experience: { title: 'Experience', kicker: 'Career', current: 'present' },
    projects: {
      title: 'Projects',
      kicker: 'Selected work',
      intro: 'Products I designed and built, from architecture to release.',
      role: 'My role',
      challenge: 'Challenge',
      solution: 'What I built',
      ai: 'How AI was used',
      highlights: 'Highlights',
      others: 'Other projects',
      gallery: 'Screenshots',
      open: 'Enlarge image',
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
    },
    stack: { title: 'Stack', kicker: 'Day-to-day tools' },
    education: { title: 'Education', kicker: 'Always learning', certs: 'Certifications & courses', languages: 'Languages' },
    contact: {
      title: 'Contact',
      kicker: 'Let’s talk',
      text: 'Want to automate a process, plug AI into your systems or get a product off the ground? Send me a message — I’ll reply by email.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send message',
      sending: 'Sending…',
      ok: 'Message sent. Thank you! I’ll get back to you soon.',
      fail: 'Couldn’t send right now. Please use the email link instead.',
      or: 'Or, if you prefer:',
    },
  },
};

export const experience = [
  {
    company: 'Digifred Sistemas',
    role: { pt: 'Software Engineer', en: 'Software Engineer' },
    period: { pt: 'abr 2025', en: 'Apr 2025' },
    current: true,
    place: { pt: 'Frederico Westphalen, RS', en: 'Frederico Westphalen, Brazil' },
    summary: {
      pt: 'GRP — sistemas de gestão para órgãos públicos.',
      en: 'GRP — management systems for public agencies.',
    },
    bullets: {
      pt: [
        'Novos módulos, funcionalidades e integrações em Delphi e SQL, com foco em folha de pagamento e ponto eletrônico, além de licitações, compras, contabilidade e portais.',
        'Integrações com plataformas do governo — PNCP, LicitaCon e eSocial — e com relógios de ponto, via APIs REST em Delphi e Java (JSON, JWT).',
        'Desenvolvimento integral de três apps em Flutter, das decisões técnicas à publicação na Play Store:',
        'Digi Ponto — registro de ponto online e offline, ajustes de marcação, justificativa de faltas, jornada em tempo real e espelho de ponto mensal.',
        'Digi Servidor — consulta, impressão e compartilhamento de contracheques e demonstrativos (folha mensal, férias, 13º e rescisões).',
        'Digi Assinatura — assinatura digital de documentos da contabilidade pública, com visualização de PDF e assinatura ou rejeição pelo celular.',
        'Automação de integrações e rotinas legadas, eliminando cerca de duas horas diárias de trabalho operacional.',
        'Modelagem e evolução de bancos Firebird, PostgreSQL e MySQL: procedures, triggers, índices e otimização de consultas.',
      ],
      en: [
        'New modules, features and integrations in Delphi and SQL, focused on payroll and time tracking, plus procurement, purchasing, accounting and portals.',
        'Integrations with Brazilian government platforms — PNCP, LicitaCon and eSocial — and with time clocks, via REST APIs in Delphi and Java (JSON, JWT).',
        'Built three Flutter apps end to end, from technical decisions to Google Play release:',
        'Digi Ponto — online and offline time clock, punch adjustment requests, absence justifications, real-time work hours and monthly timesheets.',
        'Digi Servidor — view, print and share payslips and pay statements (monthly payroll, vacation, 13th salary and terminations).',
        'Digi Assinatura — digital signing of public accounting documents, with PDF preview and sign-or-reject from the phone.',
        'Automated integrations and legacy routines, removing roughly two hours of manual work per day.',
        'Designed and evolved Firebird, PostgreSQL and MySQL databases: procedures, triggers, indexes and query tuning.',
      ],
    },
    tags: ['Delphi', 'SQL', 'Java', 'Flutter', 'APIs REST', 'Firebird', 'PostgreSQL'],
  },
  {
    company: 'Eidara',
    role: { pt: 'Software Engineer', en: 'Software Engineer' },
    period: { pt: 'ago 2023', en: 'Aug 2023' },
    current: true,
    place: { pt: 'Remoto', en: 'Remote' },
    summary: {
      pt: 'Sites, sistemas e apps sob medida — e os produtos SaaS Eidara+, Eidara PET e Eidara FIT.',
      en: 'Custom websites, systems and apps — plus the Eidara+, Eidara PET and Eidara FIT SaaS products.',
    },
    bullets: {
      pt: [
        'Concepção, arquitetura e desenvolvimento dos SaaS Eidara+, Eidara PET e Eidara FIT, em todo o ciclo de vida.',
        'Backend em Go, front-end em React e apps em Flutter, com APIs REST, autenticação Firebase e notificações push.',
        'Modelagem de dados, regras de negócio, integrações e deploy contínuo na AWS.',
        'Responsável pelas decisões técnicas, qualidade, desempenho e evolução dos produtos.',
      ],
      en: [
        'Conceived, architected and built the Eidara+, Eidara PET and Eidara FIT SaaS products across their whole lifecycle.',
        'Backend in Go, front-end in React and apps in Flutter, with REST APIs, Firebase authentication and push notifications.',
        'Data modeling, business rules, integrations and continuous delivery on AWS.',
        'Owner of technical decisions, quality, performance and product evolution.',
      ],
    },
    tags: ['Go', 'React', 'TypeScript', 'Flutter', 'AWS', 'Firebase', 'PostgreSQL'],
  },
  {
    company: 'PBNEW Sistemas',
    role: { pt: 'Desenvolvedor de Software', en: 'Software Developer' },
    period: { pt: 'jan 2022 – abr 2025', en: 'Jan 2022 – Apr 2025' },
    place: { pt: 'Frederico Westphalen, RS', en: 'Frederico Westphalen, Brazil' },
    summary: {
      pt: 'ERP para mais de 700 empresas de varejo, distribuidoras, farmácias, agropecuárias e supermercados.',
      en: 'ERP serving 700+ companies in retail, distribution, pharmacies, agribusiness and supermarkets.',
    },
    bullets: {
      pt: [
        'Novos módulos, funcionalidades e integrações com APIs externas no ERP em Delphi.',
        'Apps Android nativos em Java e Kotlin integrados ao ERP, com foco em estabilidade e experiência de uso.',
        'Rotinas de sincronização e migração de dados entre sistemas.',
        'Modelagem e otimização de bancos SQL, consultas e procedures de alto desempenho.',
      ],
      en: [
        'New modules, features and external API integrations in the Delphi ERP.',
        'Native Android apps in Java and Kotlin connected to the ERP, focused on stability and user experience.',
        'Data synchronization and migration routines between systems.',
        'SQL database modeling and tuning: high-performance queries and procedures.',
      ],
    },
    tags: ['Delphi', 'Java', 'Kotlin', 'Android', 'SQL', 'APIs REST'],
  },
  {
    company: 'PBNEW Sistemas',
    role: { pt: 'Analista de Suporte de Sistemas', en: 'Systems Support Analyst' },
    period: { pt: 'mai 2019 – dez 2021', en: 'May 2019 – Dec 2021' },
    place: { pt: 'Frederico Westphalen, RS', en: 'Frederico Westphalen, Brazil' },
    summary: {
      pt: 'Sustentação do ERP em produção, entre usuários e o time de desenvolvimento.',
      en: 'Kept the ERP running in production, bridging users and the dev team.',
    },
    bullets: {
      pt: [
        'Diagnóstico e resolução de incidentes em produção, com análise de causa raiz.',
        'Testes funcionais e homologação de novas versões antes da implantação.',
        'Documentação de problemas e redução de falhas recorrentes.',
      ],
      en: [
        'Diagnosed and resolved production incidents with root-cause analysis.',
        'Functional testing and sign-off of new releases before rollout.',
        'Documented issues and helped reduce recurring failures.',
      ],
    },
    tags: ['ERP', 'SQL', 'QA'],
  },
];

export const featured = [
  {
    id: 'eidara-mais',
    name: 'Eidara+',
    tagline: { pt: 'Fidelização, vitrine e vendas online para empresas', en: 'Loyalty, storefront and online sales for businesses' },
    links: [
      { label: { pt: 'Ver site', en: 'Visit site' }, href: 'https://mais.eidara.com.br' },
      { label: { pt: 'Abrir demonstração', en: 'Open live demo' }, href: 'https://mais.eidara.com.br/conta/cliente?demo=1' },
    ],
    role: {
      pt: 'Responsável pelo produto de ponta a ponta: definição de funcionalidades, arquitetura multiempresa, modelagem de dados, API, interfaces web e publicação.',
      en: 'End-to-end ownership: feature definition, multi-tenant architecture, data modeling, API, web interfaces and deployment.',
    },
    challenge: {
      pt: 'Pequenos negócios dependem de cartão fidelidade de papel e de marketplaces que cobram comissão por pedido. Faltava um jeito simples de vender online, receber agendamentos e fazer o cliente voltar — sem trocar o sistema de vendas que a empresa já usa.',
      en: 'Small businesses rely on paper loyalty cards and marketplaces that take a commission on every order. They lacked a simple way to sell online, take bookings and bring customers back — without replacing the sales system they already use.',
    },
    solution: {
      pt: 'Plataforma multiempresa: cada negócio ganha uma vitrine com link próprio para vender produtos e receber agendamentos, e um painel para gerir catálogo, pedidos, agenda e um programa de fidelidade com pontos, desafios, recompensas e campanhas. Os clientes acumulam pontos por loja em um portal único, e quem usa outro sistema de vendas emite no caixa um QR Code de uso único para o cliente pontuar.',
      en: 'A multi-tenant platform: each business gets a shareable storefront to sell products and take bookings, plus a dashboard to manage catalog, orders, calendar and a loyalty program with points, challenges, rewards and campaigns. Customers collect points per store in a single portal, and businesses on another POS issue a single-use QR code at checkout so the customer still earns points.',
    },
    ai: {
      pt: 'IA no processo: prototipação de telas e fluxos, criação de conteúdos e automação de partes do desenvolvimento — da implementação às integrações com Instagram e Google Maps.',
      en: 'AI in the process: prototyping screens and flows, creating content and automating parts of development — from implementation to the Instagram and Google Maps integrations.',
    },
    highlights: {
      pt: [
        'Fidelidade com pontos, desafios, recompensas e bônus por avaliação no Google',
        'Pontos por compras externas via QR Code de uso único',
        'Agenda por profissional ou por capacidade simultânea',
        'Pedidos com envio opcional ao WhatsApp e integração com Instagram e Google Maps',
        'Valores recalculados no servidor, transações idempotentes e rate limit',
      ],
      en: [
        'Loyalty with points, challenges, rewards and Google review bonuses',
        'Points for external purchases via single-use QR codes',
        'Scheduling per professional or by shared capacity',
        'Orders with optional WhatsApp hand-off and Instagram and Google Maps integration',
        'Server-side price recalculation, idempotent transactions and rate limiting',
      ],
    },
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'Cloud Functions', 'Firestore', 'Firebase Auth', 'Instagram API', 'Google Maps'],
    images: [
      img('eidara-mais-painel', 'Painel — produtos'),
      img('eidara-mais-vitrine', 'Vitrine da loja no celular'),
      img('eidara-mais-campanhas', 'Painel — regras de pontuação'),
      img('eidara-mais-cliente', 'Experiência do cliente'),
      img('eidara-mais-regras', 'Painel — configuração de fidelidade'),
      img('eidara-mais-pontos', 'Pontos e recompensas do cliente'),
    ],
  },
  {
    id: 'eidara-pet',
    name: 'Eidara PET',
    tagline: { pt: 'Plataforma SaaS para o setor pet', en: 'SaaS platform for the pet industry' },
    links: [
      { label: { pt: 'Ver na Google Play', en: 'View on Google Play' }, href: 'https://play.google.com/store/apps/details?id=br.com.rodrigomagalskidev.app_pet' },
    ],
    role: {
      pt: 'Arquitetura e desenvolvimento completo: backend com API REST, painel web para as empresas e app mobile para os tutores, da modelagem de dados à publicação nas lojas.',
      en: 'Architecture and full development: REST API backend, web dashboard for businesses and mobile app for pet owners, from data modeling to store release.',
    },
    challenge: {
      pt: 'Petshops, clínicas e hotéis para pets precisavam centralizar agenda, hospedagem e vacinação, e os tutores não tinham um canal único para encontrar serviços e agendar.',
      en: 'Pet shops, vet clinics and pet hotels needed one place for scheduling, boarding and vaccinations — and pet owners had no single channel to find services and book.',
    },
    solution: {
      pt: 'Dois produtos sobre o mesmo backend: um app para tutores, com empresas próximas, agendamentos, hospedagem, carteira de vacinação e pets perdidos ou para adoção; e um painel web para as empresas, com serviços, agenda, hotel, produtos, funcionários com permissões e relatórios.',
      en: 'Two products on one backend: an app for pet owners with nearby businesses, bookings, boarding, vaccination records and lost or adoptable pets; and a web dashboard for businesses with services, calendar, boarding, products, staff permissions and reports.',
    },
    ai: {
      pt: 'IA aplicada na evolução do código: refatoração, correção de bugs e melhorias de qualidade e desempenho, sempre com revisão e testes.',
      en: 'AI applied to evolving the codebase: refactoring, bug fixing and quality and performance improvements, always with review and testing.',
    },
    highlights: {
      pt: ['Agendamentos automatizados pelo WhatsApp', 'Notificações push personalizadas', 'Busca por geolocalização', 'Controle de acesso por funcionário'],
      en: ['Automated bookings over WhatsApp', 'Personalized push notifications', 'Geolocation search', 'Per-employee access control'],
    },
    stack: ['Flutter', 'Flutter Web', 'API REST', 'JWT', 'Firebase', 'Push', 'AWS'],
    images: [
      img('petmais-web-home', 'Painel web — acesso rápido'),
      img('petmais-app-home-app', 'App — tela inicial'),
      img('petmais-web-schedule', 'Painel web — agenda'),
      img('petmais-app-supplier-app', 'App — empresa parceira'),
      img('petmais-web-reports', 'Painel web — relatórios'),
      img('petmais-app-schedules-app', 'App — agendamentos'),
      img('petmais-web-servicos', 'Painel web — serviços'),
      img('petmais-app-vaccination-app', 'App — carteira de vacinação'),
      img('petmais-web-configs', 'Painel web — configurações'),
      img('petmais-app-pet-app', 'App — perfil do pet'),
    ],
  },
  {
    id: 'eidara-fit',
    name: 'Eidara FIT',
    tagline: { pt: 'Gestão completa para academias e studios', en: 'End-to-end management for gyms and studios' },
    links: [
      { label: { pt: 'Ver na Google Play', en: 'View on Google Play' }, href: 'https://play.google.com/store/apps/details?id=br.com.eidara.eidarafit' },
    ],
    role: {
      pt: 'Arquitetura, app mobile e painel web: regras de negócio da academia, integração com catracas e publicação nas lojas.',
      en: 'Architecture, mobile app and web dashboard: gym business rules, turnstile integration and store release.',
    },
    challenge: {
      pt: 'Academias gerenciavam alunos, treinos, contratos e acesso em ferramentas separadas, e o aluno ficava distante da rotina de treinos fora da academia.',
      en: 'Gyms managed members, workouts, contracts and access control in separate tools, and members had little connection to their training outside the gym.',
    },
    solution: {
      pt: 'Um painel web que centraliza clientes, funcionários e permissões, treinos, aulas, avaliações físicas, vendas, pacotes, contratos e promoções; e um app para o aluno acompanhar treinos e evolução, agendar aulas e comprar pacotes.',
      en: 'A web dashboard that brings together members, staff and permissions, workouts, classes, fitness assessments, sales, packages, contracts and promotions; and a member app to follow workouts and progress, book classes and buy packages.',
    },
    ai: {
      pt: 'IA aplicada na evolução do código: refatoração, correção de bugs e melhorias de qualidade e desempenho, sempre com revisão e testes.',
      en: 'AI applied to evolving the codebase: refactoring, bug fixing and quality and performance improvements, always with review and testing.',
    },
    highlights: {
      pt: ['Integração com catracas', 'Avaliações físicas e evolução', 'Venda de pacotes no app', 'Logs de auditoria'],
      en: ['Turnstile integration', 'Fitness assessments and progress', 'In-app package sales', 'Audit logs'],
    },
    stack: ['Flutter', 'Angular', 'TypeScript', 'GraphQL', 'Firebase'],
    images: [
      img('eidara-fit-web-agenda', 'Painel web — agenda'),
      img('eidara-fit-app-treino', 'App — treino'),
      img('eidara-fit-web-avaliacao-fisica', 'Painel web — avaliação física'),
      img('eidara-fit-app-aulas', 'App — aulas'),
      img('eidara-fit-web-treino', 'Painel web — montagem de treino'),
      img('eidara-fit-app-contratos', 'App — contratos'),
      img('eidara-fit-web-vendas', 'Painel web — vendas'),
      img('eidara-fit-app-profile', 'App — perfil'),
      img('eidara-fit-web-relatorios', 'Painel web — relatórios'),
      img('eidara-fit-web-usuarios', 'Painel web — usuários'),
    ],
  },
  {
    id: 'comparai',
    name: 'Comparaí',
    tagline: { pt: 'Listas de compras com comparação de preços', en: 'Grocery lists with price comparison' },
    role: { pt: 'Produto próprio — design, app e backend', en: 'Own product — design, app and backend' },
    challenge: {
      pt: 'Organizar compras de supermercado e saber onde cada produto está mais barato, mesmo sem internet dentro da loja.',
      en: 'Organizing grocery shopping and knowing where each product is cheapest — even with no signal inside the store.',
    },
    solution: {
      pt: 'App offline-first para criar e compartilhar listas, com base ampla de produtos, histórico de compras e comparação de preços entre estabelecimentos.',
      en: 'An offline-first app to create and share lists, with a large product catalog, purchase history and price comparison across stores.',
    },
    ai: {
      pt: 'IA do início ao fim: da criação da ideia e prototipação ao desenvolvimento completo do app e do backend.',
      en: 'AI from start to finish: from shaping the idea and prototyping to building the whole app and backend.',
    },
    highlights: {
      pt: ['Funciona offline e sincroniza depois', 'Listas compartilhadas', 'Relatórios de gastos'],
      en: ['Works offline, syncs later', 'Shared lists', 'Spending reports'],
    },
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL'],
    images: [
      img('comparai-image-1', 'Comparaí — tela inicial'),
      img('comparai-image-2', 'Comparaí — listas'),
      img('comparai-image-3', 'Comparaí — comparação de preços'),
      img('comparai-image-4', 'Comparaí — relatórios'),
    ],
  },
  {
    id: 'desconecte',
    name: 'Desconecte',
    tagline: { pt: 'Minijogos offline para aproximar pessoas', en: 'Offline mini-games that bring people together' },
    links: [
      { label: { pt: 'Ver na Google Play', en: 'View on Google Play' }, href: 'https://play.google.com/store/apps/details?id=br.com.rodrigomagalskidev.desconecte' },
    ],
    role: {
      pt: 'Produto próprio — conceito, design de interface, app em Flutter, monetização e publicação na loja.',
      en: 'Own product — concept, UI design, Flutter app, monetization and store release.',
    },
    challenge: {
      pt: 'Encontros, viagens e reuniões acabam com todo mundo no celular. A ideia era usar o próprio celular para tirar as pessoas da tela: jogos rápidos, fáceis de começar e que funcionem em qualquer lugar, sem internet.',
      en: 'Dates, trips and get-togethers often end with everyone on their phones. The idea was to use the phone itself to get people off the screen: quick games that are easy to start and work anywhere, with no internet.',
    },
    solution: {
      pt: 'App de minijogos e desafios em três categorias — casal, dupla e grupo — com sessões de 10 a 30 minutos guiadas por prompts na tela. Um gerador de desafios por IA, interno ao app, monta jogos sob medida a partir da vibe do encontro, tempo disponível, nível de energia, local e faixa etária. O plano PRO, por assinatura no app, libera conteúdo premium sincronizado com a conta.',
      en: 'A mini-game and challenge app in three categories — couples, pairs and groups — with 10–30 minute sessions guided by on-screen prompts. An in-app AI challenge generator builds custom games from the mood, available time, energy level, place and age range. The PRO plan, an in-app subscription, unlocks premium content synced to the user’s account.',
    },
    ai: {
      pt: 'Dentro do produto: gerador de desafios que monta jogos sob medida a partir da vibe do encontro, tempo, energia, local e faixa etária — funcionando dentro do app, sem depender de serviços externos.',
      en: 'Inside the product: a challenge generator that builds custom games from the mood, time, energy, place and age range — running inside the app, with no external services.',
    },
    highlights: {
      pt: [
        '100% offline, sem cadastro obrigatório para jogar',
        'Gerador de desafios por IA sem serviços externos',
        'Assinatura PRO no app, sincronizada com a conta',
        'Interface escura com animações leves',
      ],
      en: [
        '100% offline, no sign-up required to play',
        'AI challenge generator with no external services',
        'In-app PRO subscription synced to the account',
        'Dark UI with lightweight animations',
      ],
    },
    stack: ['Flutter', 'Dart', 'Firebase', 'IA generativa', 'Assinaturas in-app'],
    images: [
      img('desconecte-play-1', 'Desconecte — categorias'),
      img('desconecte-play-2', 'Desconecte — jogos'),
      img('desconecte-play-3', 'Desconecte — jogo'),
      img('desconecte-play-4', 'Desconecte — desafio'),
      img('desconecte-play-5', 'Desconecte — desafio'),
      img('desconecte-play-6', 'Desconecte — desafio'),
      img('desconecte-play-7', 'Desconecte — desafio'),
    ],
  },
];

export const otherProjects = [
  {
    name: 'Digi Ponto',
    text: {
      pt: 'Ponto eletrônico para servidores públicos (Digifred): registro online e offline, ajustes de marcação, justificativa de faltas, jornada em tempo real e espelho de ponto mensal.',
      en: 'Time clock app for public servants (Digifred): online and offline punches, adjustment requests, absence justifications, real-time work hours and monthly timesheets.',
    },
    stack: ['Flutter', 'Offline-first', 'APIs REST'],
    id: 'digi-ponto',
    image: img('digi-ponto-2', 'Digi Ponto — tela inicial'),
    gallery: [1, 2, 3, 4].map((n) => img(`digi-ponto-${n}`, `Digi Ponto — captura ${n}`)),
    link: { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=br.net.digifred.digiponto' },
  },
  {
    name: 'Digi Servidor',
    text: {
      pt: 'App da Digifred para servidores públicos consultarem, imprimirem e compartilharem contracheques e demonstrativos — folha mensal, férias, 13º salário e rescisões.',
      en: 'Digifred app for public servants to view, print and share payslips and pay statements — monthly payroll, vacation, 13th salary and terminations.',
    },
    stack: ['Flutter', 'APIs REST', 'PDF'],
    id: 'digi-servidor',
    image: img('digi-servidor-4', 'Digi Servidor — contracheque'),
    gallery: [1, 2, 3, 4, 5].map((n) => img(`digi-servidor-${n}`, `Digi Servidor — captura ${n}`)),
    link: { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=br.net.digifred.digiservidor' },
  },
  {
    name: 'Digi Assinatura',
    text: {
      pt: 'Assinatura digital de documentos da contabilidade pública pelo celular: documentos pendentes, visualização em PDF e assinatura ou rejeição, integrada aos sistemas da Digifred.',
      en: 'Mobile digital signing for public accounting documents: pending documents, PDF preview and sign-or-reject, integrated with Digifred’s systems.',
    },
    stack: ['Flutter', 'Assinatura digital', 'PDF'],
    id: 'digi-assinatura',
    image: img('digi-assinatura-2', 'Digi Assinatura — tela inicial'),
    gallery: [1, 2, 3, 4].map((n) => img(`digi-assinatura-${n}`, `Digi Assinatura — captura ${n}`)),
    link: { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=br.net.digifred.appdigiassinatura' },
  },
  {
    name: 'Eidara Ticket',
    text: {
      pt: 'Venda e controle de ingressos: site de vendas, painel de eventos e lotes, envio automático do ingresso pelo WhatsApp e validação por QR Code na entrada.',
      en: 'Ticketing platform: sales site, event and batch dashboard, automatic ticket delivery over WhatsApp and QR code check-in at the door.',
    },
    stack: ['React', 'Vite', 'Supabase', 'PostgreSQL'],
    image: img('eidara-ticket-dashboard', 'Eidara Ticket — painel'),
  },
  {
    name: 'Quiz Faction',
    text: {
      pt: 'App oficial de pesquisa da Expofred 2022 para a UFSM: formulários personalizados, coleta offline em SQLite e sincronização com Firebase. Meu TCC, usado em produção durante a feira.',
      en: 'Official survey app for Expofred 2022 (UFSM research group): custom forms, offline capture in SQLite and Firebase sync. My thesis project, used in production during the fair.',
    },
    stack: ['Flutter', 'SQLite', 'Firebase'],
    image: img('quiz-faction-image-1', 'Quiz Faction — formulários'),
  },
  {
    name: '2K Fest',
    text: {
      pt: 'Venda e validação de ingressos para um evento beneficente do Rotaract, entregue em menos de uma semana: ingresso com QR Code pelo WhatsApp e checagem contra reutilização.',
      en: 'Ticket sales and validation for a Rotaract charity event, delivered in under a week: QR code tickets over WhatsApp and reuse prevention at the door.',
    },
    stack: ['Flutter Web', 'Firebase', 'QR Code'],
    image: img('2kfest-validacao', '2K Fest — validação'),
  },
];

export const stack = [
  { title: { pt: 'IA e produtividade', en: 'AI & productivity' }, items: ['Claude Code', 'Codex', 'ChatGPT', 'Rovo', 'Jira', 'IA generativa', 'Engenharia de prompt'] },
  { title: { pt: 'Linguagens', en: 'Languages' }, items: ['Delphi (Object Pascal)', 'Java', 'Go', 'Dart', 'TypeScript', 'Kotlin', 'SQL'] },
  { title: { pt: 'Backend e integrações', en: 'Backend & integrations' }, items: ['APIs REST', 'GraphQL', 'JSON', 'JWT', 'Firebase Auth', 'FCM', 'PNCP', 'eSocial', 'LicitaCon'] },
  { title: { pt: 'Front-end', en: 'Front-end' }, items: ['React', 'Angular', 'Flutter Web', 'Vite'] },
  { title: { pt: 'Mobile', en: 'Mobile' }, items: ['Flutter', 'Android nativo', 'MVVM', 'SQLite', 'Hive', 'Push notifications'] },
  { title: { pt: 'Bancos de dados', en: 'Databases' }, items: ['Firebird', 'PostgreSQL', 'MySQL', 'SQLite', 'Supabase', 'Firestore'] },
  { title: { pt: 'Delphi e ERP', en: 'Delphi & ERP' }, items: ['FireDAC', 'FIBPlus', 'IBO', 'ACBr', 'FastReport', 'ReportBuilder', 'DevExpress'] },
  { title: { pt: 'Infra e práticas', en: 'Infra & practices' }, items: ['AWS', 'Docker', 'CI/CD', 'GitHub Actions', 'Git', 'Clean Architecture', 'SOLID', 'Design Patterns', 'Agile'] },
];

export const education = [
  {
    degree: { pt: 'Pós-graduação em Engenharia de Software', en: 'Graduate certificate in Software Engineering' },
    school: 'PUC Minas',
    period: { pt: '2026 – em andamento', en: '2026 – in progress' },
  },
  {
    degree: { pt: 'Bacharelado em Sistemas de Informação', en: 'B.Sc. in Information Systems' },
    school: 'Universidade Federal de Santa Maria (UFSM)',
    period: { pt: 'Concluído em 2022', en: 'Graduated 2022' },
  },
];

export const certifications = [
  'AWS Cloud Technical Essentials — AWS',
  'Claude Code em ação — Anthropic',
  'Generative AI — IBM',
  'AI Fundamentals — Google',
  'Generative AI: Turbocharge Mobile App Development — SkillUp Online',
  'IA generativa: engenharia de prompt — IBM',
  'Academia do Flutter',
  'Flutter: Android, iOS e Web — Udemy',
  'Android completo com Kotlin e Java — Udemy',
  'React Native do zero ao avançado — Udemy',
];

export const languages = [
  { name: { pt: 'Português', en: 'Portuguese' }, level: { pt: 'Nativo', en: 'Native' } },
  { name: { pt: 'Inglês', en: 'English' }, level: { pt: 'Intermediário — boa leitura', en: 'Intermediate — strong reading' } },
];
