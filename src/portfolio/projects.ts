import type { ImageMetadata } from "astro";
import { demos, isPublished } from "../data/demos";
import { repos } from "../data/links";
import { shots } from "../data/shots";
import { dicts, type Lang } from "../i18n";

export type LabProject = {
  id: string;
  name: string;
  kind: string;
  description: string;
  technologies: string[];
  href: string;
  action: string;
  repo: string;
  image?: ImageMetadata;
  alt: string;
};

const site = {
  "aji-de-altura": {
    name: "Ají de Altura", stack: ["Astro", "TypeScript", "GSAP"],
    es: { kind: "Restaurante boliviano · Demo conceptual", description: "Los comensales escanean un código QR en la mesa y consultan la carta de cocina boliviana desde el móvil." },
    en: { kind: "Bolivian restaurant · Concept demo", description: "Guests scan a QR code at their table to browse the Bolivian menu on their phones." },
  },
  aurea: {
    name: "Aurea", stack: ["Astro", "TypeScript", "GSAP"],
    es: { kind: "Hotel boutique · Demo conceptual", description: "Los huéspedes comparan habitaciones, exploran las galerías y prueban una reserva simulada en cinco pasos." },
    en: { kind: "Boutique hotel · Concept demo", description: "Guests compare rooms, browse photo galleries and try a five-step booking simulation." },
  },
  hervor: {
    name: "Hervor", stack: ["HTML", "CSS", "JavaScript"],
    es: { kind: "Cafetería · Demo conceptual", description: "Los clientes pueden ver si la cafetería está abierta, consultar la carta y preparar una solicitud de reserva desde el móvil." },
    en: { kind: "Café · Concept demo", description: "Before heading out, visitors can check if the café is open, browse the menu and draft a table request." },
  },
} as const;

// A small view of existing evidence, not another project catalogue.
export function labProjects(lang: Lang): { id: string; label: string; projects: LabProject[] }[] {
  const t = dicts[lang];
  const es = lang === "es";
  const details = es ? "/es/projects/" : "/projects/";
  const websites = demos.filter(isPublished).map((demo): LabProject => {
    const { id } = demo;
    const copy = site[id][lang];
    return {
      id, name: site[id].name,
      kind: copy.kind,
      description: copy.description,
      technologies: [...site[id].stack],
      href: demo.url, action: es ? "Explorar el proyecto" : "Explore project",
      repo: demo.repo!, image: demo.media.desktop.poster, alt: demo.copy[lang].alt,
    };
  });
  const software: LabProject[] = [
    {
      id: "quoteflow", name: "QuoteFlow", kind: es ? "Proyecto personal · Revisión de importaciones" : "Personal project · Import review",
      description: es
        ? "Para quien pasa registros de archivos a otro sistema: sube un CSV, Excel o PDF, revisa las filas señaladas, corrige valores y confirma qué se guarda."
        : "For anyone moving records from files into another system: upload a CSV, Excel or PDF, review flagged rows, fix values and confirm what gets saved.", technologies: ["Python", "FastAPI", "PostgreSQL"],
      href: `${details}quoteflow/`, action: es ? "Leer la documentación" : "Read the docs",
      repo: repos.quoteflow, image: shots.quoteflow.lead.src, alt: t.quoteflow.shots.review![1]!,
    },
    {
      id: "leadflow", name: "LeadFlow", kind: es ? "Proyecto personal · Formulario y CRM" : "Personal project · Form and CRM",
      description: es
        ? "Para negocios que reciben consultas desde su web: guarda cada contacto sin duplicados y sigue su estado, notas e historial en un panel sencillo."
        : "For businesses that get enquiries through their site: stores each lead without duplicates and tracks status, notes and history in a simple panel.", technologies: ["Python", "FastAPI", "Next.js"],
      href: `${details}leadflow/`, action: es ? "Leer la documentación" : "Read the docs",
      repo: repos.leadflow, image: shots.leadflow.lead.src, alt: t.leadflow.shots.detail![1]!,
    },
    {
      id: "book-extractor", name: "Book Data Extractor", kind: es ? "Proyecto personal · Scraping" : "Personal project · Scraping",
      description: es
        ? "Pasa un catálogo web paginado a Excel y CSV: extrae título, precio, disponibilidad y enlace, limpia los datos y elimina duplicados. Pensado para sitios de práctica como books.toscrape.com."
        : "Turns a paginated web catalog into Excel and CSV: extracts title, price, availability and link, cleans the data and removes duplicates. Built for practice sites such as books.toscrape.com.", technologies: ["Python", "Playwright", "openpyxl"],
      href: `${details}book-extractor/`, action: es ? "Leer la documentación" : "Read the docs",
      repo: repos.bookExtractor, alt: "",
    },
  ];
  // Software opens its bilingual case study; website demos keep their published URLs.
  return [
    { id: "websites", label: es ? "Sitios web" : "Websites", projects: websites },
    { id: "software", label: es ? "Automatización y software" : "Automation & Software", projects: software },
  ];
}

export const copy = {
  es: {
    title: "El trabajo,", italic: "en perspectiva.",
    intro: "Sitios web con identidad. Herramientas que ordenan el trabajo. Una selección de lo que construyo.",
    back: "Volver al portafolio", lab: "Estudio de interacción", theme: "Tema oscuro", languages: "Idioma",
    categories: "Categoría de proyectos", previous: "Proyecto anterior", next: "Siguiente proyecto",
    help: "Desliza en horizontal o usa las flechas para elegir.",
    scene: "Galería de proyectos. Usa las flechas izquierda y derecha, Inicio y Fin.",
    position: "de", code: "Código en GitHub", newTab: "se abre en una pestaña nueva",
    note: "Las webs son demos conceptuales para negocios ficticios. Todo el código es público en GitHub.",
    footer: "Una selección pequeña. Cada proyecto, una forma de resolver.",
    contact: "Hablemos de tu proyecto", sample: "Muestra real de salida · CSV", book: "Libro", price: "Precio",
    reduced: "Movimiento reducido: cambios instantáneos.",
  },
  en: {
    title: "The work,", italic: "in perspective.",
    intro: "Websites with an identity. Tools that bring order to work. A selection of what I build.",
    back: "Back to the portfolio", lab: "An interaction study", theme: "Dark theme", languages: "Language",
    categories: "Project category", previous: "Previous project", next: "Next project",
    help: "Swipe horizontally or use the arrows to choose.",
    scene: "Project gallery. Use Left and Right, Home and End.",
    position: "of", code: "Code on GitHub", newTab: "opens in a new tab",
    note: "The websites are concept demos for fictional businesses. All code is public on GitHub.",
    footer: "A small selection. A different problem behind each project.",
    contact: "Let's discuss your project", sample: "Real sample output · CSV", book: "Book", price: "Price",
    reduced: "Reduced motion: instant changes.",
  },
};
