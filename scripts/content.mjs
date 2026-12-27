// Every fact on the site and in the CVs, in English and French side by side.
// Edit here, then run the build. See README.md.
const t = (en, fr) => ({ en, fr });
const same = text => t(text, text);

export const site = {
  url: 'https://www.ikopest.me/',
  created: '2026-05-12',
  updated: '2026-12-27',
};

export const person = {
  name: 'Igor Kopestenski',
  email: 'i.kopest@gmail.com',
  town: 'Braine-l’Alleud',
  place: t('Braine-l’Alleud, Belgium', 'Braine-l’Alleud, Belgique'),
  linkedin: 'https://linkedin.com/in/ikopest',
  github: 'https://github.com/Laymer',
};

const languages = t(
  'French, English and Serbo-Croatian (native), Dutch (basic)',
  'Français, anglais et serbo-croate (langues maternelles), néerlandais (notions de base)',
);

const vulnerability = t(
  'Identified and reported a security vulnerability affecting more than 14,000 people.',
  'Identification et signalement d’une faille de sécurité touchant plus de 14 000 personnes.',
);

const aiNote = t(
  'I build my projects with AI coding agents, mainly Claude Code and Codex. I set the requirements, review the changes and check them with tests.',
  'Je développe mes projets avec des agents de programmation IA, surtout Claude Code et Codex. Je définis les besoins, je relis les modifications et je les vérifie par des tests.',
);

// Months are counted inclusively for the career timeline.
export const career = [
  { key: 'ucl', months: 25, name: same('UCLouvain'), dates: t('2018 to 2020', '2018 à 2020') },
  { key: 'nokia', months: 58, name: same('Nokia'), dates: t('2020 to 2025', '2020 à 2025') },
  { key: 'gap', months: 1 },
  { key: 'centran', months: 14, name: same('Centran'), dates: t('2025 to 2026', '2025 à 2026') },
  { key: 'own', months: 2, name: t('Own projects', 'Projets personnels'), dates: t('since October 2026', 'depuis octobre 2026') },
];

