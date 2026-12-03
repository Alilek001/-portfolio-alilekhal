import type { Lang } from "../../i18n";
import type { CaseStudyContent } from "./types";

// Caso de estudio de Merienda Navideña 2025, en español e inglés.

const IMG = "/images/merienda";
const DEMO = "https://alilek001.github.io/Minda-Pablo-Ali/";
const CODE = "https://github.com/Alilek001/Minda-Pablo-Ali";

export const merienda: Record<Lang, CaseStudyContent> = {
  es: {
    lead:
      "Juego web para la merienda de Navidad 2025 del instituto: en vez de leer el menú, los compañeros lo descubren resolviendo adivinanzas. Hecho en equipo, solo con HTML, CSS y JavaScript.",
    facts: [
      { label: "Tipo", value: "Proyecto de clase · Frontend" },
      { label: "Equipo", value: "Trabajo en grupo" },
      { label: "Fecha", value: "Diciembre de 2025" },
      { label: "Estado", value: "Publicado en GitHub Pages" },
    ],
    links: {
      demo: DEMO,
      code: CODE,
      demoNote: "Se juega en el navegador. Pulsa «Comenzar» y responde a las adivinanzas para ir descubriendo los platos.",
    },
    hero: { image: `${IMG}/index.webp`, alt: "Portada del juego Merienda Navideña 2025 con luces y nieve", accent: "#9c1c2c" },
    sections: {
      idea: {
        label: "La idea",
        title: "Un menú que se descubre jugando",
        text:
          "Cada categoría del menú aparece borrosa. Cada adivinanza acertada la hace más nítida, hasta que el plato se lee entero. El recorrido tiene 12 preguntas en este orden:",
        rules: [
          { name: "Entrantes", rule: "3 adivinanzas." },
          { name: "Principales", rule: "3 adivinanzas." },
          { name: "Postres", rule: "2 adivinanzas." },
          { name: "Bebidas", rule: "4 adivinanzas." },
          { name: "Menú completo", rule: "Al final se muestra todo el menú ya sin difuminar." },
        ],
        note: "Si la respuesta es incorrecta, se puede volver a intentar: nadie se queda atascado.",
      },
      features: {
        label: "Qué hace",
        title: "Cinco pantallas, de la portada al menú",
        items: [
          {
            title: "Portada",
            text: "La bienvenida al juego.",
            points: [
              "Fondo navideño con luces que parpadean y nieve que cae, todo hecho con animaciones CSS.",
              "Tipografías propias para darle un aire festivo.",
              "Un único botón para empezar.",
            ],
            image: `${IMG}/index.webp`,
            alt: "Portada del juego",
          },
          {
            title: "Platos borrosos",
            text: "Cada categoría empieza sin poder leerse.",
            points: [
              "Los platos tienen cuatro niveles de desenfoque: alto, medio, bajo y nítido.",
              "Cada acierto baja un nivel con una transición suave.",
              "Debajo aparece la pregunta actual con sus opciones.",
            ],
            image: `${IMG}/entrantes.webp`,
            alt: "Entrantes difuminados con la primera pregunta debajo",
          },
          {
            title: "Adivinanzas",
            text: "Preguntas con humor sobre el instituto y sus asignaturas.",
            points: [
              "Cada pregunta tiene varias respuestas para elegir.",
              "El juego comprueba la respuesta y, si es correcta, pasa a la siguiente pregunta.",
              "Al terminar una categoría aparece el botón para continuar a la siguiente.",
            ],
            image: `${IMG}/postres.webp`,
            alt: "Pregunta de los postres con sus opciones",
          },
          {
            title: "Menú completo",
            text: "La recompensa final.",
            points: [
              "Se muestra el menú entero con los nombres y descripciones de todos los platos.",
              "Un botón permite volver al inicio y jugar otra vez.",
            ],
            image: `${IMG}/fin.webp`,
            alt: "Menú completo de la merienda sin difuminar",
          },
        ],
      },
      architecture: {
        label: "Cómo está hecho",
        title: "HTML, CSS y JavaScript, sin librerías",
        text:
          "Es una web estática: una página por categoría y un único archivo de JavaScript con la lógica de las preguntas. No necesita servidor, por eso se publica gratis en GitHub Pages.",
        flow: [
          { name: "Portada", detail: "index.html" },
          { name: "Entrantes → Principales", detail: "3 + 3 preguntas" },
          { name: "Postres → Bebidas", detail: "2 + 4 preguntas" },
          { name: "Menú completo", detail: "fin.html" },
        ],
        stack: [
          { group: "Estructura", items: "HTML5, una página por categoría" },
          { group: "Estilos", items: "CSS3: filtro blur, animaciones con keyframes y tipografías propias" },
          { group: "Lógica", items: "JavaScript sin librerías: comprobación de respuestas y cambio de clases" },
          { group: "Publicación", items: "GitHub Pages" },
        ],
      },
      decisions: {
        label: "Decisiones",
        title: "Por qué está hecho así",
        items: [
          {
            decision: "El desenfoque se controla con clases CSS.",
            why: "JavaScript solo cambia la clase del plato (de «difuminado-alto» a «difuminado-medio», por ejemplo) y la transición la hace CSS. La lógica queda corta y el efecto, fluido.",
          },
          {
            decision: "Una página por categoría.",
            why: "Hacía fácil repartir el trabajo en el equipo y avanzar cada uno en su parte sin pisarse.",
          },
          {
            decision: "Sin backend.",
            why: "Para un juego de una tarde no hacía falta servidor ni base de datos, y así se puede abrir desde cualquier móvil con un enlace.",
          },
        ],
      },
      learned: {
        label: "Qué he aprendido",
        title: "Lo que me llevo de este proyecto",
        items: [
          "Trabajar en equipo sobre el mismo proyecto y repartir las tareas.",
          "Manipular el DOM desde JavaScript: leer la opción elegida, mostrar y ocultar bloques y cambiar clases.",
          "Animaciones y filtros con CSS.",
          "Publicar una web en GitHub Pages.",
        ],
      },
      next: {
        label: "Qué mejoraría",
        title: "Si lo hiciera hoy",
        items: [
          "Guardar las preguntas en una lista de datos y usar una sola función, en lugar de un switch con un caso por pregunta.",
          "Mostrar «correcto» o «incorrecto» dentro de la página, en vez de con ventanas de alerta del navegador.",
          "Anunciar los cambios a los lectores de pantalla para que sea accesible.",
        ],
      },
      cta: {
        title: "Juega una partida",
        text: "Son doce adivinanzas y se termina en un par de minutos.",
        image: `${IMG}/fin.webp`,
      },
    },
    ui: { demo: "Jugar", code: "Ver el código" },
  },

  en: {
    lead:
      "A web game for our school's Christmas 2025 party: instead of reading the menu, classmates discover it by solving riddles. Built as a team, with just HTML, CSS and JavaScript.",
    facts: [
      { label: "Type", value: "Class project · Frontend" },
      { label: "Team", value: "Group project" },
      { label: "Date", value: "December 2025" },
      { label: "Status", value: "Live on GitHub Pages" },
    ],
    links: {
      demo: DEMO,
      code: CODE,
      demoNote: "Plays in the browser (in Spanish). Press «Comenzar» and answer the riddles to reveal the dishes.",
    },
    hero: { image: `${IMG}/index.webp`, alt: "Merienda Navideña 2025 start screen with lights and snow", accent: "#9c1c2c" },
    sections: {
      idea: {
        label: "The idea",
        title: "A menu you discover by playing",
        text:
          "Each menu category starts blurred. Every correct riddle makes it sharper, until the dish can be read in full. There are 12 questions in this order:",
        rules: [
          { name: "Starters", rule: "3 riddles." },
          { name: "Mains", rule: "3 riddles." },
          { name: "Desserts", rule: "2 riddles." },
          { name: "Drinks", rule: "4 riddles." },
          { name: "Full menu", rule: "At the end, the whole menu is shown without blur." },
        ],
        note: "A wrong answer can be tried again, so nobody gets stuck.",
      },
      features: {
        label: "What it does",
        title: "Five screens, from start to menu",
        items: [
          {
            title: "Start screen",
            text: "The game's welcome.",
            points: [
              "Christmas background with blinking lights and falling snow, all made with CSS animations.",
              "Custom fonts for a festive feel.",
              "A single button to start.",
            ],
            image: `${IMG}/index.webp`,
            alt: "Game start screen",
          },
          {
            title: "Blurred dishes",
            text: "Each category starts unreadable.",
            points: [
              "Dishes have four blur levels: high, medium, low and sharp.",
              "Each correct answer lowers the level with a smooth transition.",
              "The current question and its options appear below.",
            ],
            image: `${IMG}/entrantes.webp`,
            alt: "Blurred starters with the first question below",
          },
          {
            title: "Riddles",
            text: "Funny questions about school and its subjects.",
            points: [
              "Each question has several answers to choose from.",
              "The game checks the answer and, if it's right, moves to the next question.",
              "When a category is done, a button leads to the next one.",
            ],
            image: `${IMG}/postres.webp`,
            alt: "Dessert question with its options",
          },
          {
            title: "Full menu",
            text: "The final reward.",
            points: [
              "The whole menu is shown with every dish's name and description.",
              "A button takes you back to the start to play again.",
            ],
            image: `${IMG}/fin.webp`,
            alt: "Full party menu without blur",
          },
        ],
      },
      architecture: {
        label: "How it's built",
        title: "HTML, CSS and JavaScript, no libraries",
        text:
          "It's a static website: one page per category and a single JavaScript file with the question logic. It needs no server, so it's published for free on GitHub Pages.",
        flow: [
          { name: "Start", detail: "index.html" },
          { name: "Starters → Mains", detail: "3 + 3 questions" },
          { name: "Desserts → Drinks", detail: "2 + 4 questions" },
          { name: "Full menu", detail: "fin.html" },
        ],
        stack: [
          { group: "Structure", items: "HTML5, one page per category" },
          { group: "Styles", items: "CSS3: blur filter, keyframe animations and custom fonts" },
          { group: "Logic", items: "JavaScript with no libraries: answer checking and class changes" },
          { group: "Publishing", items: "GitHub Pages" },
        ],
      },
      decisions: {
        label: "Decisions",
        title: "Why it's built this way",
        items: [
          {
            decision: "Blur is controlled with CSS classes.",
            why: "JavaScript only swaps the dish's class (from «high blur» to «medium blur», for example) and CSS handles the transition. The logic stays short and the effect smooth.",
          },
          {
            decision: "One page per category.",
            why: "It made it easy to split the work in the team, with each of us moving forward on our own part.",
          },
          {
            decision: "No backend.",
            why: "An afternoon game didn't need a server or a database, and this way anyone can open it from their phone with a link.",
          },
        ],
      },
      learned: {
        label: "What I learned",
        title: "What I take away from this project",
        items: [
          "Working as a team on the same project and splitting the tasks.",
          "Manipulating the DOM from JavaScript: reading the chosen option, showing and hiding blocks and swapping classes.",
          "CSS animations and filters.",
          "Publishing a website on GitHub Pages.",
        ],
      },
      next: {
        label: "What I'd improve",
        title: "If I built it today",
        items: [
          "Keep the questions in a data list and use a single function, instead of a switch with one case per question.",
          "Show «right» or «wrong» inside the page instead of browser alert boxes.",
          "Announce changes to screen readers so it's accessible.",
        ],
      },
      cta: {
        title: "Play a round",
        text: "Twelve riddles, done in a couple of minutes.",
        image: `${IMG}/fin.webp`,
      },
    },
    ui: { demo: "Play", code: "View the code" },
  },
};
