'use strict';
/* =====================================================================
   Site content. Every user-facing string exists in English (en) and
   French (fr). Edit this file to update the résumé.
   ===================================================================== */

const SITE = {
  name: 'Bryan Emond Blais',
  user: 'guest',
  host: 'bryan',
  github: 'https://github.com/tenuckii',
  linkedin: 'https://www.linkedin.com/in/bryan-emond',
  email: 'emond.bryan22@outlook.com',
};

const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
};

const CV = {
  title: {
    en: 'Junior Cybersecurity Analyst · Network & Infrastructure',
    fr: 'Analyste en cybersécurité junior · Réseaux et infrastructure',
  },
  location: {
    en: 'Mont-Tremblant, QC · Open to relocation',
    fr: 'Mont-Tremblant, QC · Prêt à déménager',
  },
  profile: {
    en: 'Developer and project manager with 5+ years building secure web applications, moving into network, infrastructure, penetration testing and SOC analyst roles, seeking new challenges and work that directly protects people and systems. Practices penetration testing on Hack The Box and earned the Google Cybersecurity Professional Certificate. Hands-on experience with authentication and access control, Docker, code review and Linux. Bilingual in French and English.',
    fr: "Développeur et chef de projets avec plus de 5 ans d'expérience en applications web sécurisées, en transition vers les réseaux, l'infrastructure, les tests d'intrusion et l'analyse SOC, à la recherche de nouveaux défis et d'un travail qui protège concrètement les gens et les systèmes. Pratique régulière des tests d'intrusion sur Hack The Box et titulaire du certificat professionnel Google en cybersécurité. Expérience pratique en authentification et contrôle d'accès, Docker, révision de code et Linux. Bilingue en français et en anglais.",
  },

  work: [
    {
      company: 'Bullseye Industry Canada',
      position: { en: 'Project Manager', fr: 'Chef de projets' },
      place: 'Mont-Tremblant, QC',
      start: [2024, 1], end: null,
      bullets: {
        en: [
          "Managed 5 software and web projects for small and medium businesses since 2024, from the client's needs to delivery",
          'Delivered 8 websites for clients, both WordPress and custom-built',
          "Lead two developers in El Salvador: set priorities, review all code for security issues and run the team's Git workflow",
          "Coordinate integrations with third-party systems, such as a client's time-tracking tool for schedules and leave requests",
          'Write the specs and change requests the development team builds from',
        ],
        fr: [
          "Géré 5 projets logiciels et web pour des PME depuis 2024, de l'analyse des besoins du client jusqu'à la livraison",
          'Livré 8 sites web pour des clients, sous WordPress et sur mesure',
          "Diriger deux développeurs au Salvador : établir les priorités, réviser tout le code sous l'angle de la sécurité et gérer le flux de travail Git de l'équipe",
          "Coordonner l'intégration de systèmes tiers, comme l'outil de gestion du temps d'un client pour les horaires et les demandes de congé",
          "Rédiger les cahiers des charges et les demandes de modification à partir desquels l'équipe de développement travaille",
        ],
      },
    },
    {
      company: 'Ménage Tremblant',
      position: { en: '.NET / Full Stack Developer', fr: 'Développeur .NET / Full Stack' },
      place: 'Mont-Tremblant, QC',
      start: [2021, 4], end: [2023, 12],
      bullets: {
        en: [
          'Built a modular web application with ASP.NET Core and Blazor, where each user only sees what their role allows',
          'Set up secure login and permissions with ASP.NET Core Identity, hierarchical roles and dynamic authorization',
          'Designed secure REST APIs protected by role-based access control',
          'Managed SQL Server databases across multiple schemas with EF Core migrations',
          'Containerized the application with Docker and Docker Compose, so every environment runs the same way and stays isolated',
          'Made the application fully bilingual (French and English)',
        ],
        fr: [
          'Développé une application web modulaire avec ASP.NET Core et Blazor, où chaque utilisateur voit seulement ce que son rôle lui permet',
          'Mis en place une authentification et des permissions sécurisées avec ASP.NET Core Identity, des rôles hiérarchiques et une autorisation dynamique',
          "Conçu des API REST sécurisées, protégées par un contrôle d'accès basé sur les rôles",
          'Géré des bases de données SQL Server à plusieurs schémas avec les migrations EF Core',
          "Conteneurisé l'application avec Docker et Docker Compose, pour que chaque environnement fonctionne de la même façon et reste isolé",
          "Rendu l'application entièrement bilingue (français et anglais)",
        ],
      },
    },
    {
      company: 'Dyze Design',
      position: { en: 'Full-Stack Developer Intern', fr: 'Stagiaire développeur full stack' },
      place: 'Montréal, QC',
      start: [2020, 11], end: [2020, 12],
      bullets: {
        en: [
          '6-week internship as part of the Collège Teccart AEC: built front-end and back-end features for a manufacturer of high-performance 3D printing hardware',
          'Worked with React on the front end, Express (Node.js) on the back end, and Nginx as the web server and reverse proxy',
        ],
        fr: [
          "Stage de 6 semaines dans le cadre de l'AEC au Collège Teccart : développé des fonctionnalités front-end et back-end pour un fabricant de composants d'impression 3D haute performance",
          'Travaillé avec React côté client, Express (Node.js) côté serveur et Nginx comme serveur web et proxy inverse',
        ],
      },
    },
  ],

  education: [
    {
      school: 'Université Laval',
      program: {
        en: 'Bachelor of Applied Science (B.Sc.A.) in Computer Science',
        fr: 'Baccalauréat en informatique (B. Sc. A.)',
      },
      start: [2023, 1], end: null,
      details: {
        en: ['In progress'],
        fr: ['En cours'],
      },
      courses: true, // the course summary below is attached to this entry
    },
    {
      school: 'Université Laval',
      program: {
        en: 'Microprogram in Practical Training in Science 1 – Computer Science',
        fr: 'Microprogramme de formation en sciences en milieu pratique 1 – informatique',
      },
      start: [2025, 1], end: [2025, 5],
      details: {
        en: ['9 credits, built around a computer science internship (IFT-2580)', 'Undergraduate attestation awarded May 2025'],
        fr: ['9 crédits, axé sur un stage en informatique (IFT-2580)', 'Attestation de premier cycle obtenue en mai 2025'],
      },
    },
    {
      school: 'Université Laval',
      program: { en: 'Certificate in Computer Science', fr: 'Certificat en informatique' },
      start: [2021, 9], end: [2023, 12],
      details: {
        en: ['30-credit undergraduate certificate', 'Awarded February 2024'],
        fr: ['Certificat de premier cycle de 30 crédits', 'Diplôme obtenu en février 2024'],
      },
    },
    {
      school: 'Collège Teccart',
      program: {
        en: 'AEC in Management Information Systems',
        fr: 'AEC en informatique de gestion',
      },
      start: [2019, 9], end: [2020, 12],
      details: {
        en: ['Attestation of College Studies in programming, databases and web development', 'Included a 6-week internship at Dyze Design (Nov – Dec 2020)'],
        fr: ["Attestation d'études collégiales en programmation, bases de données et développement web", 'Comprenait un stage de 6 semaines chez Dyze Design (nov. – déc. 2020)'],
      },
    },
  ],

  certifications: [
    {
      name: { en: 'Google Cybersecurity Professional Certificate', fr: 'Certificat professionnel Google en cybersécurité' },
      issuer: 'Google',
      date: [2023, 6],
      details: {
        en: [
          'Foundations of Cybersecurity',
          'Play It Safe: Manage Security Risks',
          'Connect and Protect: Networks and Network Security',
          'Tools of the Trade: Linux and SQL',
          'Assets, Threats, and Vulnerabilities',
          'Sound the Alarm: Detection and Response',
          'Automate Cybersecurity Tasks with Python',
          'Put It to Work: Prepare for Cybersecurity Jobs',
        ],
        fr: [
          'Fondements de la cybersécurité',
          'Gestion des risques de sécurité',
          'Réseaux et sécurité réseau',
          'Outils du métier : Linux et SQL',
          'Actifs, menaces et vulnérabilités',
          'Détection et réponse aux incidents',
          'Automatisation de tâches de cybersécurité avec Python',
          "Préparation à l'emploi en cybersécurité",
        ],
      },
    },
  ],

  training: [
    {
      name: 'Hack The Box',
      what: {
        en: 'Ongoing penetration testing and SOC analyst practice',
        fr: "Pratique continue des tests d'intrusion et de l'analyse SOC",
      },
      bullets: {
        en: [
          'Enumerate targets, find vulnerabilities and gain initial access on Linux and Windows machines',
          'Escalate privileges and document each step from recon to root',
        ],
        fr: [
          'Énumérer des cibles, trouver des vulnérabilités et obtenir un accès initial sur des machines Linux et Windows',
          "Élever les privilèges et documenter chaque étape, de la reconnaissance jusqu'à l'accès root",
        ],
      },
    },
  ],

  skills: [
    {
      name: { en: 'Offensive security', fr: 'Sécurité offensive' },
      items: {
        en: 'Recon and enumeration, web vulnerabilities, Linux and Windows privilege escalation, Nmap, Burp Suite',
        fr: 'Reconnaissance et énumération, vulnérabilités web, élévation de privilèges Linux et Windows, Nmap, Burp Suite',
      },
    },
    {
      name: { en: 'Security operations', fr: 'Opérations de sécurité' },
      items: {
        en: 'Packet and log analysis, SIEM fundamentals, Python scripting basics, Wireshark, tcpdump',
        fr: 'Analyse de paquets et de journaux, notions de SIEM, bases de scripts Python, Wireshark, tcpdump',
      },
    },
    {
      name: { en: 'Networking and systems', fr: 'Réseaux et systèmes' },
      items: {
        en: 'TCP/IP, DNS, HTTP, Linux administration, Nginx, Docker, Docker Compose',
        fr: 'TCP/IP, DNS, HTTP, administration Linux, Nginx, Docker, Docker Compose',
      },
    },
    {
      name: { en: 'Development', fr: 'Développement' },
      items: {
        en: 'ASP.NET Core, Blazor, React, Express, SQL Server, REST APIs, Git, code review',
        fr: 'ASP.NET Core, Blazor, React, Express, SQL Server, API REST, Git, révision de code',
      },
    },
  ],

  languages: {
    en: ['French (native)', 'English (fluent)', 'Spanish (beginner)'],
    fr: ['Français (langue maternelle)', 'Anglais (courant)', 'Espagnol (débutant)'],
  },
};

