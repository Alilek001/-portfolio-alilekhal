import type { Lang } from "../../i18n";

// Contenido del caso de estudio de PulseFit Pro, en español e inglés.
// La estructura es la de CaseStudyContent (ver casestudy.tsx): para añadir
// otro caso de estudio, crea un archivo como este y regístralo en casestudy.tsx.

export interface Feature {
  title: string;
  text: string;
  points: string[];
  image: string;
  alt: string;
}

export interface CaseStudyContent {
  lead: string;
  facts: { label: string; value: string }[];
  links: { demo: string; code: string; demoNote: string };
  heroAlt: string;
  sections: {
    problem: { label: string; title: string; text: string[]; questions: string[] };
    idea: { label: string; title: string; text: string; rules: { name: string; rule: string }[]; note: string };
    features: { label: string; title: string; items: Feature[] };
    architecture: {
      label: string;
      title: string;
      text: string;
      flow: { name: string; detail: string }[];
      stack: { group: string; items: string }[];
    };
    decisions: { label: string; title: string; items: { decision: string; why: string }[] };
    security: { label: string; title: string; items: string[] };
    quality: { label: string; title: string; stats: { value: string; label: string }[]; text: string };
    learned: { label: string; title: string; items: string[] };
    next: { label: string; title: string; items: string[] };
    cta: { title: string; text: string };
  };
  ui: { demo: string; code: string; try: string };
}

const IMG = "/images/pulsefit-pro";

