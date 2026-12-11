// Todos los textos visibles de la web, en español (por defecto) e inglés.
// Para cambiar un texto o añadir un idioma, edita solo este archivo.

export type Lang = "es" | "en";

export interface ProjectText {
  imageAlt: string;
  projectType: string;
  description: string;
  descriptionTwo?: string;
  descriptionThree?: string;
  cardType: string;
  cardDescription: string;
  moreType: string;
  moreDescription: string;
  pageTitle: string;
  pageDescription: string;
}

export interface Dict {
  htmlLang: string;
  metaTitle: string;
  metaDescription: string;
  toggleLabel: string; // texto del botón (idioma al que se cambia)
  toggleAria: string;
  nav: { projects: string; about: string; skills: string; contact: string };
  menu: { title: string; portfolio: string; surname: string };
  home: string;
  preloader: string;
  viewMore: string;
  hero: {
    available: string;
    location: string;
    tagline: string;
    role: string;
    city: string;
    scroll: string;
  };
  selected: { top: string; bottom: string; aria: string };
  more: { top: string; bottom: string; aria: string };
  about: {
    top: string;
    bottom: string;
    imageAlt: string;
    quote: [string, string, string];
    p1: string;
    p2: [string, string, string];
    p3: [string, string, string];
    downloadCv: string;
  };
  skills: {
    title: string;
    view: string;
    chaos: string;
    readable: string;
    chaosAria: string;
    readableAria: string;
    frontend: string;
    backend: string;
    tools: string;
    others: string;
    reactBasics: string;
  };
  contact: {
    title: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sent: string;
    tooMany: string;
    error: string;
    orEmail: string;
  };
  footer: { line1: string; line2: string; line3: string; by: string };
  project: { technologies: string; visit: string; demo: string };
  projects: Record<string, ProjectText>;
}