/* Completed (passed) university courses, grouped by area.
   Pre-university (remedial) courses and failed/dropped courses are left out. */
const COURSES = {
  groups: [
    {
      name: { en: 'Security, networks & systems', fr: 'Sécurité, réseaux et systèmes' },
      courses: [
        { code: 'IFT-3201',
          title: { en: 'Cyberattacks and Penetration Testing', fr: "Cyberattaques et tests d'intrusion dans les systèmes d'information" },
          summary: { en: 'Attack techniques and pentest methodology: recon, exploitation, privilege escalation and reporting.',
                     fr: "Techniques d'attaque et méthodologie de test d'intrusion : reconnaissance, exploitation, élévation de privilèges et rapport." } },
        { code: 'IFT-2006',
          title: { en: 'Computer Networks', fr: 'Téléinformatique' },
          summary: { en: 'Network architecture and the TCP/IP stack: addressing, routing, transport protocols and application services.',
                     fr: 'Architecture des réseaux et pile TCP/IP : adressage, routage, protocoles de transport et services applicatifs.' } },
        { code: 'IFT-2001',
          title: { en: 'Operating Systems', fr: "Systèmes d'exploitation" },
          summary: { en: 'Processes, threads, scheduling, synchronization, memory management and file systems.',
                     fr: 'Processus, fils d’exécution, ordonnancement, synchronisation, gestion de la mémoire et systèmes de fichiers.' } },
        { code: 'GIF-1001',
          title: { en: 'Computers: Structure and Applications', fr: 'Ordinateurs : structure et applications' },
          summary: { en: 'How a computer works: data representation, processor architecture, memory, I/O and assembly.',
                     fr: 'Fonctionnement d’un ordinateur : représentation des données, architecture du processeur, mémoire, E/S et assembleur.' } },
      ],
    },
    {
      name: { en: 'Software development', fr: 'Développement logiciel' },
      courses: [
        { code: 'IFT-1004',
          title: { en: 'Introduction to Programming', fr: 'Introduction à la programmation' },
          summary: { en: 'Programming fundamentals: control flow, functions, data structures and problem solving.',
                     fr: 'Bases de la programmation : structures de contrôle, fonctions, structures de données et résolution de problèmes.' } },
        { code: 'GIF-1003',
          title: { en: 'Advanced C++ Programming', fr: 'Programmation avancée en C++ pour ingénieurs' },
          summary: { en: 'Object-oriented C++: classes, inheritance, memory management, templates and the STL.',
                     fr: 'C++ orienté objet : classes, héritage, gestion de la mémoire, gabarits et STL.' } },
        { code: 'IFT-2008',
          title: { en: 'Algorithms and Data Structures', fr: 'Algorithmes et structures de données' },
          summary: { en: 'Lists, stacks, queues, trees, hash tables and graphs, with complexity analysis.',
                     fr: 'Listes, piles, files, arbres, tables de hachage et graphes, avec analyse de complexité.' } },
        { code: 'IFT-3000',
          title: { en: 'Programming Languages', fr: 'Langages de programmation' },
          summary: { en: 'Programming paradigms and language concepts, with a focus on functional programming and typing.',
                     fr: 'Paradigmes et concepts des langages, avec un accent sur la programmation fonctionnelle et le typage.' } },
        { code: 'GLO-2004',
          title: { en: 'Object-Oriented Software Engineering', fr: 'Génie logiciel orienté objet' },
          summary: { en: 'OO analysis and design with UML, design patterns and a team software project.',
                     fr: 'Analyse et conception orientées objet avec UML, patrons de conception et projet logiciel en équipe.' } },
        { code: 'IFT-1003',
          title: { en: 'Information Systems Analysis and Design', fr: "Analyse et conception de systèmes d'information" },
          summary: { en: 'Requirements gathering and modelling of information systems (use cases, UML).',
                     fr: "Analyse des besoins et modélisation de systèmes d'information (cas d'utilisation, UML)." } },
        { code: 'GLO-3102',
          title: { en: 'Web Application Development', fr: "Développement d'applications Web" },
          summary: { en: 'Full-stack web development: HTTP, REST APIs, front-end frameworks and back-end services.',
                     fr: 'Développement web complet : HTTP, API REST, cadriciels front-end et services back-end.' } },
      ],
    },
    {
      name: { en: 'Data', fr: 'Données' },
      courses: [
        { code: 'IFT-2004',
          title: { en: 'Database Models and Languages', fr: 'Modèles et langages des bases de données' },
          summary: { en: 'Relational model, SQL, entity-relationship modelling and normalization.',
                     fr: 'Modèle relationnel, SQL, modélisation entité-association et normalisation.' } },
        { code: 'GLO-4035',
          title: { en: 'Advanced Databases', fr: 'Bases de données avancées' },
          summary: { en: 'NoSQL and distributed databases, indexing, query performance and transactions.',
                     fr: 'Bases de données NoSQL et distribuées, indexation, performance des requêtes et transactions.' } },
      ],
    },
    {
      name: { en: 'Mathematics & theory', fr: 'Mathématiques et théorie' },
      courses: [
        { code: 'IFT-2002',
          title: { en: 'Theoretical Computer Science', fr: 'Informatique théorique' },
          summary: { en: 'Automata, formal languages and grammars, computability and complexity.',
                     fr: 'Automates, langages formels et grammaires, calculabilité et complexité.' } },
        { code: 'MAT-1919',
          title: { en: 'Mathematics for Computer Scientists', fr: 'Mathématiques pour informaticien' },
          summary: { en: 'Logic, sets, relations, functions, proof techniques and discrete mathematics.',
                     fr: 'Logique, ensembles, relations, fonctions, techniques de preuve et mathématiques discrètes.' } },
        { code: 'MAT-1200',
          title: { en: 'Introduction to Linear Algebra', fr: "Introduction à l'algèbre linéaire" },
          summary: { en: 'Matrices, linear systems, vector spaces, linear transformations and eigenvalues.',
                     fr: 'Matrices, systèmes linéaires, espaces vectoriels, transformations linéaires et valeurs propres.' } },
        { code: 'STT-1000',
          title: { en: 'Probability and Statistics', fr: 'Probabilités et statistique' },
          summary: { en: 'Probability, random variables, distributions, estimation and hypothesis testing.',
                     fr: "Probabilités, variables aléatoires, lois, estimation et tests d'hypothèses." } },
      ],
    },
    {
      name: { en: 'Professional practice', fr: 'Pratique professionnelle' },
      courses: [
        { code: 'IFT-2580',
          title: { en: 'Computer Science Internship I (9 cr.)', fr: 'Stage en informatique I (9 cr.)' },
          summary: { en: 'Internship applying computer science skills in a professional setting.',
                     fr: 'Stage mettant en pratique les compétences en informatique en milieu professionnel.' } },
        { code: 'IFT-1111',
          title: { en: 'Computing Practice', fr: "Pratique de l'informatique" },
          summary: { en: 'Introduction to the computing profession, its tools and professional practices.',
                     fr: "Introduction à la profession d'informaticien, à ses outils et à ses pratiques." } },
      ],
    },
    {
      name: { en: 'Languages & electives', fr: 'Langues et cours au choix' },
      courses: [
        { code: 'ANL-3010',
          title: { en: 'Advanced English I', fr: 'Advanced English I' },
          summary: { en: 'Advanced English reading, writing and oral communication.',
                     fr: "Lecture, rédaction et communication orale en anglais avancé." } },
        { code: 'ESG-1010',
          title: { en: 'Elementary Spanish I', fr: 'Español elemental I' },
          summary: { en: 'Introductory Spanish: basic grammar, vocabulary and conversation.',
                     fr: "Espagnol d'initiation : grammaire de base, vocabulaire et conversation." } },
        { code: 'MCB-1909',
          title: { en: 'Microbes and You', fr: 'Les microbes et vous' },
          summary: { en: 'Introduction to microbiology and the role of microbes in health and daily life.',
                     fr: 'Initiation à la microbiologie et au rôle des microbes dans la santé et la vie courante.' } },
        { code: 'NUT-1004',
          title: { en: "Today's Food", fr: "Aliments d'aujourd'hui" },
          summary: { en: 'Modern food production, nutrition and food choices.',
                     fr: 'Production alimentaire moderne, nutrition et choix alimentaires.' } },
      ],
    },
  ],
  inProgress: {
    term: { en: 'Fall 2026', fr: 'Automne 2026' },
    courses: [
      { code: 'GLO-3100', title: { en: 'Cryptography and Computer Security', fr: 'Cryptographie et sécurité informatique' } },
      { code: 'IFT-2003', title: { en: 'Artificial Intelligence I', fr: 'Intelligence artificielle I' } },
      { code: 'IFT-3001', title: { en: 'Algorithm Design and Analysis', fr: "Conception et analyse d'algorithmes" } },
      { code: 'FRN-1900', title: { en: 'French Grammar and Writing', fr: 'Grammaire et rédaction' } },
    ],
  },
};