export const jobs = [
  {
    id: 'centran',
    title: t('Java Full-Stack Developer / IT Consultant', 'Développeur Java full stack / Consultant IT'),
    employer: same('Centran'),
    place: t('Belgium', 'Belgique'),
    dates: t('September 2025 – October 2026', 'Septembre 2025 – octobre 2026'),
    points: {
      features: t(
        'Developed application features in Java and Spring Boot, connecting backend services, APIs and databases.',
        'Développement de fonctionnalités en Java et Spring Boot, reliant services backend, API et bases de données.',
      ),
      frontend: t(
        'Worked on Angular and TypeScript interfaces and connected them to the backend.',
        'Travail sur des interfaces Angular et TypeScript et leur intégration avec le backend.',
      ),
      platform: t(
        'Worked with Keycloak and OAuth2 for access control, and Liquibase for database changes.',
        'Utilisation de Keycloak et OAuth2 pour le contrôle d’accès, et de Liquibase pour les évolutions de la base de données.',
      ),
      delivery: t(
        'Used GitLab CI/CD, Kubernetes and Helm to build and deploy services.',
        'Utilisation de GitLab CI/CD, Kubernetes et Helm pour construire et déployer les services.',
      ),
      testing: t(
        'Automated application tests with Playwright and Cucumber.',
        'Automatisation des tests applicatifs avec Playwright et Cucumber.',
      ),
      defects: t(
        'Investigated defects across the interface, services and database.',
        'Analyse de défauts dans l’interface, les services et la base de données.',
      ),
    },
    site: ['features', 'frontend', 'platform', 'delivery', 'testing'],
  },
  {
    id: 'nokia',
    title: t('Software QA Engineer', 'Ingénieur qualité logicielle'),
    employer: same('Nokia (Nokia Bell NV)'),
    place: t('Antwerp, Belgium', 'Anvers, Belgique'),
    dates: t('October 2020 – July 2025', 'Octobre 2020 – juillet 2025'),
    points: {
      domain: t(
        'Tested carrier-grade networking software, including network address translation (NAT), high availability and failure behaviour.',
        'Tests de logiciels réseau de classe opérateur : traduction d’adresses (NAT), haute disponibilité et comportement en cas de panne.',
      ),
      automation: t(
        'Developed and maintained automated tests with Nokia’s in-house Tcl and Python tools.',
        'Développement et maintenance de tests automatisés avec les outils internes de Nokia en Tcl et Python.',
      ),
      defects: t(
        'Reproduced complex defects, investigated system behaviour and verified fixes with the developers.',
        'Reproduction de défauts complexes, analyse du comportement du système et vérification des corrections avec les développeurs.',
      ),
      release: t(
        'Contributed to regression testing and release validation.',
        'Participation aux tests de régression et à la validation des versions.',
      ),
    },
    site: ['domain', 'automation', 'defects', 'release'],
  },
  {
    id: 'ucl-engineer',
    title: t('Research Engineer and Project Co-Supervisor', 'Ingénieur de recherche et co-encadrant de projet'),
    employer: same('UCLouvain'),
    place: t('Louvain-la-Neuve, Belgium', 'Louvain-la-Neuve, Belgique'),
    dates: t('January 2020 – October 2020', 'Janvier 2020 – octobre 2020'),
    points: {
      achlys: t(
        'Co-led work on Achlys, an Erlang/OTP framework for running distributed applications on small IoT devices.',
        'Codirection des travaux sur Achlys, un framework Erlang/OTP pour exécuter des applications distribuées sur de petits appareils IoT.',
      ),
      supervision: t(
        'Supervised graduate work and added debugging support to Erlang on the RTEMS real-time operating system.',
        'Encadrement de travaux de master et ajout d’outils de débogage à Erlang sur le système temps réel RTEMS.',
      ),
    },
    site: ['achlys', 'supervision'],
  },
  {
    id: 'ucl-assistant',
    title: t('Research Assistant and Developer', 'Assistant de recherche et développeur'),
    employer: t('UCLouvain, LightKone project (EU Horizon 2020)', 'UCLouvain, projet LightKone (Horizon 2020)'),
    place: t('Louvain-la-Neuve, Belgium', 'Louvain-la-Neuve, Belgique'),
    dates: t('September 2018 – January 2020', 'Septembre 2018 – janvier 2020'),
    points: {
      storage: t(
        'Developed Achlys components for reliable storage and computation across devices with a 400 MHz processor and 64 MB of memory.',
        'Développement de composants d’Achlys pour un stockage et un calcul fiables sur des appareils dotés d’un processeur à 400 MHz et de 64 Mo de mémoire.',
      ),
      wireless: t(
        'Implemented ad hoc wireless networking and sensor integration, and contributed to project deliverables and publications.',
        'Mise en œuvre de réseaux sans fil ad hoc et de l’intégration de capteurs ; contribution aux livrables et aux publications du projet.',
      ),
    },
    site: ['storage', 'wireless'],
  },
];

