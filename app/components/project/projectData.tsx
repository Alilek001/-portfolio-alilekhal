import { Url } from "next/dist/shared/lib/router/router";

// Datos que no dependen del idioma. Los textos (descripciones, tipo, SEO)
// están en app/components/i18n/translations.ts, dentro de "projects".
export interface ProjectData {
  id: string;
  imageSrc: string;
  imageSrcTwo?: string;
  videoSrc?: string;
  cardNumber: string;
  projectTitle: string;
  languages: string[];
  projectDate?: string;
  projectLink?: Url;
  projectLinkName?: string;
  /** Demo en vivo (se muestra como «Probar la demo»). */
  demoLink?: string;
}

// Los dos primeros proyectos salen en "Proyectos destacados" y el resto en
// "Otros proyectos". Para añadir un vídeo demo: copia el .mp4 a /public/videos
// y pon aquí videoSrc: "/videos/nombre.mp4". Para añadir un enlace a la web o
// al repositorio: projectLink + projectLinkName.
export const projects: ProjectData[] = [
  {
    id: "pulsefit-pro",
    imageSrc: "/images/pulsefit-pro.webp",
    imageSrcTwo: "/images/pulsefit-pro-2.webp",
    cardNumber: "01",
    projectTitle: "PulseFit Pro",
    languages: [
      "Angular",
      "TypeScript",
      "Laravel",
      "PHP",
      "PostgreSQL",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "PHPUnit / Vitest",
    ],
    projectDate: "2026",
    demoLink: "https://alilek001.github.io/pulsefit-pro/",
    projectLink: "https://github.com/Alilek001/pulsefit-pro",
    projectLinkName: "github.com/Alilek001/pulsefit-pro",
  },
  {
    id: "proreformas",
    imageSrc: "/images/proreformas-cover.webp",
    cardNumber: "02",
    projectTitle: "ProReformasValencia",
    languages: ["HTML", "Tailwind CSS", "Vue.js", "Laravel", "Node.js", "MySQL"],
    projectDate: "2026",
    projectLink: "https://github.com/Alilek001/ProReformasVLC",
    projectLinkName: "github.com/Alilek001/ProReformasVLC",
    demoLink: "https://proreformas-demo.onrender.com/",
  },
  {
    id: "hotel-api",
    imageSrc: "/images/hotel-api.webp",
    cardNumber: "03",
    projectTitle: "Hotel API",
    languages: ["PHP 8", "PDO", "MariaDB", "API REST", "HTML", "CSS"],
    projectDate: "2026",
    projectLink: "https://github.com/Alilek001/RESTful-API-Hotel",
    projectLinkName: "github.com/Alilek001/RESTful-API-Hotel",
    demoLink: "https://hotel-api-ej0j.onrender.com/",
  },
  {
    id: "merienda",
    imageSrc: "/images/merienda.webp",
    cardNumber: "04",
    projectTitle: "Merienda Navideña",
    languages: ["HTML", "CSS", "JavaScript"],
    projectDate: "2025",
    projectLink: "https://github.com/Alilek001/Minda-Pablo-Ali",
    projectLinkName: "github.com/Alilek001/Minda-Pablo-Ali",
    demoLink: "https://alilek001.github.io/Minda-Pablo-Ali/",
  },
];