export const pulsefitPro: Record<Lang, CaseStudyContent> = {
  es: {
    lead:
      "Plataforma web para entrenadores personales. Reúne en un solo panel lo que hoy llevan repartido entre WhatsApp, hojas de cálculo y notas: quién entrena, cómo se sienten sus clientes, sus programas y quién ha pagado.",
    facts: [
      { label: "Tipo", value: "Proyecto personal · SaaS" },
      { label: "Mi papel", value: "Diseño, backend y frontend" },
      { label: "Fechas", value: "Nov. 2026 – actualidad" },
      { label: "Estado", value: "Panel del entrenador terminado. App del cliente en desarrollo." },
    ],
    links: {
      demo: "https://alilek001.github.io/pulsefit-pro/",
      code: "https://github.com/Alilek001/pulsefit-pro",
      demoNote: "Funciona en el navegador, sin instalar nada ni registrarse. Entra como una de las entrenadoras de ejemplo.",
    },
    heroAlt: "Pantalla «Hoy» de PulseFit Pro: resumen del día, clientes que necesitan atención y cobros del mes",
    sections: {
      problem: {
        label: "El problema",
        title: "Un entrenador lleva a cada cliente por un canal distinto",
        text: [
          "El entreno va en un PDF, el seguimiento por WhatsApp y los pagos en una libreta o en una hoja de cálculo. Con pocos clientes funciona; cuando tiene muchos, se le escapan cosas.",
          "Alguien deja de entrenar y no se entera hasta que se da de baja. Un cliente escribe que le duele la rodilla y el mensaje se pierde entre otros. Una cuota lleva semanas sin pagar y nadie la reclama.",
        ],
        questions: [
          "¿Quién no ha entrenado esta semana?",
          "¿Alguien tiene molestias o ha dormido mal?",
          "¿Qué toca hoy a cada cliente?",
          "¿Quién me debe la cuota?",
        ],
      },
      idea: {
        label: "La idea",
        title: "Cada mañana, qué cliente necesita algo de ti",
        text:
          "La pantalla principal no es un panel lleno de gráficas: es una lista corta de personas, ordenada por urgencia, con el motivo y lo que puedes hacer al respecto. Las reglas son sencillas y explicables:",
        rules: [
          { name: "Sin entrenar", rule: "Tiene programa asignado y lleva 5 días o más sin registrar un entreno." },
          { name: "Cuota vencida", rule: "Tiene una cuota sin pagar con la fecha ya pasada." },
          { name: "Posible lesión", rule: "En su último check-in de la semana marcó molestias de 7 sobre 10 o más." },
          { name: "Preparación baja", rule: "Su nota de preparación (sueño, energía y molestias) está por debajo de 50 sobre 100." },
        ],
        note: "Cada cliente aparece una sola vez, con su aviso más urgente, en ese orden. Las mismas reglas se usan en todas las pantallas, así nunca se contradicen.",
      },
      features: {
        label: "Qué hace",
        title: "Siete pantallas, un mismo flujo de trabajo",
        items: [
          {
            title: "Hoy",
            text: "Lo primero que ve el entrenador al entrar.",
            points: [
              "Clientes activos, quién entrena hoy, check-ins por revisar y sesiones cumplidas en la semana.",
              "Avisos ordenados por urgencia, cada uno con un botón que lleva a resolverlo (escribir, ver el check-in, ver el cobro).",
              "Lo cobrado este mes frente a lo previsto y la evolución de los últimos seis meses.",
            ],
            image: `${IMG}/today.webp`,
            alt: "Pantalla Hoy con avisos ordenados por urgencia y gráfica de ingresos",
          },
          {
            title: "Clientes",
            text: "Todos los clientes con su estado de un vistazo.",
            points: [
              "Búsqueda por nombre o email y filtros por estado: urgente, vigilar o al día.",
              "Último entreno, cumplimiento del plan en las últimas cuatro semanas, cambio de peso y estado de la cuota.",
              "Alta de clientes nuevos con su modalidad y cuota mensual.",
            ],
            image: `${IMG}/clients.webp`,
            alt: "Tabla de clientes con estado, último entreno, cumplimiento, peso y cuota",
          },
          {
            title: "Programas",
            text: "Plantillas de entrenamiento reutilizables.",
            points: [
              "Cada programa tiene ejercicios con series, repeticiones y notas.",
              "Se asigna a un cliente eligiendo los días de la semana; si ese día ya tenía otro programa, se sustituye.",
              "Esos días son los que usa la app para saber quién debería entrenar hoy.",
            ],
            image: `${IMG}/programs.webp`,
            alt: "Programas de entrenamiento con sus ejercicios y los clientes que los siguen",
          },
          {
            title: "Check-ins",
            text: "Cómo se encuentra cada cliente esta semana.",
            points: [
              "Sueño, energía y molestias del 0 al 10, peso y un comentario libre.",
              "Una nota de preparación de 0 a 100 calculada a partir de esos datos.",
              "Se marcan como revisados o se responden directamente desde la tarjeta.",
            ],
            image: `${IMG}/checkins.webp`,
            alt: "Tarjetas de check-in con sueño, energía, molestias, peso y nota de preparación",
          },
          {
            title: "Mensajes",
            text: "Conversación con cada cliente, separada del WhatsApp personal.",
            points: [
              "Lista de conversaciones con el último mensaje y los no leídos.",
              "Al abrir un hilo, los mensajes del cliente se marcan como leídos.",
              "En el móvil se ve una cosa cada vez: la lista o la conversación.",
            ],
            image: `${IMG}/messages.webp`,
            alt: "Pantalla de mensajes con la lista de conversaciones y un hilo abierto",
          },
          {
            title: "Cobros",
            text: "Control de las cuotas mes a mes.",
            points: [
              "Cobrado frente a previsto, lo pendiente y lo vencido.",
              "Crea en un clic los recibos del mes que falten, a partir de la cuota de cada cliente.",
              "PulseFit Pro no mueve dinero ni guarda datos bancarios: el entrenador cobra como siempre y aquí marca qué está pagado.",
            ],
            image: `${IMG}/payments.webp`,
            alt: "Cobros del mes con el resumen y la lista de cuotas",
          },
        ],
      },
      architecture: {
        label: "Cómo está hecho",
        title: "Una API y una aplicación web, separadas",
        text:
          "El backend no genera páginas: expone una API REST en JSON que hoy usa el panel del entrenador y mañana usará la app del cliente. Todo se levanta con un solo comando gracias a Docker Compose.",
        flow: [
          { name: "Navegador", detail: "Aplicación Angular" },
          { name: "Nginx", detail: "Sirve la web y reenvía /api" },
          { name: "API Laravel", detail: "PHP 8.4 · Sanctum" },
          { name: "PostgreSQL 16", detail: "Datos" },
        ],
        stack: [
          { group: "Frontend", items: "Angular 22 (componentes standalone, signals, carga diferida, formularios reactivos), TypeScript estricto, RxJS, ECharts, GSAP" },
          { group: "Backend", items: "PHP 8.4, Laravel 13, Laravel Sanctum, Eloquent" },
          { group: "Datos", items: "PostgreSQL 16 (SQLite en los tests)" },
          { group: "Infraestructura", items: "Docker Compose, Nginx, GitHub Actions, GitHub Pages" },
          { group: "Calidad", items: "PHPUnit, Vitest, integración continua en cada cambio" },
        ],
      },
      decisions: {
        label: "Decisiones",
        title: "Por qué está hecho así",
        items: [
          {
            decision: "Las reglas de los avisos viven en un único servicio del backend.",
            why: "Hoy y Clientes usan exactamente la misma lógica, así nunca se contradicen. Además, todo lo necesario se carga en cuatro consultas, sin una consulta por cliente.",
          },
          {
            decision: "El backend envía datos y el frontend escribe los textos.",
            why: "La API devuelve «inactive, 7 días» y no una frase hecha. Así la misma API sirve para la web, para la futura app móvil y para traducir la interfaz.",
          },
          {
            decision: "Angular con signals y cada pantalla cargada bajo demanda.",
            why: "El navegador solo descarga el código de la pantalla que se visita: la librería de gráficas no se descarga hasta entrar en «Hoy».",
          },
          {
            decision: "Una demo que funciona sin servidor.",
            why: "Un interceptor HTTP imita la API dentro del navegador con datos ficticios. Es la misma aplicación que la real, pero cualquiera puede probarla con un enlace.",
          },
          {
            decision: "El dinero se guarda en céntimos, como números enteros.",
            why: "Evita los errores de redondeo de los decimales al sumar cuotas.",
          },
        ],
      },
      security: {
        label: "Seguridad",
        title: "Cada entrenador solo ve a sus clientes",
        items: [
          "Autenticación con tokens (Laravel Sanctum) y control de acceso por roles: los clientes no pueden usar la API del entrenador.",
          "Todas las consultas se filtran por el entrenador que hace la petición. Si pide algo de otro, la respuesta es 404: ni siquiera se revela que existe.",
          "Todo lo que llega se valida en el servidor, y hay límites de peticiones: 120 por minuto en general, 30 mensajes por minuto y 6 intentos de cambio de contraseña.",
          "Cambiar la contraseña pide la actual y cierra el resto de sesiones abiertas.",
          "Nginx sirve la web con una política de seguridad de contenidos (CSP) estricta y cabeceras de seguridad; la API se ejecuta sin permisos de administrador dentro de Docker.",
          "No se guardan datos bancarios.",
        ],
      },
      quality: {
        label: "Calidad",
        title: "Probado en cada cambio",
        stats: [
          { value: "29", label: "tests de backend (PHPUnit)" },
          { value: "15", label: "tests de frontend (Vitest)" },
          { value: "2", label: "bases de datos en las que se prueba: SQLite y PostgreSQL" },
        ],
        text:
          "Los tests comprueban sobre todo lo que no se ve: que un entrenador no puede tocar datos de otro, que las reglas de los avisos funcionan y que las validaciones rechazan lo que deben. Cada vez que subo un cambio, GitHub Actions pasa los tests, construye las imágenes de Docker y publica la demo.",
      },
      learned: {
        label: "Qué he aprendido",
        title: "Lo que me llevo de este proyecto",
        items: [
          "Angular desde cero: componentes standalone, signals, formularios reactivos y RxJS (por ejemplo, búsquedas con debounceTime y switchMap para no hacer peticiones de más).",
          "Diseñar una API pensando en varios clientes a la vez (web y móvil) y en los permisos desde el principio, no al final.",
          "Escribir tests que protejan la seguridad, no solo que el código «funcione».",
          "Empaquetar un proyecto completo con Docker y automatizarlo con integración continua.",
        ],
      },
      next: {
        label: "Siguientes pasos",
        title: "Lo que viene",
        items: [
          "Ficha de cada cliente con su historial completo.",
          "Invitación por email para que el cliente active su cuenta.",
          "App del cliente para el móvil: el entreno del día, el registro de sesiones y el check-in semanal.",
          "Pagos online con Stripe y despliegue en producción.",
        ],
      },
      cta: {
        title: "Pruébalo tú mismo",
        text: "La demo tiene tres entrenadoras de ejemplo con clientes, programas, mensajes y cobros. Puedes revisar check-ins, crear programas o marcar cuotas como pagadas.",
      },
    },
    ui: { demo: "Probar la demo", code: "Ver el código", try: "Probar la demo" },
  },

  en: {
    lead:
      "A web platform for personal trainers. It brings together in one dashboard what they usually spread across WhatsApp, spreadsheets and notes: who is training, how their clients feel, their programs and who has paid.",
    facts: [
      { label: "Type", value: "Personal project · SaaS" },
      { label: "My role", value: "Design, backend and frontend" },
      { label: "Dates", value: "Nov 2026 – present" },
      { label: "Status", value: "Trainer dashboard complete. Client app in progress." },
    ],
    links: {
      demo: "https://alilek001.github.io/pulsefit-pro/",
      code: "https://github.com/Alilek001/pulsefit-pro",
      demoNote: "Runs in the browser, with nothing to install and no sign-up. Log in as one of the sample trainers.",
    },
    heroAlt: "PulseFit Pro «Today» screen: daily summary, clients who need attention and this month's payments",
    sections: {
      problem: {
        label: "The problem",
        title: "A trainer manages each client through a different channel",
        text: [
          "The workout goes in a PDF, follow-up happens on WhatsApp and payments live in a notebook or a spreadsheet. With a few clients it works; with many, things slip through.",
          "Someone stops training and the trainer only finds out when they cancel. A client writes that their knee hurts and the message gets lost. A fee goes unpaid for weeks and nobody chases it.",
        ],
        questions: [
          "Who hasn't trained this week?",
          "Is anyone in pain or sleeping badly?",
          "What is each client doing today?",
          "Who owes me this month's fee?",
        ],
      },
      idea: {
        label: "The idea",
        title: "Every morning, which client needs something from you",
        text:
          "The main screen is not a dashboard full of charts: it is a short list of people, sorted by urgency, with the reason and what you can do about it. The rules are simple and easy to explain:",
        rules: [
          { name: "Not training", rule: "Has a program assigned and hasn't logged a workout for 5 days or more." },
          { name: "Overdue fee", rule: "Has an unpaid fee past its due date." },
          { name: "Possible injury", rule: "Rated soreness 7 out of 10 or higher in this week's check-in." },
          { name: "Low readiness", rule: "Their readiness score (sleep, energy and soreness) is below 50 out of 100." },
        ],
        note: "Each client appears only once, with their most urgent alert, in that order. Every screen uses the same rules, so they never contradict each other.",
      },
      features: {
        label: "What it does",
        title: "Seven screens, one workflow",
        items: [
          {
            title: "Today",
            text: "The first thing the trainer sees after logging in.",
            points: [
              "Active clients, who trains today, check-ins to review and sessions completed this week.",
              "Alerts sorted by urgency, each with a button that takes you to fix it (message, see the check-in, see the payment).",
              "Money collected this month against what's expected, and the last six months.",
            ],
            image: `${IMG}/today.webp`,
            alt: "Today screen with alerts sorted by urgency and an income chart",
          },
          {
            title: "Clients",
            text: "Every client and their status at a glance.",
            points: [
              "Search by name or email and filter by status: urgent, watch or on track.",
              "Last workout, plan completion over the last four weeks, weight change and fee status.",
              "Add new clients with their training mode and monthly fee.",
            ],
            image: `${IMG}/clients.webp`,
            alt: "Client table with status, last workout, completion, weight and fee",
          },
          {
            title: "Programs",
            text: "Reusable workout templates.",
            points: [
              "Each program has exercises with sets, reps and notes.",
              "Assign it to a client by picking weekdays; if that day already had another program, it is replaced.",
              "Those days are what the app uses to know who should train today.",
            ],
            image: `${IMG}/programs.webp`,
            alt: "Training programs with their exercises and the clients following them",
          },
          {
            title: "Check-ins",
            text: "How each client is doing this week.",
            points: [
              "Sleep, energy and soreness from 0 to 10, weight and a free comment.",
              "A readiness score from 0 to 100 calculated from that data.",
              "Mark them as reviewed or reply straight from the card.",
            ],
            image: `${IMG}/checkins.webp`,
            alt: "Check-in cards with sleep, energy, soreness, weight and readiness",
          },
          {
            title: "Messages",
            text: "A conversation with each client, kept apart from personal WhatsApp.",
            points: [
              "Conversation list with the last message and unread count.",
              "Opening a thread marks the client's messages as read.",
              "On mobile it shows one thing at a time: the list or the conversation.",
            ],
            image: `${IMG}/messages.webp`,
            alt: "Messages screen with the conversation list and an open thread",
          },
          {
            title: "Payments",
            text: "Month-by-month fee tracking.",
            points: [
              "Collected against expected, pending and overdue.",
              "Create the month's missing invoices in one click, from each client's fee.",
              "PulseFit Pro doesn't move money or store bank details: the trainer gets paid as usual and marks what's paid here.",
            ],
            image: `${IMG}/payments.webp`,
            alt: "Monthly payments with the summary and the list of fees",
          },
        ],
      },
      architecture: {
        label: "How it's built",
        title: "An API and a web app, kept separate",
        text:
          "The backend doesn't render pages: it exposes a JSON REST API used today by the trainer dashboard and tomorrow by the client app. Everything starts with a single command thanks to Docker Compose.",
        flow: [
          { name: "Browser", detail: "Angular app" },
          { name: "Nginx", detail: "Serves the app, proxies /api" },
          { name: "Laravel API", detail: "PHP 8.4 · Sanctum" },
          { name: "PostgreSQL 16", detail: "Data" },
        ],
        stack: [
          { group: "Frontend", items: "Angular 22 (standalone components, signals, lazy loading, reactive forms), strict TypeScript, RxJS, ECharts, GSAP" },
          { group: "Backend", items: "PHP 8.4, Laravel 13, Laravel Sanctum, Eloquent" },
          { group: "Data", items: "PostgreSQL 16 (SQLite in tests)" },
          { group: "Infrastructure", items: "Docker Compose, Nginx, GitHub Actions, GitHub Pages" },
          { group: "Quality", items: "PHPUnit, Vitest, continuous integration on every change" },
        ],
      },
      decisions: {
        label: "Decisions",
        title: "Why it's built this way",
        items: [
          {
            decision: "Alert rules live in a single backend service.",
            why: "Today and Clients use exactly the same logic, so they never disagree. Everything needed is loaded in four queries, without one query per client.",
          },
          {
            decision: "The backend sends data and the frontend writes the text.",
            why: "The API returns «inactive, 7 days», not a ready-made sentence. The same API serves the web, the future mobile app and translations.",
          },
          {
            decision: "Angular with signals and every screen loaded on demand.",
            why: "The browser only downloads the code for the screen being visited: the chart library isn't downloaded until you open «Today».",
          },
          {
            decision: "A demo that works without a server.",
            why: "An HTTP interceptor mimics the API inside the browser with fake data. It's the same app as the real one, but anyone can try it from a link.",
          },
          {
            decision: "Money is stored in cents, as whole numbers.",
            why: "It avoids decimal rounding errors when adding up fees.",
          },
        ],
      },
      security: {
        label: "Security",
        title: "Each trainer only sees their own clients",
        items: [
          "Token authentication (Laravel Sanctum) and role-based access: clients cannot use the trainer API.",
          "Every query is filtered by the trainer making the request. Asking for another trainer's data returns 404, so it doesn't even reveal that it exists.",
          "All input is validated on the server, with rate limits: 120 requests per minute overall, 30 messages per minute and 6 password-change attempts.",
          "Changing the password requires the current one and signs out every other session.",
          "Nginx serves the app with a strict Content Security Policy and security headers; the API runs without root privileges inside Docker.",
          "No bank details are stored.",
        ],
      },
      quality: {
        label: "Quality",
        title: "Tested on every change",
        stats: [
          { value: "29", label: "backend tests (PHPUnit)" },
          { value: "15", label: "frontend tests (Vitest)" },
          { value: "2", label: "databases tested: SQLite and PostgreSQL" },
        ],
        text:
          "The tests mostly cover what you can't see: that a trainer can't touch another trainer's data, that the alert rules work and that validation rejects what it should. Every time I push a change, GitHub Actions runs the tests, builds the Docker images and publishes the demo.",
      },
      learned: {
        label: "What I learned",
        title: "What I take away from this project",
        items: [
          "Angular from scratch: standalone components, signals, reactive forms and RxJS (for example, searches with debounceTime and switchMap to avoid extra requests).",
          "Designing an API for several clients at once (web and mobile), with permissions in mind from the start rather than at the end.",
          "Writing tests that protect security, not just that the code «works».",
          "Packaging a full project with Docker and automating it with continuous integration.",
        ],
      },
      next: {
        label: "Next steps",
        title: "What's coming",
        items: [
          "A profile page for each client with their full history.",
          "Email invitations so clients can activate their account.",
          "A mobile client app: today's workout, session logging and the weekly check-in.",
          "Online payments with Stripe and a production deployment.",
        ],
      },
      cta: {
        title: "Try it yourself",
        text: "The demo has three sample trainers with clients, programs, messages and payments. You can review check-ins, create programs or mark fees as paid.",
      },
    },
    ui: { demo: "Try the demo", code: "View the code", try: "Try the demo" },
  },
};