export const projects = {
  purpuragenda: {
    name: 'purpuragenda',
    kind: t('Online booking application, in development', 'Application de réservation en ligne, en développement'),
    summary: t(
      'Customers book consultations without needing an account. The practitioner approves requests, records payments and manages the schedule.',
      'Les clients réservent une consultation sans devoir créer de compte. Le praticien valide les demandes, enregistre les paiements et gère son agenda.',
    ),
    points: {
      architecture: t(
        'Java 25, Spring Boot 4.1, PostgreSQL and Angular 22. The business rules are kept separate from the web and database code (hexagonal architecture).',
        'Java 25, Spring Boot 4.1, PostgreSQL et Angular 22. Les règles métier sont séparées du code web et de la base de données (architecture hexagonale).',
      ),
      privacy: t(
        'Administrators sign in with multi-factor authentication. Customer data can be exported, corrected and erased.',
        'Les administrateurs se connectent avec une authentification multifacteur. Les données des clients peuvent être exportées, corrigées et effacées.',
      ),
      pipeline: t(
        'An OpenAPI contract defines the API. Each change is tested with JUnit and Testcontainers and scanned with CodeQL.',
        'Un contrat OpenAPI définit l’API. Chaque modification est testée avec JUnit et Testcontainers, puis analysée avec CodeQL.',
      ),
      endToEnd: t(
        'Playwright for Java tests the booking journey in a real browser, against the full application, database and mail server.',
        'Playwright pour Java teste le parcours de réservation dans un vrai navigateur, avec l’application complète, la base de données et le serveur de messagerie.',
      ),
    },
    site: ['architecture', 'privacy', 'pipeline'],
    links: [[t('purpuragenda source code', 'Code source de purpuragenda'), 'https://github.com/Laymer/purpuragenda']],
  },
  koowayy: {
    name: 'Koowayy',
    kind: t('3D power-grid simulation, in development', 'Simulation 3D d’un réseau électrique, en développement'),
    summary: t(
      'Follow electricity from a fictional nuclear power station to the city it supplies, then zoom in on a single bolt. In the video, a simulated heatwave tests whether the station can meet demand.',
      'Suivez l’électricité d’une centrale nucléaire fictive jusqu’à la ville qu’elle alimente, puis zoomez sur un simple boulon. Dans la vidéo, une canicule simulée vérifie si la centrale peut répondre à la demande.',
    ),
    points: {
      streaming: t(
        'A Java 27 and Spring Boot 4.2 API streams the scene from PostgreSQL 19 to an Angular 22 and Three.js viewer that shows 258,906 parts.',
        'Une API Java 27 et Spring Boot 4.2 transmet la scène depuis PostgreSQL 19 à une interface Angular 22 et Three.js qui affiche 258 906 pièces.',
      ),
      platform: t(
        'It uses Spring Security, Flyway and OpenAPI, and runs with Docker Compose or on a local Kubernetes cluster.',
        'Le projet utilise Spring Security, Flyway et OpenAPI, et fonctionne avec Docker Compose ou sur un cluster Kubernetes local.',
      ),
      checks: t(
        'The release candidate passed 138 backend tests, 1,108 frontend unit tests, and Playwright checks in Chromium, Firefox and WebKit.',
        'La version candidate a réussi 138 tests backend, 1 108 tests unitaires frontend et des tests Playwright sous Chromium, Firefox et WebKit.',
      ),
      quality: t(
        'Automated checks also cover accessibility, screenshot comparisons and known vulnerabilities.',
        'Les contrôles automatisés couvrent aussi l’accessibilité, la comparaison de captures d’écran et les vulnérabilités connues.',
      ),
      recovery: t(
        'Kubernetes checks cover pod replacement, persistent data, rollback and restoring a backup.',
        'Les tests sur Kubernetes couvrent le remplacement de pods, la persistance des données, le retour à une version antérieure et la restauration d’une sauvegarde.',
      ),
    },
    site: ['streaming', 'platform', 'checks'],
    links: [
      [t('Koowayy source code', 'Code source de Koowayy'), 'https://github.com/Laymer/koowayy'],
      [t('Test results', 'Résultats des tests'), 'https://github.com/Laymer/koowayy/blob/main/docs/release.md'],
    ],
  },
  navzeroth: {
    name: 'Navzeroth',
    kind: t('Rust desktop app, prerelease', 'Application de bureau en Rust, préversion'),
    summary: t(
      'An open-source companion app for World of Warcraft players. Separate Rust packages handle the core logic, data import, storage and command line. The interface uses Tauri and React.',
      'Une application open source pour les joueurs de World of Warcraft. Des modules Rust distincts gèrent la logique métier, l’import de données, le stockage et la ligne de commande. L’interface utilise Tauri et React.',
    ),
    points: {
      short: t(
        'Open-source desktop app for World of Warcraft players, built with Rust, Tauri, React and SQLite.',
        'Application de bureau open source pour les joueurs de World of Warcraft, en Rust, Tauri, React et SQLite.',
      ),
      rust: t(
        'Separate Rust packages handle the core logic, data import, storage and command line.',
        'Des modules Rust distincts gèrent la logique métier, l’import de données, le stockage et la ligne de commande.',
      ),
      local: t(
        'SQLite stores the data, with a Tauri and React interface. Imported profiles stay on the user’s computer.',
        'SQLite stocke les données, avec une interface Tauri et React. Les profils importés restent sur l’ordinateur de l’utilisateur.',
      ),
    },
    links: [[t('Navzeroth source code', 'Code source de Navzeroth'), 'https://github.com/Mytikas-Monster/Navzeroth']],
  },
  mytikas: {
    name: 'Olympus Mytikas',
    kind: t('Community web app, in production', 'Application web communautaire, en production'),
    summary: t(
      'A gaming community uses it to handle applications and find times when members in different time zones can play together. Built with TypeScript, Express and PostgreSQL.',
      'Une communauté de joueurs l’utilise pour gérer les candidatures et trouver des créneaux communs entre fuseaux horaires. Développée avec TypeScript, Express et PostgreSQL.',
    ),
    points: {
      short: t(
        'Recruitment and scheduling app for a gaming community, built with TypeScript, Express and PostgreSQL.',
        'Application de recrutement et de planification pour une communauté de joueurs, en TypeScript, Express et PostgreSQL.',
      ),
      release: t(
        'Tested the scheduling release in three browser engines and rehearsed a database restore before launch.',
        'Tests de l’outil de planification sur trois moteurs de navigateur et essai de restauration de la base avant la mise en ligne.',
      ),
    },
    links: [
      [t('Visit the live app', 'Voir l’application en ligne'), 'https://app.mytikas.monster/'],
      [t('Mytikas source code', 'Code source de Mytikas'), 'https://github.com/Mytikas-Monster/mytikas'],
    ],
  },
};

