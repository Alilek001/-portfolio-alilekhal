import type { Lang } from "../../i18n";
import type { CaseStudyContent } from "./types";

// Caso de estudio de ProReformasValencia, en español e inglés.
// Las capturas son de la versión estática (primera fase del proyecto).

const IMG = "/images/proreformas";
const CODE = "https://github.com/Alilek001/ProReformasVLC";

export const proreformas: Record<Lang, CaseStudyContent> = {
  es: {
    lead:
      "Web corporativa para una empresa de reformas de Valencia, hecha en equipo durante mis prácticas: web pública con servicios y proyectos, presupuestos online y un panel de administración para gestionarlo todo.",
    facts: [
      { label: "Tipo", value: "Prácticas en empresa · En equipo" },
      { label: "Mi papel", value: "Diseño, sección de Proyectos y trabajo en el panel y los presupuestos" },
      { label: "Fechas", value: "Mar. – jun. 2026" },
      { label: "Estado", value: "Presentado al cliente" },
    ],
    links: { demo: "https://proreformas-demo.onrender.com/", code: CODE, demoNote: "Demostración en Render con datos de ejemplo; no es la web oficial de la empresa. La primera carga puede tardar unos 30–50 segundos." },
    hero: { image: `${IMG}/index.webp`, alt: "Página de inicio de la web de ProReformasValencia", accent: "#6b7f5e" },
    sections: {
      problem: {
        label: "El punto de partida",
        title: "Una web antigua que no ayudaba a conseguir clientes",
        text: [
          "Antes de programar nada analicé la web que tenía la empresa, hecha con WordPress. Funcionaba, pero transmitía descuido y no ayudaba a que los clientes pidieran presupuesto.",
          "Los problemas que encontré:",
        ],
        questions: [
          "Iconos de redes sociales que llevaban a la propia web y un enlace a Google+, cerrado en 2019.",
          "Un email visible distinto al del enlace, y además de Gmail en lugar del dominio de la empresa.",
          "Títulos con mayúsculas y minúsculas sin criterio y un texto copiado en la sección equivocada.",
          "Imágenes sin texto alternativo, sin título principal (H1) y el menú repetido en el código.",
        ],
      },
      role: {
        label: "Mi parte",
        title: "Qué hice yo en el equipo",
        text: "Lo desarrollamos entre dos: Minda Huang y yo. Mi parte:",
        items: [
          "Analicé la web anterior de la empresa y detecté lo que había que mejorar.",
          "Diseñé y maqueté la primera versión de la web con HTML y Tailwind CSS, la base del diseño final.",
          "Desarrollé la sección de Proyectos: álbumes de fotos por categoría, en la web pública (Vue) y en el panel de administración (Laravel).",
          "Trabajé con Minda en el panel de administración y en el módulo de presupuestos, que presentamos al cliente y valoró muy positivamente.",
        ],
      },
      features: {
        label: "Qué hace",
        title: "Web pública, presupuestos y panel",
        items: [
          {
            title: "Web pública",
            text: "La cara de la empresa en internet.",
            points: [
              "Inicio, Empresa, Servicios, Proyectos, Presupuestos y Contacto.",
              "Doce servicios: albañilería, carpintería, fontanería, electricidad, pintura y más.",
              "Proyectos organizados en álbumes de fotos por categoría.",
            ],
            image: `${IMG}/servicios.webp`,
            alt: "Página de servicios con tarjetas de cada oficio",
          },
          {
            title: "Presupuestos online",
            text: "El cliente se prepara su propio presupuesto orientativo.",
            points: [
              "Dos pasos: primero los datos del cliente y, al confirmarlos, los conceptos de la reforma.",
              "Validaciones en el navegador y en el servidor: nombre, teléfono de 9 dígitos y email.",
              "Título, categoría, metros cuadrados y conceptos con su cantidad; el total con IVA se calcula al momento.",
              "Al enviarlo se guarda y se puede imprimir.",
            ],
            image: `${IMG}/presupuestos.webp`,
            alt: "Formulario de presupuesto con los datos del cliente y el resumen con el total",
          },
          {
            title: "Panel de administración",
            text: "La empresa gestiona su web sin depender de un programador.",
            points: [
              "Acceso solo para administradores, con límite de intentos de inicio de sesión.",
              "Gestión de servicios, álbumes y fotos, tipos de presupuesto, unidades y conceptos con su precio.",
              "Mensajes de contacto con su estado y gestión de usuarios (activar o desactivar).",
            ],
          },
          {
            title: "Albaranes",
            text: "Los presupuestos recibidos, listos para trabajar con ellos.",
            points: [
              "Lista de presupuestos con cliente, metros, fecha, tipo, total y estado: pendiente, aceptado o rechazado.",
              "Detalle completo con los conceptos, subtotal, IVA y total.",
              "Impresión en A4 con la cabecera y el logo de la empresa.",
            ],
          },
        ],
      },
      architecture: {
        label: "Cómo está hecho",
        title: "De web estática a aplicación con Laravel y Vue",
        text:
          "El proyecto tuvo dos fases. Primero una web estática en HTML y Tailwind CSS para validar el diseño con la empresa (las capturas de esta página son de esa versión). Después, la aplicación completa: Laravel sirve una aplicación Vue y una API en JSON para el formulario de presupuestos y el panel.",
        flow: [
          { name: "Navegador", detail: "Aplicación Vue 3 + Vue Router" },
          { name: "Laravel 13", detail: "API JSON y sesión de administrador" },
          { name: "Eloquent", detail: "10 modelos" },
          { name: "Base de datos", detail: "MySQL (SQLite en local)" },
        ],
        stack: [
          { group: "Frontend", items: "Vue 3, Vue Router, Tailwind CSS, Vite" },
          { group: "Backend", items: "PHP 8.4, Laravel 13, Eloquent" },
          { group: "Datos", items: "MySQL, con SQLite para desarrollo; migraciones y seeders" },
          { group: "Primera fase", items: "HTML y Tailwind CSS, preparada para publicarse en Netlify" },
        ],
      },
      decisions: {
        label: "Decisiones",
        title: "Por qué está hecho así",
        items: [
          {
            decision: "Empezar con una versión estática.",
            why: "Permitió enseñar el diseño a la empresa y ajustarlo antes de construir la lógica.",
          },
          {
            decision: "Presupuesto en dos pasos.",
            why: "El cliente no empieza a añadir conceptos hasta que sus datos son válidos, así no llegan presupuestos sin forma de contactar.",
          },
          {
            decision: "Validar también en el servidor.",
            why: "El navegador ayuda al usuario, pero es el servidor el que decide: comprueba los formatos y que todos los conceptos sean de la misma categoría.",
          },
          {
            decision: "Precios y conceptos editables desde el panel.",
            why: "La empresa cambia sus tarifas sin tocar el código.",
          },
        ],
      },
      security: {
        label: "Seguridad",
        title: "Lo básico, bien hecho",
        items: [
          "El panel solo es accesible para administradores con sesión iniciada.",
          "Límite de intentos en el inicio de sesión (10 por minuto) y en el formulario de contacto (5 por minuto).",
          "Validación de todos los datos en el servidor antes de guardarlos.",
        ],
      },
      learned: {
        label: "Qué he aprendido",
        title: "Lo que me llevo de estas prácticas",
        items: [
          "Trabajar para un cliente real: escuchar lo que necesita, enseñar avances y ajustar.",
          "Analizar una web existente antes de rehacerla.",
          "Conectar Vue con una API de Laravel y organizar un panel de administración grande.",
          "Pensar en la impresión: un presupuesto tiene que verse bien también en papel.",
        ],
      },
      cta: {
        title: "Mira el código",
        text: "El repositorio incluye la versión estática, la aplicación con Laravel y Vue y el análisis de la web anterior.",
        image: `${IMG}/presupuestos.webp`,
      },
    },
    ui: { demo: "Ver la web", code: "Ver el código" },
  },

  en: {
    lead:
      "A corporate website for a renovation company in Valencia, built as a team during my internship: a public site with services and projects, online quotes and an admin panel to manage everything.",
    facts: [
      { label: "Type", value: "Internship · Team project" },
      { label: "My role", value: "Design, Projects section and work on the panel and quotes" },
      { label: "Dates", value: "Mar – Jun 2026" },
      { label: "Status", value: "Presented to the client" },
    ],
    links: { demo: "https://proreformas-demo.onrender.com/", code: CODE, demoNote: "Demo on Render with sample data; not the company's official site. The first load can take around 30–50 seconds." },
    hero: { image: `${IMG}/index.webp`, alt: "ProReformasValencia website home page", accent: "#6b7f5e" },
    sections: {
      problem: {
        label: "Starting point",
        title: "An old website that didn't help win clients",
        text: [
          "Before writing any code, I analysed the company's existing WordPress site. It worked, but it looked neglected and didn't encourage clients to ask for a quote.",
          "The problems I found:",
        ],
        questions: [
          "Social media icons that linked back to the site itself, plus a link to Google+, closed in 2019.",
          "A visible email different from the linked one, and a Gmail address instead of the company domain.",
          "Inconsistent capitalisation in headings and text copied into the wrong section.",
          "Images without alt text, no main heading (H1) and the menu duplicated in the code.",
        ],
      },
      role: {
        label: "My part",
        title: "What I did in the team",
        text: "Two of us built it: Minda Huang and me. My part:",
        items: [
          "Analysed the company's old website and identified what needed improving.",
          "Designed and built the first version of the site in HTML and Tailwind CSS, the basis of the final design.",
          "Developed the Projects section: photo albums by category, on the public site (Vue) and in the admin panel (Laravel).",
          "Worked with Minda on the admin panel and the quotes module, which we presented to the client and they rated very positively.",
        ],
      },
      features: {
        label: "What it does",
        title: "Public site, quotes and admin panel",
        items: [
          {
            title: "Public site",
            text: "The company's face on the internet.",
            points: [
              "Home, Company, Services, Projects, Quotes and Contact.",
              "Twelve services: masonry, carpentry, plumbing, electrical work, painting and more.",
              "Projects organised in photo albums by category.",
            ],
            image: `${IMG}/servicios.webp`,
            alt: "Services page with a card for each trade",
          },
          {
            title: "Online quotes",
            text: "Clients prepare their own estimated quote.",
            points: [
              "Two steps: first the client's details and, once confirmed, the renovation items.",
              "Validation in the browser and on the server: name, 9-digit phone number and email.",
              "Title, category, square metres and items with quantities; the total with VAT updates instantly.",
              "When sent, it is saved and can be printed.",
            ],
            image: `${IMG}/presupuestos.webp`,
            alt: "Quote form with client details and the summary with the total",
          },
          {
            title: "Admin panel",
            text: "The company manages its site without depending on a developer.",
            points: [
              "Access for administrators only, with a limit on login attempts.",
              "Manage services, albums and photos, quote types, units and priced items.",
              "Contact messages with their status, and user management (enable or disable).",
            ],
          },
          {
            title: "Delivery notes",
            text: "Incoming quotes, ready to work with.",
            points: [
              "List of quotes with client, square metres, date, type, total and status: pending, accepted or rejected.",
              "Full detail with items, subtotal, VAT and total.",
              "A4 printing with the company's header and logo.",
            ],
          },
        ],
      },
      architecture: {
        label: "How it's built",
        title: "From a static site to a Laravel and Vue app",
        text:
          "The project had two phases. First a static site in HTML and Tailwind CSS to validate the design with the company (the screenshots on this page are from that version). Then the full app: Laravel serves a Vue application and a JSON API for the quote form and the panel.",
        flow: [
          { name: "Browser", detail: "Vue 3 app + Vue Router" },
          { name: "Laravel 13", detail: "JSON API and admin session" },
          { name: "Eloquent", detail: "10 models" },
          { name: "Database", detail: "MySQL (SQLite locally)" },
        ],
        stack: [
          { group: "Frontend", items: "Vue 3, Vue Router, Tailwind CSS, Vite" },
          { group: "Backend", items: "PHP 8.4, Laravel 13, Eloquent" },
          { group: "Data", items: "MySQL, with SQLite for development; migrations and seeders" },
          { group: "First phase", items: "HTML and Tailwind CSS, ready to publish on Netlify" },
        ],
      },
      decisions: {
        label: "Decisions",
        title: "Why it's built this way",
        items: [
          {
            decision: "Start with a static version.",
            why: "It let us show the design to the company and adjust it before building the logic.",
          },
          {
            decision: "A two-step quote.",
            why: "Clients can't add items until their details are valid, so no quote arrives without a way to get in touch.",
          },
          {
            decision: "Validate on the server too.",
            why: "The browser helps the user, but the server decides: it checks formats and that every item belongs to the same category.",
          },
          {
            decision: "Prices and items editable from the panel.",
            why: "The company changes its rates without touching the code.",
          },
        ],
      },
      security: {
        label: "Security",
        title: "The basics, done right",
        items: [
          "The panel is only accessible to logged-in administrators.",
          "Rate limits on login (10 per minute) and on the contact form (5 per minute).",
          "All data is validated on the server before it is saved.",
        ],
      },
      learned: {
        label: "What I learned",
        title: "What I take away from this internship",
        items: [
          "Working for a real client: listening to what they need, showing progress and adjusting.",
          "Analysing an existing website before rebuilding it.",
          "Connecting Vue to a Laravel API and organising a large admin panel.",
          "Thinking about print: a quote also has to look good on paper.",
        ],
      },
      cta: {
        title: "Read the code",
        text: "The repository includes the static version, the Laravel and Vue app and the analysis of the old website.",
        image: `${IMG}/presupuestos.webp`,
      },
    },
    ui: { demo: "Visit the site", code: "View the code" },
  },
};