export const dictionary: Record<Lang, Dict> = {
  es: {
    htmlLang: "es",
    metaTitle: "Ali Lekhal Hanifi | Desarrollador web",
    metaDescription:
      "Portfolio de Ali Lekhal Hanifi, desarrollador full-stack en Valencia: Java, Spring Boot, Angular, TypeScript, PostgreSQL y Docker.",
    toggleLabel: "EN",
    toggleAria: "Cambiar el idioma a inglés",
    nav: {
      projects: "proyectos",
      about: "sobre mí",
      skills: "habilidades",
      contact: "contacto",
    },
    menu: { title: "Menú", portfolio: "Portfolio 2026", surname: "Lekhal Hanifi" },
    home: "Inicio",
    preloader: "¡Hola!",
    viewMore: "Ver más",
    hero: {
      available: "Disponible para incorporarme como desarrollador web",
      location: "Torrent, Valencia",
      tagline: "Full-stack · Java · Spring Boot · Angular",
      role: "Desarrollador web",
      city: "Valencia",
      scroll: "(desliza para ver más)",
    },
    selected: {
      top: "Proyectos",
      bottom: "destacados",
      aria: "Proyectos destacados (02)",
    },
    more: { top: "Otros", bottom: "proyectos", aria: "Otros proyectos (02)" },
    about: {
      top: "Un poco",
      bottom: "sobre mí",
      imageAlt: "Retrato de Ali Lekhal Hanifi",
      quote: [
        "¡Hola! Soy Ali, desarrollador web de Torrent (Valencia) y me gusta ",
        "resolver problemas",
        " reales con soluciones sencillas, útiles y bien pensadas.",
      ],
      p1: "Soy Técnico Superior en Desarrollo de Aplicaciones Web (DAW) por el IES Serra Perenxisa. He desarrollado proyectos reales en equipo, como la web corporativa, panel de administración y módulo de presupuestos para ProReformasValencia, y por mi cuenta estoy construyendo PulseFit Pro, una plataforma para entrenadores con Angular, Laravel y Docker. Mi stack principal es Java, Spring Boot y Angular, con TypeScript, PostgreSQL, Docker y JUnit.",
      p2: [
        "Me enfoco en el ",
        "desarrollo limpio y funcional,",
        " aprendiendo de forma continua y autónoma para crear aplicaciones web eficientes y bien estructuradas.",
      ],
      p3: [
        "Disponible para incorporarme a un ",
        "equipo de desarrollo",
        " donde aportar valor y seguir evolucionando profesionalmente. Hablo español, inglés y árabe.",
      ],
      downloadCv: "Descargar CV",
    },
    skills: {
      title: "Habilidades",
      view: "Ver",
      chaos: "Caos",
      readable: "Legible",
      chaosAria: "Vista caos",
      readableAria: "Vista legible",
      frontend: "Frontend:",
      backend: "Backend:",
      tools: "Herramientas:",
      reactBasics: "React y Next.js (nociones)",
      others: "Otras:",
    },
    contact: {
      title: "Contacto",
      name: "Nombre*",
      email: "Correo electrónico*",
      message: "Tu mensaje*",
      send: "Enviar",
      sent: "Mensaje enviado correctamente.",
      tooMany: "Demasiadas solicitudes. Inténtalo de nuevo más tarde.",
      error: "Ha ocurrido un error. Inténtalo de nuevo.",
      orEmail: "O escríbeme a:",
    },
    footer: {
      line1: "Disponible para incorporarme como ",
      line2: "desarrollador web",
      line3: "No dudes en escribirme",
      by: "Desarrollo y diseño:",
    },
    project: { technologies: "Tecnologías", visit: "Código:", demo: "Probar la demo:" },
    projects: {
      "pulsefit-pro": {
        imageAlt: "Panel «Hoy» de PulseFit Pro con los clientes que necesitan atención",
        projectType: "Proyecto personal (SaaS)",
        description:
          "PulseFit Pro es una plataforma para entrenadores personales: en una sola pantalla ven qué clientes necesitan atención hoy (sin entrenar, posibles lesiones, mala recuperación o cuotas pendientes), sus check-ins semanales, programas, mensajes y cobros.",
        descriptionTwo:
          "La API está hecha con Laravel 13 y PHP 8.4 sobre PostgreSQL, con autenticación por token (Sanctum), roles y datos aislados por entrenador. El frontend es una SPA en Angular con TypeScript, signals, rutas protegidas y gráficas con ECharts. Todo el proyecto tiene tests (PHPUnit y Vitest) y un pipeline de integración continua en GitHub Actions.",
        descriptionThree:
          "Tiene una demo pública que funciona en el navegador sin instalar nada, y también se puede levantar con un solo comando: Docker Compose levanta la base de datos, la API y el frontend detrás de Nginx con cabeceras de seguridad, y carga entrenadores y clientes de ejemplo.",
        cardType: "Proyecto personal",
        cardDescription:
          "Plataforma para entrenadores personales con Angular, Laravel y PostgreSQL: seguimiento de clientes, avisos, check-ins y cobros. Con tests, CI y demo en Docker.",
        moreType: "Proyecto personal",
        moreDescription: "SaaS para entrenadores con Angular y Laravel.",
        pageTitle: "PulseFit Pro - Plataforma para entrenadores | Ali Lekhal",
        pageDescription:
          "Plataforma para entrenadores personales con Angular, Laravel, PostgreSQL y Docker, desarrollada por Ali Lekhal.",
      },
      proreformas: {
        imageAlt: "Portada del proyecto ProReformasValencia",
        projectType: "Proyecto para empresa · En equipo",
        description:
          "Desarrollo en equipo de una web corporativa completa para ProReformasValencia, desde el diseño hasta el panel de administración.",
        descriptionTwo:
          "Diseñé y maqueté la primera versión con HTML y Tailwind CSS y desarrollé la sección de Proyectos (álbumes por categoría) en la web con Vue y en el panel con Laravel.",
        descriptionThree:
          "Junto a mi compañera trabajé en el panel de administración y en el módulo de presupuestos, que presentamos al cliente y valoró muy positivamente.",
        cardType: "Proyecto para empresa",
        cardDescription:
          "Web corporativa completa desarrollada en equipo, con panel de administración y un módulo de presupuestos valorado muy positivamente por el cliente.",
        moreType: "Proyecto para empresa",
        moreDescription: "Web corporativa con panel de administración.",
        pageTitle: "ProReformasValencia - Web corporativa | Ali Lekhal",
        pageDescription:
          "Web corporativa con panel de administración y módulo de presupuestos, desarrollada en equipo para una empresa de reformas de Valencia.",
      },
      "hotel-api": {
        imageAlt: "Panel de reservas de Hotel API",
        projectType: "Backend · Proyecto de clase",
        description:
          "API REST para gestionar las reservas de un hotel, escrita en PHP 8 sin framework, con PDO y MariaDB.",
        descriptionTwo:
          "Incluye login con token (Bearer), endpoints para crear, consultar, modificar y cancelar reservas, y una interfaz web para ver las reservas, buscar habitaciones libres por fechas y reservar.",
        cardType: "Backend",
        cardDescription: "API REST de reservas de hotel en PHP con PDO, MariaDB y autenticación por token.",
        moreType: "Backend",
        moreDescription: "API REST en PHP con PDO y MariaDB.",
        pageTitle: "Hotel API - API REST en PHP | Ali Lekhal",
        pageDescription:
          "API REST de reservas de hotel en PHP 8 con PDO y MariaDB, desarrollada por Ali Lekhal.",
      },
      merienda: {
        imageAlt: "Pantalla de inicio del juego Merienda Navideña 2025",
        projectType: "Frontend · En equipo",
        description:
          "Mini juego web hecho en equipo para la merienda de Navidad del instituto: los compañeros descubren el menú resolviendo adivinanzas.",
        descriptionTwo:
          "Hecho solo con HTML, CSS y JavaScript, sin librerías: varias pantallas, comprobación de respuestas y animaciones de luces y nieve.",
        cardType: "Frontend",
        cardDescription: "Juego de adivinanzas en HTML, CSS y JavaScript, hecho en equipo.",
        moreType: "Frontend",
        moreDescription: "Juego web en HTML, CSS y JavaScript.",
        pageTitle: "Merienda Navideña 2025 - Juego web | Ali Lekhal",
        pageDescription:
          "Juego de adivinanzas hecho en equipo con HTML, CSS y JavaScript.",
      },
    },
  },

  en: {
    htmlLang: "en",
    metaTitle: "Ali Lekhal Hanifi | Web Developer",
    metaDescription:
      "Portfolio of Ali Lekhal Hanifi, full-stack developer in Valencia, Spain: Java, Spring Boot, Angular, TypeScript, PostgreSQL and Docker.",
    toggleLabel: "ES",
    toggleAria: "Switch the language to Spanish",
    nav: {
      projects: "projects",
      about: "about",
      skills: "skills",
      contact: "contact",
    },
    menu: { title: "Menu", portfolio: "Portfolio 2026", surname: "Lekhal Hanifi" },
    home: "Home",
    preloader: "Hello!",
    viewMore: "View more",
    hero: {
      available: "Available to join as a web developer",
      location: "Torrent, Valencia",
      tagline: "Full-stack · Java · Spring Boot · Angular",
      role: "Web developer",
      city: "Valencia",
      scroll: "(scroll down for more)",
    },
    selected: {
      top: "Featured",
      bottom: "projects",
      aria: "Featured projects (02)",
    },
    more: { top: "More", bottom: "projects", aria: "More projects (02)" },
    about: {
      top: "A little",
      bottom: "about me",
      imageAlt: "Portrait of Ali Lekhal Hanifi",
      quote: [
        "Hi! I'm Ali, a web developer from Torrent (Valencia) and I like ",
        "solving real problems",
        " with simple, useful, and well-thought-out solutions.",
      ],
      p1: "I hold a Higher Technical Diploma in Web Application Development (DAW) from IES Serra Perenxisa. I have collaborated on real-world projects, including a full corporate platform, admin panel, and quotation module for ProReformasValencia, and on my own I am building PulseFit Pro, a platform for personal trainers with Angular, Laravel and Docker. My main stack is Java, Spring Boot and Angular, with TypeScript, PostgreSQL, Docker and JUnit.",
      p2: [
        "I focus on ",
        "clean, functional development,",
        " continuously expanding my knowledge to build efficient, well-architected web applications.",
      ],
      p3: [
        "Available to join a ",
        "development team",
        " where I can contribute and continue evolving professionally. I speak Spanish, English and Arabic.",
      ],
      downloadCv: "Download CV",
    },
    skills: {
      title: "Skills",
      view: "View",
      chaos: "Chaos",
      readable: "Readable",
      chaosAria: "Chaos view",
      readableAria: "Readable view",
      frontend: "Frontend:",
      backend: "Backend:",
      tools: "Tools:",
      reactBasics: "React & Next.js (basics)",
      others: "Other:",
    },
    contact: {
      title: "Contact",
      name: "Name*",
      email: "Email*",
      message: "Your message*",
      send: "Send",
      sent: "Message sent successfully.",
      tooMany: "Too many requests. Please try again later.",
      error: "An error occurred. Please try again.",
      orEmail: "Or email me at:",
    },
    footer: {
      line1: "Available to join as a ",
      line2: "web developer",
      line3: "Feel free to send me a message",
      by: "Developed & designed by:",
    },
    project: { technologies: "Technologies", visit: "Code:", demo: "Try the demo:" },
    projects: {
      "pulsefit-pro": {
        imageAlt: "PulseFit Pro «Today» dashboard showing the clients that need attention",
        projectType: "Personal project (SaaS)",
        description:
          "PulseFit Pro is a platform for personal trainers: on a single screen they see which clients need attention today (no recent training, possible injuries, poor recovery or unpaid fees), plus their weekly check-ins, programs, messages and payments.",
        descriptionTwo:
          "The API is built with Laravel 13 and PHP 8.4 on PostgreSQL, with token authentication (Sanctum), roles and per-trainer data isolation. The frontend is an Angular SPA in TypeScript with signals, guarded routes and ECharts charts. The whole project is tested (PHPUnit and Vitest) and runs a continuous integration pipeline on GitHub Actions.",
        descriptionThree:
          "It has a public demo that runs in the browser with nothing to install, and it can also be started with a single command: Docker Compose starts the database, the API and the frontend behind Nginx with security headers, and loads sample trainers and clients.",
        cardType: "Personal project",
        cardDescription:
          "Platform for personal trainers built with Angular, Laravel and PostgreSQL: client tracking, alerts, check-ins and payments. Tested, with CI and a Docker demo.",
        moreType: "Personal project",
        moreDescription: "SaaS for trainers with Angular and Laravel.",
        pageTitle: "PulseFit Pro - Platform for trainers | Ali Lekhal",
        pageDescription:
          "Platform for personal trainers built with Angular, Laravel, PostgreSQL and Docker by Ali Lekhal.",
      },
      proreformas: {
        imageAlt: "Cover of the ProReformasValencia project",
        projectType: "Company project · Team",
        description:
          "Team development of a complete corporate website for ProReformasValencia, from the design to the admin panel.",
        descriptionTwo:
          "I designed and built the first version in HTML and Tailwind CSS and developed the Projects section (albums by category) on the Vue site and in the Laravel panel.",
        descriptionThree:
          "Together with my teammate I worked on the admin panel and the quotes module, which we presented to the client and they rated very positively.",
        cardType: "Company project",
        cardDescription:
          "Complete corporate website built as a team, with an admin panel and a quotation module the client rated very highly.",
        moreType: "Company project",
        moreDescription: "Corporate website with an admin panel.",
        pageTitle: "ProReformasValencia - Corporate website | Ali Lekhal",
        pageDescription:
          "Corporate website with an admin panel and quotation module, built as a team for a renovation company in Valencia.",
      },
      "hotel-api": {
        imageAlt: "Hotel API bookings dashboard",
        projectType: "Backend · Coursework",
        description:
          "REST API to manage hotel bookings, written in plain PHP 8 with PDO and MariaDB.",
        descriptionTwo:
          "It includes token (Bearer) login, endpoints to create, read, update and cancel bookings, and a web interface to list bookings, search free rooms by date and book.",
        cardType: "Backend",
        cardDescription: "Hotel booking REST API in PHP with PDO, MariaDB and token authentication.",
        moreType: "Backend",
        moreDescription: "REST API in PHP with PDO and MariaDB.",
        pageTitle: "Hotel API - REST API in PHP | Ali Lekhal",
        pageDescription: "Hotel booking REST API in PHP 8 with PDO and MariaDB, built by Ali Lekhal.",
      },
      merienda: {
        imageAlt: "Start screen of the Merienda Navideña 2025 game",
        projectType: "Frontend · Team project",
        description:
          "Small web game built as a team for our school's Christmas snack: classmates discover the menu by solving riddles.",
        descriptionTwo:
          "Built with plain HTML, CSS and JavaScript, no libraries: several screens, answer checking and animated lights and snow.",
        cardType: "Frontend",
        cardDescription: "Riddle game in HTML, CSS and JavaScript, built as a team.",
        moreType: "Frontend",
        moreDescription: "Web game in HTML, CSS and JavaScript.",
        pageTitle: "Merienda Navideña 2025 - Web game | Ali Lekhal",
        pageDescription: "Riddle game built as a team with HTML, CSS and JavaScript.",
      },
    },
  },
};