export const education = [
  t('M.Sc. in Computer Science and Engineering, UCLouvain, 2018', 'Master en sciences et ingénierie informatiques, UCLouvain, 2018'),
  t(
    'B.Sc. in Computer Science and Management, cum laude, Institut Paul Lambin (Haute École Léonard de Vinci), 2016',
    'Bachelier en informatique de gestion, avec distinction, Institut Paul Lambin (Haute École Léonard de Vinci), 2016',
  ),
];

export const publications = [
  {
    title: 'Erlang as an Enabling Technology for Resilient General-Purpose Applications on Edge IoT Networks',
    venue: 'ACM SIGPLAN International Workshop on Erlang, 2019',
    href: 'https://doi.org/10.1145/3331542.3342567',
  },
  {
    title: 'Achlys: Towards a Framework for Distributed Storage and Generic Computing Applications for Wireless IoT Edge Networks with Lasp on GRiSP',
    venue: 'IEEE PerCom Workshops, 2019',
    href: 'https://doi.org/10.1109/PERCOMW.2019.8730773',
  },
];

export const talk = {
  title: 'IoT Edge Computing with bare-metal Erlang',
  venue: 'CodeBEAM Amsterdam, 2019',
  href: 'https://www.youtube.com/watch?v=pyVus3hGIzE',
};

const skill = {
  backend: [t('Backend', 'Backend'), t(
    'Java, Spring Boot, Spring Security, REST APIs, OpenAPI, SQL, PostgreSQL, Liquibase, Flyway',
    'Java, Spring Boot, Spring Security, API REST, OpenAPI, SQL, PostgreSQL, Liquibase, Flyway',
  )],
  frontend: [t('Frontend', 'Frontend'), same('Angular, TypeScript, React')],
  delivery: [t('Delivery', 'Déploiement'), same('Docker, Kubernetes, Helm, GitLab CI/CD, GitHub Actions, Git, Linux')],
  security: [t('Access control', 'Contrôle d’accès'), same('Keycloak, OAuth2')],
  ai: [t('AI-assisted development', 'Développement assisté par IA'), t(
    'Claude Code, Codex, prompt engineering',
    'Claude Code, Codex, conception de prompts',
  )],
};

