import type { Lang } from "../../i18n";
import type { CaseStudyContent } from "./types";

// Caso de estudio de Hotel API, en español e inglés.

const IMG = "/images/hotel-api";

const EXAMPLE = `# 1. Login: devuelve un token
POST /api/auth.php
{ "email": "admin@hotel.com", "password": "1234" }

→ 200 { "mensaje": "Login correcto", "token": "9f2c…" }

# 2. Crear una reserva con ese token
POST /api/reservas.php
Authorization: Bearer 9f2c…
{ "habitacion_id": 2, "cliente_nombre": "Ana Pérez",
  "cliente_email": "ana@ejemplo.com",
  "fecha_entrada": "2026-12-20", "fecha_salida": "2026-12-23" }

→ 201 { "mensaje": "Reserva creada", "id": 6 }`;

export const hotelApi: Record<Lang, CaseStudyContent> = {
  es: {
    lead:
      "API REST para gestionar las reservas de un hotel, escrita en PHP 8 sin framework, con PDO y MariaDB. Incluye una pequeña web para ver las reservas, buscar habitaciones libres por fechas y reservar.",
    facts: [
      { label: "Tipo", value: "Proyecto académico · Backend" },
      { label: "Mi papel", value: "Base de datos, API y web" },
      { label: "Fecha", value: "2026" },
      { label: "Estado", value: "Terminado. Se ejecuta en local con XAMPP." },
    ],
    links: { demo: "https://hotel-api-ej0j.onrender.com/", code: "https://github.com/Alilek001/RESTful-API-Hotel", demoNote: "Demo en Render (plan gratuito): la primera carga puede tardar unos 30–50 segundos mientras el servidor arranca." },
    hero: { image: `${IMG}/index.webp`, alt: "Panel de reservas con totales y tabla de reservas", accent: "#c9a84c" },
    sections: {
      problem: {
        label: "El reto",
        title: "Hacer una API REST sin framework",
        text: [
          "El objetivo era entender lo que un framework como Laravel hace por ti: recibir la petición, leer el JSON, comprobar quién la envía, hablar con la base de datos y devolver la respuesta con el código HTTP correcto.",
          "Todo eso lo escribí a mano en PHP, sobre un caso sencillo pero real: las reservas de un hotel con tres tipos de habitación.",
        ],
      },
      features: {
        label: "Qué hace",
        title: "Una API y tres pantallas",
        items: [
          {
            title: "Reservas",
            text: "Todas las reservas de un vistazo.",
            points: [
              "Contadores de reservas totales, confirmadas y pendientes.",
              "Tabla con cliente, habitación, tipo, fechas, precio por noche y estado.",
              "Estados pendiente, confirmada y cancelada, cada uno con su color.",
            ],
            image: `${IMG}/index.webp`,
            alt: "Tabla de reservas con su estado",
          },
          {
            title: "Disponibilidad",
            text: "Buscar habitaciones libres entre dos fechas.",
            points: [
              "Comprueba que la fecha de salida sea posterior a la de entrada.",
              "Una habitación está libre si no tiene ninguna reserva activa que se solape con esas fechas.",
              "Muestra el precio total según las noches y un botón para reservar con las fechas ya puestas.",
            ],
            image: `${IMG}/disp.webp`,
            alt: "Buscador de disponibilidad con habitaciones libres y precio total",
          },
          {
            title: "Nueva reserva",
            text: "Formulario para crear una reserva.",
            points: [
              "Valida los campos obligatorios y el formato del email.",
              "Antes de guardar, vuelve a comprobar que la habitación siga libre.",
              "Si vienes de la búsqueda, la habitación y las fechas ya están rellenas.",
            ],
            image: `${IMG}/reservar.webp`,
            alt: "Formulario de nueva reserva",
          },
          {
            title: "API REST",
            text: "Lo que pueden usar otras aplicaciones.",
            points: [
              "POST /api/auth.php: login con email y contraseña; devuelve un token.",
              "GET /api/reservas.php: todas las reservas, o una con ?id=, junto con los datos de su habitación.",
              "POST, PUT y DELETE: crear, modificar y borrar reservas; exigen el token en la cabecera Authorization.",
              "Respuestas en JSON con los códigos 200, 201, 400, 401, 404 y 405.",
            ],
          },
        ],
      },
      architecture: {
        label: "Cómo está hecho",
        title: "PHP puro, de la petición a la base de datos",
        text:
          "Cada recurso de la API es un archivo PHP que mira el método HTTP de la petición y actúa en consecuencia. La web usa la misma base de datos directamente.",
        flow: [
          { name: "Cliente", detail: "Navegador o Postman" },
          { name: "Apache + PHP 8", detail: "API y páginas web" },
          { name: "PDO", detail: "Consultas preparadas" },
          { name: "MariaDB", detail: "Usuarios, habitaciones y reservas" },
        ],
        stack: [
          { group: "Backend", items: "PHP 8 sin framework, PDO" },
          { group: "Datos", items: "MariaDB: tres tablas relacionadas con claves foráneas" },
          { group: "Frontend", items: "HTML y CSS generados por PHP" },
          { group: "Entorno", items: "XAMPP, phpMyAdmin, Postman" },
        ],
        example: { title: "Ejemplo de uso de la API", code: EXAMPLE },
      },
      decisions: {
        label: "Decisiones",
        title: "Por qué está hecho así",
        items: [
          {
            decision: "Todas las consultas usan PDO con parámetros.",
            why: "Los datos del usuario nunca se pegan dentro del SQL, así que no hay inyección SQL.",
          },
          {
            decision: "Las contraseñas se guardan cifradas con bcrypt.",
            why: "Se comprueban con password_verify y nunca se guardan en texto plano.",
          },
          {
            decision: "El token es una cadena aleatoria de 64 caracteres guardada en la base de datos.",
            why: "Es la forma más sencilla de autenticar sin librerías: el servidor solo tiene que buscar si el token existe.",
          },
          {
            decision: "Consultar es público; crear, modificar y borrar requiere token.",
            why: "Cualquiera puede ver la ocupación, pero solo un usuario identificado puede cambiar datos.",
          },
          {
            decision: "PUT solo actualiza los campos que llegan.",
            why: "La consulta se construye con una lista cerrada de campos permitidos, así no hace falta reenviar la reserva entera.",
          },
        ],
      },
      learned: {
        label: "Qué he aprendido",
        title: "Lo que me llevo de este proyecto",
        items: [
          "Cómo funciona HTTP por dentro: métodos, cabeceras y códigos de respuesta.",
          "Diseñar tablas relacionadas y unirlas con JOIN.",
          "Detectar si dos rangos de fechas se solapan con una sola condición: entrada anterior a la salida pedida y salida posterior a la entrada pedida.",
          "Por qué existen los frameworks: rutas, validación y autenticación que aquí tuve que hacer a mano.",
        ],
      },
      next: {
        label: "Qué mejoraría",
        title: "Si lo hiciera hoy",
        items: [
          "Comprobar también en la API que la habitación esté libre (ahora solo lo comprueba la web).",
          "Hacer que el token caduque y añadir cierre de sesión.",
          "Validar fechas y estados al modificar una reserva.",
          "Limitar CORS a los dominios necesarios y añadir tests automáticos.",
          "Empaquetarlo con Docker para poder publicarlo fácilmente.",
        ],
      },
      cta: {
        title: "Mira el código",
        text: "El repositorio incluye el script SQL con datos de ejemplo y los pasos para ponerlo en marcha con XAMPP en unos minutos.",
      },
    },
    ui: { demo: "Probar la demo", code: "Ver el código" },
  },

  en: {
    lead:
      "A REST API to manage hotel bookings, written in PHP 8 without a framework, using PDO and MariaDB. It includes a small website to view bookings, search for free rooms by date and book one.",
    facts: [
      { label: "Type", value: "Academic project · Backend" },
      { label: "My role", value: "Database, API and website" },
      { label: "Date", value: "2026" },
      { label: "Status", value: "Complete. Runs locally with XAMPP." },
    ],
    links: { demo: "https://hotel-api-ej0j.onrender.com/", code: "https://github.com/Alilek001/RESTful-API-Hotel", demoNote: "Hosted on Render (free plan): the first load can take around 30–50 seconds while the server wakes up." },
    hero: { image: `${IMG}/index.webp`, alt: "Bookings dashboard with totals and the bookings table", accent: "#c9a84c" },
    sections: {
      problem: {
        label: "The challenge",
        title: "Build a REST API without a framework",
        text: [
          "The goal was to understand what a framework like Laravel does for you: receive the request, read the JSON, check who sent it, talk to the database and return the response with the right HTTP status code.",
          "I wrote all of it by hand in PHP, around a simple but real case: bookings for a hotel with three room types.",
        ],
      },
      features: {
        label: "What it does",
        title: "One API and three screens",
        items: [
          {
            title: "Bookings",
            text: "Every booking at a glance.",
            points: [
              "Counters for total, confirmed and pending bookings.",
              "Table with guest, room, type, dates, price per night and status.",
              "Pending, confirmed and cancelled statuses, each with its own color.",
            ],
            image: `${IMG}/index.webp`,
            alt: "Bookings table with their status",
          },
          {
            title: "Availability",
            text: "Find free rooms between two dates.",
            points: [
              "Checks that the check-out date is after the check-in date.",
              "A room is free if it has no active booking overlapping those dates.",
              "Shows the total price for the nights and a button to book with the dates already filled in.",
            ],
            image: `${IMG}/disp.webp`,
            alt: "Availability search with free rooms and total price",
          },
          {
            title: "New booking",
            text: "A form to create a booking.",
            points: [
              "Validates required fields and the email format.",
              "Before saving, checks again that the room is still free.",
              "Coming from the search, the room and dates are already filled in.",
            ],
            image: `${IMG}/reservar.webp`,
            alt: "New booking form",
          },
          {
            title: "REST API",
            text: "What other applications can use.",
            points: [
              "POST /api/auth.php: log in with email and password; returns a token.",
              "GET /api/reservas.php: all bookings, or one with ?id=, together with its room details.",
              "POST, PUT and DELETE: create, update and delete bookings; they require the token in the Authorization header.",
              "JSON responses with status codes 200, 201, 400, 401, 404 and 405.",
            ],
          },
        ],
      },
      architecture: {
        label: "How it's built",
        title: "Plain PHP, from request to database",
        text:
          "Each API resource is a PHP file that looks at the request's HTTP method and acts on it. The website uses the same database directly.",
        flow: [
          { name: "Client", detail: "Browser or Postman" },
          { name: "Apache + PHP 8", detail: "API and web pages" },
          { name: "PDO", detail: "Prepared statements" },
          { name: "MariaDB", detail: "Users, rooms and bookings" },
        ],
        stack: [
          { group: "Backend", items: "PHP 8 without a framework, PDO" },
          { group: "Data", items: "MariaDB: three tables linked with foreign keys" },
          { group: "Frontend", items: "HTML and CSS rendered by PHP" },
          { group: "Environment", items: "XAMPP, phpMyAdmin, Postman" },
        ],
        example: { title: "Using the API", code: EXAMPLE },
      },
      decisions: {
        label: "Decisions",
        title: "Why it's built this way",
        items: [
          {
            decision: "Every query uses PDO with parameters.",
            why: "User data is never pasted into the SQL, so there is no SQL injection.",
          },
          {
            decision: "Passwords are stored hashed with bcrypt.",
            why: "They are checked with password_verify and never stored in plain text.",
          },
          {
            decision: "The token is a random 64-character string stored in the database.",
            why: "It's the simplest way to authenticate without libraries: the server only has to check that the token exists.",
          },
          {
            decision: "Reading is public; creating, updating and deleting require a token.",
            why: "Anyone can see availability, but only an identified user can change data.",
          },
          {
            decision: "PUT only updates the fields it receives.",
            why: "The query is built from a fixed list of allowed fields, so there's no need to resend the whole booking.",
          },
        ],
      },
      learned: {
        label: "What I learned",
        title: "What I take away from this project",
        items: [
          "How HTTP works under the hood: methods, headers and status codes.",
          "Designing related tables and joining them with JOIN.",
          "Detecting whether two date ranges overlap with a single condition: check-in before the requested check-out and check-out after the requested check-in.",
          "Why frameworks exist: routing, validation and authentication that I had to do by hand here.",
        ],
      },
      next: {
        label: "What I'd improve",
        title: "If I built it today",
        items: [
          "Also check in the API that the room is free (right now only the website does).",
          "Make tokens expire and add logout.",
          "Validate dates and statuses when updating a booking.",
          "Restrict CORS to the domains that need it and add automated tests.",
          "Package it with Docker so it's easy to publish.",
        ],
      },
      cta: {
        title: "Read the code",
        text: "The repository includes the SQL script with sample data and the steps to run it with XAMPP in a few minutes.",
      },
    },
    ui: { demo: "Try the demo", code: "View the code" },
  },
};
