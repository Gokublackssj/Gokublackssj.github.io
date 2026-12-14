// Approved bilingual editorial portfolio copy.
// Only facts already stated on the site: written proposal before starting,
// reviewable progress, public code, price based on scope, what packages
// include. No clients, results, years of experience or response times.
export const portfolioCopy = {
  es: {
    cover: "PORTAFOLIO", hello: "Hola, soy",
    role: ["Desarrollo web", "y automatización con Python"],
    intro: "Creo sitios web para pequeños negocios y automatizo la revisión de archivos y datos.",
    availability: "Disponible para freelance", remote: "Trabajo remoto", projects: "Ver proyectos",
    work: ["Lo que puedo crear", "para ti."], all: "Ver todos", selected: "Ver selección",
    services: ["Soluciones para", "tu negocio."],
    servicesText: "¿Necesitas tu primera web o quieres mejorar la que tienes? Cuéntame qué buscan tus clientes cuando te visitan.",
    serviceItems: [
      { title: "Páginas web profesionales", text: "Presenta tus servicios, muestra tu trabajo y deja que tus clientes te escriban por WhatsApp o correo desde el móvil.", detail: "Diseño adaptable, accesibilidad y SEO básico", cta: "Quiero mi página web", plan: "website" },
      { title: "Catálogos digitales", text: "Reúne fotos, precios y descripciones en un solo enlace. Tus clientes podrán explorar la carta o el catálogo antes de hacer un pedido.", detail: "Categorías, fichas de producto y contacto", cta: "Quiero mi catálogo", plan: "catalog" },
      { title: "Rediseño de páginas web", text: "Si cuesta leer tu web en el móvil o encontrar cómo contactarte, revisamos juntos qué conservar y qué cambiar.", detail: "Navegación, tipografía y diseño para móviles", cta: "Quiero mejorar mi web", plan: "redesign" },
    ],
    process: { heading: ["De tu idea", "al resultado."], steps: [
      { title: "Hablamos tú y yo", text: "Me cuentas qué vendes y qué te gustaría que hiciera alguien al entrar en tu web." },
      { title: "Acordamos el precio", text: "Te preparo una propuesta por escrito con el precio, las entregas y lo que queda fuera." },
      { title: "Revisas los avances", text: "Te comparto la web en desarrollo para que puedas probarla y darme tu opinión." },
      { title: "Recibes tu web", text: "Te entrego el sitio listo para publicar, el código y la documentación acordada." },
    ] },
    aboutTitle: ["Quién está", "detrás del código."],
    aboutLead: "Soy Luis Pimentel, desarrollador web de Potosí, Bolivia.",
    aboutText: "Cuando diseño una web, pienso en la persona que la abre desde el móvil. Quizá quiere ver el menú antes de salir de casa, comparar habitaciones o pedir un presupuesto. Empiezo por hacerle fácil esa tarea.",
    aboutProof: "Puedes explorar mis demos y revisar el código de mis proyectos en GitHub.",
    tools: ["Las herramientas", "que utilizo."],
    facts: [
      ["Ubicación", "Potosí, Bolivia · Remoto (UTC−4)"],
      ["Idiomas", "Español; inglés principalmente por escrito"],
      ["Disponible para", "Proyectos freelance y puestos de desarrollador junior"],
    ],
    cv: "Ver CV de desarrollador", github: "Ver GitHub",
    back: "Volver arriba", social: "Perfiles profesionales", nav: "Navegación principal", theme: "Tema oscuro",
    contact: {
      heading: "¿Tienes una idea en mente?",
      text: "Cuéntame un poco sobre tu negocio y lo que quieres lograr con tu web. Podemos definir el resto juntos.",
      form: {
        prepare: "Pedir una propuesta",
        messageHint: "¿Qué te gustaría que tus clientes pudieran hacer en tu web?",
      },
    },
  },
  en: {
    cover: "PORTFOLIO", hello: "Hello, I’m",
    role: ["Web development", "& Python automation"],
    intro: "I build websites for small businesses and automate file and data checks.",
    availability: "Available for freelance", remote: "Remote work", projects: "View projects",
    work: ["What I can build", "for you."], all: "View all", selected: "View selection",
    services: ["Web design for", "your business."],
    servicesText: "Starting your first website or updating an existing one? Tell me what your customers come looking for.",
    serviceItems: [
      { title: "Business websites", text: "Show what you offer, share examples of your work and give visitors a direct way to reach you by WhatsApp or email.", detail: "Responsive design, accessibility and basic SEO", cta: "Plan my website", plan: "website" },
      { title: "Digital catalogs", text: "Put photos, prices and descriptions behind one link. Customers can browse your menu or product catalog before they order.", detail: "Categories, product details and contact links", cta: "Build my catalog", plan: "catalog" },
      { title: "Website redesigns", text: "If your site is hard to read on a phone or customers struggle to find your contact details, we’ll decide what to keep and what to change.", detail: "Navigation, typography and mobile layouts", cta: "Improve my website", plan: "redesign" },
    ],
    process: { heading: ["From your idea", "to a finished site."], steps: [
      { title: "We talk directly", text: "Tell me what you sell and what you’d like visitors to do when they land on your website." },
      { title: "We agree on a price", text: "You get a written proposal covering the price, what I’ll deliver and what’s outside the scope." },
      { title: "You review the work", text: "I share the site as I build it so you can try it out and give me feedback." },
      { title: "You get your site", text: "I hand over your website ready to publish, along with the source code and agreed documentation." },
    ] },
    aboutTitle: ["The person", "behind the code."],
    aboutLead: "I’m Luis Pimentel, a web developer based in Potosí, Bolivia.",
    aboutText: "I design for the person opening your site on a phone. They might want to check the menu before heading out, compare rooms or ask for a quote. I start by making that one task easy.",
    aboutProof: "You can try my demos and review the source code for my projects on GitHub.",
    tools: ["The tools", "I use."],
    facts: [
      ["Location", "Potosí, Bolivia · Remote (UTC−4)"],
      ["Languages", "Spanish; English mainly in writing"],
      ["Available for", "Freelance projects and junior developer roles"],
    ],
    cv: "View developer CV", github: "View GitHub",
    back: "Back to top", social: "Professional profiles", nav: "Main navigation", theme: "Dark theme",
    contact: {
      heading: "Have a website in mind?",
      text: "Tell me about your business and what you’d like your website to do. We can work out the details together.",
      form: {
        prepare: "Request a proposal",
        messageHint: "What would you like your customers to be able to do on your site?",
      },
    },
  },
} as const;