// The three roles, in the order shown on the site. Each has its own CV.
export const roles = [
  {
    id: 'java',
    file: 'Java-Full-Stack',
    title: t('Java full-stack developer', 'Développeur Java full stack'),
    cvTitle: t('Java Full-Stack Developer', 'Développeur Java full stack'),
    fit: t(
      'At Centran I worked on Spring Boot services and Angular interfaces, along with the access control, database changes and deployment around them.',
      'Chez Centran, j’ai travaillé sur des services Spring Boot et des interfaces Angular, mais aussi sur le contrôle d’accès, les évolutions de base de données et le déploiement.',
    ),
    tools: same('Java, Spring Boot, Spring Security, Angular, TypeScript, PostgreSQL, Liquibase, Flyway, OpenAPI, Keycloak, OAuth2, Docker, Kubernetes, Helm, GitLab CI/CD'),
    proof: [t('See purpuragenda, a Java and Angular booking app', 'Voir purpuragenda, une application de réservation en Java et Angular'), '#purpuragenda'],
    profile: t(
      'Java full-stack developer with Spring Boot and Angular experience from Centran, following nearly five years of software testing and automation at Nokia. I work across the stack, from database changes and APIs to interfaces, automated tests and deployment. Master’s degree in computer science and engineering. Available immediately for a permanent, full-time role.',
      'Développeur Java full stack avec une expérience de Spring Boot et d’Angular chez Centran, après près de cinq ans de tests et d’automatisation chez Nokia. Je travaille sur toute la chaîne, de la base de données et des API aux interfaces, aux tests automatisés et au déploiement. Master en sciences et ingénierie informatiques. Disponible immédiatement pour un CDI à temps plein.',
    ),
    skills: [
      skill.backend, skill.frontend,
      [t('Testing', 'Tests'), t('Playwright, Cucumber, Testcontainers, regression testing', 'Playwright, Cucumber, Testcontainers, tests de régression')],
      skill.delivery,
      skill.security,
      skill.ai,
    ],
    jobs: {
      centran: ['features', 'frontend', 'platform', 'delivery', 'testing', 'defects'],
      nokia: ['domain', 'automation', 'defects', 'release'],
      'ucl-engineer': ['achlys', 'supervision'],
      'ucl-assistant': ['storage', 'wireless'],
    },
    projects: {
      purpuragenda: ['architecture', 'privacy', 'pipeline'],
      koowayy: ['streaming', 'platform'],
      mytikas: ['short'],
      navzeroth: ['short'],
    },
  },
  {
    id: 'testing',
    file: 'Test-Automation',
    title: t('Test automation engineer', 'Ingénieur en automatisation des tests'),
    cvTitle: t('Test Automation Engineer', 'Ingénieur en automatisation des tests'),
    fit: t(
      'I spent nearly five years at Nokia automating tests for networking software that carriers depend on. At Centran I used Playwright and Cucumber on web applications.',
      'J’ai passé près de cinq ans chez Nokia à automatiser les tests de logiciels réseau dont dépendent les opérateurs. Chez Centran, j’ai utilisé Playwright et Cucumber sur des applications web.',
    ),
    tools: t(
      'Playwright, Cucumber, Java, Python, Tcl, TypeScript, SQL, Testcontainers, GitLab CI/CD, GitHub Actions, regression testing, release validation',
      'Playwright, Cucumber, Java, Python, Tcl, TypeScript, SQL, Testcontainers, GitLab CI/CD, GitHub Actions, tests de régression, validation des versions',
    ),
    proof: [t('See how Koowayy is tested', 'Voir comment Koowayy est testé'), '#koowayy'],
    profile: t(
      'Test automation engineer with nearly five years at Nokia testing carrier-grade networking software, followed by Java development with Playwright and Cucumber at Centran. Having worked as both a tester and a developer, I can follow a defect from a failing test into the code. Master’s degree in computer science and engineering. Available immediately for a permanent, full-time role.',
      'Ingénieur en automatisation des tests, avec près de cinq ans chez Nokia sur des logiciels réseau de classe opérateur, puis du développement Java avec Playwright et Cucumber chez Centran. Ayant travaillé comme testeur et comme développeur, je peux suivre un défaut du test en échec jusqu’au code. Master en sciences et ingénierie informatiques. Disponible immédiatement pour un CDI à temps plein.',
    ),
    skills: [
      [t('Test automation', 'Automatisation des tests'), t(
        'Playwright, Cucumber, Testcontainers, regression testing, defect investigation, release validation',
        'Playwright, Cucumber, Testcontainers, tests de régression, analyse de défauts, validation des versions',
      )],
      [t('Programming', 'Programmation'), same('Java, Python, Tcl, TypeScript, SQL')],
      [t('Applications', 'Applications'), t('Spring Boot, REST APIs, Angular, PostgreSQL', 'Spring Boot, API REST, Angular, PostgreSQL')],
      [t('Networking', 'Réseaux'), t('Carrier-grade NAT, high availability, failure behaviour', 'NAT de classe opérateur, haute disponibilité, comportement en cas de panne')],
      skill.delivery,
      skill.ai,
    ],
    jobs: {
      centran: ['testing', 'defects', 'features', 'frontend', 'delivery', 'platform'],
      nokia: ['automation', 'domain', 'defects', 'release'],
      'ucl-engineer': ['achlys', 'supervision'],
      'ucl-assistant': ['storage', 'wireless'],
    },
    projects: {
      koowayy: ['checks', 'quality', 'recovery'],
      purpuragenda: ['endToEnd', 'pipeline'],
      mytikas: ['release'],
      navzeroth: ['short'],
    },
  },
  {
    id: 'backend',
    file: 'Backend',
    title: t('Backend engineer, distributed systems', 'Ingénieur backend, systèmes distribués'),
    cvTitle: t('Backend Engineer, Distributed Systems', 'Ingénieur backend, systèmes distribués'),
    fit: t(
      'My research at UCLouvain put distributed storage on small devices. At Nokia I tested how networking software copes with failure, then built Java services at Centran.',
      'À l’UCLouvain, mes recherches portaient sur le stockage distribué sur de petits appareils. Chez Nokia, j’ai testé la résistance aux pannes de logiciels réseau, avant de développer des services Java chez Centran.',
    ),
    tools: t(
      'Java, Spring Boot, Erlang/OTP, Rust (personal projects), PostgreSQL, REST APIs, OpenAPI, Docker, Kubernetes, Helm, Linux',
      'Java, Spring Boot, Erlang/OTP, Rust (projets personnels), PostgreSQL, API REST, OpenAPI, Docker, Kubernetes, Helm, Linux',
    ),
    proof: [t('Read my two peer-reviewed papers', 'Lire mes deux articles évalués par des pairs'), '#publications'],
    profile: t(
      'Backend engineer with a research background in distributed systems, nearly five years testing high-availability networking software at Nokia, and Java and Spring Boot development at Centran. Author of two peer-reviewed papers on distributed computing for IoT networks. Master’s degree in computer science and engineering. Available immediately for a permanent, full-time role.',
      'Ingénieur backend issu de la recherche en systèmes distribués, avec près de cinq ans de tests de logiciels réseau à haute disponibilité chez Nokia et du développement Java et Spring Boot chez Centran. Auteur de deux articles évalués par des pairs sur l’informatique distribuée pour les réseaux IoT. Master en sciences et ingénierie informatiques. Disponible immédiatement pour un CDI à temps plein.',
    ),
    skills: [
      skill.backend,
      [t('Distributed systems', 'Systèmes distribués'), t(
        'Erlang/OTP, high availability, failure behaviour, carrier-grade NAT, IoT edge computing',
        'Erlang/OTP, haute disponibilité, comportement en cas de panne, NAT de classe opérateur, informatique en périphérie IoT',
      )],
      [t('Other languages', 'Autres langages'), t('Rust (personal projects), Python, TypeScript, Tcl', 'Rust (projets personnels), Python, TypeScript, Tcl')],
      skill.delivery,
      skill.security,
      skill.ai,
    ],
    jobs: {
      centran: ['features', 'platform', 'delivery', 'testing', 'defects'],
      nokia: ['domain', 'defects', 'automation', 'release'],
      'ucl-engineer': ['achlys', 'supervision'],
      'ucl-assistant': ['storage', 'wireless'],
    },
    projects: {
      koowayy: ['streaming', 'recovery'],
      purpuragenda: ['architecture', 'pipeline'],
      navzeroth: ['rust', 'local'],
      mytikas: ['short'],
    },
  },
];

