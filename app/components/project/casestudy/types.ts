// Estructura común de los casos de estudio (ver claude/estructura-caso-de-estudio.md
// en el proyecto). Cada proyecto tiene su archivo de contenido con los textos ES/EN.

export interface Feature {
  title: string;
  text: string;
  points: string[];
  /** Captura opcional; sin ella la funcionalidad se muestra solo con texto. */
  image?: string;
  alt?: string;
}

export interface CaseStudyContent {
  lead: string;
  facts: { label: string; value: string }[];
  links: { demo?: string; code: string; demoNote?: string };
  /** Imagen grande bajo la portada y color de fondo del recuadro. */
  hero: { image: string; alt: string; accent: string };
  sections: {
    problem?: { label: string; title: string; text: string[]; questions?: string[] };
    idea?: { label: string; title: string; text: string; rules?: { name: string; rule: string }[]; note?: string };
    /** En proyectos de equipo o prácticas: qué parte hice yo. */
    role?: { label: string; title: string; text: string; items: string[] };
    features: { label: string; title: string; items: Feature[] };
    architecture: {
      label: string;
      title: string;
      text: string;
      flow?: { name: string; detail: string }[];
      stack: { group: string; items: string }[];
      example?: { title: string; code: string };
    };
    decisions?: { label: string; title: string; items: { decision: string; why: string }[] };
    security?: { label: string; title: string; items: string[] };
    quality?: { label: string; title: string; stats?: { value: string; label: string }[]; text: string };
    learned: { label: string; title: string; items: string[] };
    next?: { label: string; title: string; items: string[] };
    cta: { title: string; text: string; image?: string };
  };
  ui: { demo: string; code: string };
}