export const text = {
  title: t(
    'Igor Kopestenski | Java full-stack, test automation and backend engineer in Belgium',
    'Igor Kopestenski | Développeur Java full stack, automatisation des tests et backend en Belgique',
  ),
  description: t(
    'Software engineer in Belgium, available immediately. Java and Angular development at Centran, nearly five years of test automation at Nokia, and distributed-systems research at UCLouvain.',
    'Ingénieur logiciel en Belgique, disponible immédiatement. Développement Java et Angular chez Centran, près de cinq ans d’automatisation des tests chez Nokia et recherche en systèmes distribués à l’UCLouvain.',
  ),
  job: t('Software engineer', 'Ingénieur logiciel'),
  statement: t(
    'I build and test software that has to keep working.',
    'Je développe et je teste des logiciels qui n’ont pas droit à la panne.',
  ),
  lead: t(
    'I was a Java full-stack developer at Centran until October 2026. Before that, I spent nearly five years testing networking software at Nokia and two years researching distributed systems at UCLouvain.',
    'J’étais développeur Java full stack chez Centran jusqu’en octobre 2026. Avant cela, j’ai testé des logiciels réseau chez Nokia pendant près de cinq ans et mené deux ans de recherche en systèmes distribués à l’UCLouvain.',
  ),
  skip: t('Skip to content', 'Aller au contenu'),
  nav: {
    label: t('Main', 'Principale'),
    roles: t('Roles', 'Postes'),
    experience: t('Experience', 'Expérience'),
    projects: t('Projects', 'Projets'),
    contact: t('Contact', 'Contact'),
  },
  theme: t('Dark', 'Sombre'),
  themeLabel: t('Dark theme', 'Thème sombre'),
  emailMe: t('Email me', 'M’écrire'),
  portrait: t('Portrait of Igor Kopestenski', 'Portrait d’Igor Kopestenski'),
  facts: [
    [t('Available', 'Disponibilité'), t('Immediately', 'Immédiate')],
    [t('Looking for', 'Recherche'), t('A permanent, full-time role', 'Un CDI à temps plein')],
    [t('Based in', 'Lieu'), person.place],
    [t('Languages', 'Langues'), languages],
  ],
  downloads: t('Download my CV', 'Télécharger mon CV'),
  careerLabel: t('Career since September 2018, one bar per month', 'Parcours depuis septembre 2018, une barre par mois'),
  rolesTitle: t('Three roles I’m looking for', 'Trois postes que je recherche'),
  toolsLabel: t('Tools', 'Outils'),
  cvLabel: t('CV', 'CV'),
  cvLanguages: { en: t('English', 'anglais'), fr: t('French', 'français') },
  security: t(
    'Security matters to me in all three. I identified and reported a vulnerability affecting more than 14,000 people.',
    'La sécurité compte pour moi dans les trois. J’ai identifié et signalé une faille touchant plus de 14 000 personnes.',
  ),
  experienceTitle: t('Experience', 'Expérience'),
  since: t(
    'Since October 2026: independent projects while looking for a permanent role.',
    'Depuis octobre 2026 : projets personnels, en parallèle de ma recherche d’un CDI.',
  ),
  projectsTitle: t('Projects', 'Projets'),
  aiNote,
  video: {
    label: t('30-second silent walkthrough of Koowayy', 'Présentation muette de Koowayy en 30 secondes'),
    captions: t('English', 'Anglais'),
    download: t('Download the video (MP4)', 'Télécharger la vidéo (MP4)'),
  },
  researchTitle: t('Papers and talk', 'Articles et conférence'),
  educationTitle: t('Education', 'Formation'),
  contactTitle: t('Get in touch', 'Me contacter'),
  contact: t(
    'I’m available immediately for a permanent, full-time role. Send me an email or a message on LinkedIn.',
    'Je suis disponible immédiatement pour un CDI à temps plein. Écrivez-moi par e-mail ou sur LinkedIn.',
  ),
  cv: {
    profile: t('Profile', 'Profil'),
    skills: t('Skills', 'Compétences'),
    experience: t('Work experience', 'Expérience professionnelle'),
    projects: t('Projects', 'Projets'),
    security: t('Security', 'Sécurité'),
    education: t('Education', 'Formation'),
    publications: t('Publications and talk', 'Publications et conférence'),
    languages: t('Languages', 'Langues'),
    projectsNote: aiNote,
    vulnerability,
    languageList: languages,
  },
};
