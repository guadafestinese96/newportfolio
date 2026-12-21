// Todo el contenido del portfolio está acá, en español (es) y en inglés (en).
// Para cambiar un texto o un link, se edita este archivo y nada más.
// Si cambiás algo en un idioma, acordate de cambiarlo también en el otro.

export const CONTACTO = {
  email: "festinese.guadalupe@gmail.com",
  linkedin: "https://www.linkedin.com/in/guadalupe-festinese-bb05b82a4/",
  github: "https://github.com/guadafestinese96",
  whatsapp: "https://wa.me/5491161950112",
  cv: "/CV_FestineseGuadalupe_dev_ats.pdf",
};

// Datos que no cambian con el idioma
const PROYECTOS_BASE = {
  widi: {
    nombre: "Widi Store",
    tecnologias: ["React", "Vite", "Supabase", "PostgreSQL", "Vercel"],
    imagen: "/proyectos/widi.webp",
    sitio: "https://widistore.vercel.app/",
    codigo: "https://github.com/guadafestinese96/widi2025",
  },
  petgram: {
    nombre: "Petgram",
    tecnologias: ["Angular", "TypeScript", "NestJS", "MongoDB", "Cloudinary"],
    imagen: "/proyectos/petgram.webp",
    sitio: "https://petgram-px53.vercel.app/",
    codigo: "https://github.com/guadafestinese96/petgram",
  },
  cinewidi: {
    nombre: "CineWidi",
    tecnologias: ["Angular", "TypeScript", "Supabase"],
    imagen: "/proyectos/cinewidi.webp",
    sitio: "https://cine-app-lovat.vercel.app/catalogo",
    codigo: "https://github.com/guadafestinese96/cine-app",
  },
  chupitraki: {
    nombre: "Chupitraki",
    tecnologias: ["React", "Vite", "Bootstrap"],
    imagen: "/proyectos/chupitraki.webp",
    sitio: "https://distribuidora-chupitraki.vercel.app/",
    codigo: "https://github.com/guadafestinese96/chupitraki-page",
  },
};

const SKILLS_ITEMS = {
  frontend: ["HTML", "CSS", "SASS", "Tailwind", "Bootstrap", "JavaScript", "TypeScript", "React", "Angular", "Formik"],
  back: ["Node.js", "NestJS", "Supabase", "PostgreSQL", "MongoDB", "Firebase", "PHP", "APIs REST", "Auth0"],
  herramientas: ["Git & GitHub", "Vercel", "Vite", "npm", "VS Code", "Figma", "Canva", "Corel"],
};

const ES = {
  titulo: "Guadalupe Festinese · Desarrolladora frontend",
  descripcion:
    "Portfolio de Guadalupe Festinese, desarrolladora frontend en Buenos Aires. Proyectos con React, Angular, Supabase y NestJS.",
  menuEtiqueta: "Secciones",
  menu: { proyectos: "Proyectos", sobreMi: "Sobre mí", formacion: "Formación", skills: "Skills", contacto: "Contacto" },
  saltar: "Saltar a los proyectos",
  cambiarIdioma: { texto: "EN", etiqueta: "Ver en inglés" },
  portada: {
    rol: "Desarrolladora frontend en Buenos Aires",
    bajada:
      "Hago tiendas online, paneles de administración y aplicaciones con usuarios y roles, del diseño a la publicación. Estudio programación en la UTN y busco mi primer trabajo en un equipo de desarrollo.",
    cv: "Descargar CV",
    verProyectos: "Ver proyectos",
  },
  proyectos: {
    titulo: "Proyectos",
    tecnologias: "Tecnologías:",
    verSitio: "Ver sitio",
    verCodigo: "Ver código",
    lista: [
      {
        id: "widi",
        contexto: "Mi emprendimiento de perfumes",
        descripcion:
          "La tienda online de Widi Store, la marca de perfumes que vendo por Instagram. Los clientes eligen sus fragancias, arman el carrito y el pedido me llega por WhatsApp.",
        logros: [
          "Catálogo con búsqueda, filtros y favoritos",
          "Promociones por cantidad que calcula la base de datos, así nadie puede cambiar un precio desde el navegador",
          "Panel de administración para cargar perfumes, precios y stock y confirmar pedidos",
        ],
      },
      {
        id: "petgram",
        contexto: "Trabajo práctico de Programación IV, UTN FRA",
        descripcion: "Una red social para compartir fotos de mascotas, con el front y el back hechos desde cero.",
        logros: [
          "Registro e inicio de sesión con token JWT, y rutas protegidas en el front y en el back",
          "Publicaciones con fotos, comentarios y perfil editable",
          "Panel de administración con usuarios y estadísticas en gráficos",
        ],
      },
      {
        id: "cinewidi",
        contexto: "Trabajo práctico de Programación IV, UTN FRA",
        descripcion: "Venta de entradas y candy bar para un complejo de cines.",
        logros: [
          "Elección de butacas con reservas en tiempo real",
          "Entradas con código QR, cupones y programa de puntos",
          "Roles de cliente, empleado y administrador, con reportes en PDF y Excel",
        ],
      },
      {
        id: "chupitraki",
        contexto: "Página para una distribuidora de bebidas",
        descripcion: "Catálogo online y carrito de compras para una distribuidora de bebidas de Barracas.",
        logros: [
          "Productos por categoría: whisky, champagne, vodka y tequila",
          "Carrito de compras y contacto directo por WhatsApp e Instagram",
        ],
      },
    ],
  },
  sobreMi: {
    titulo: "Sobre mí",
    parrafos: [
      "Lo que más disfruto del desarrollo es el lado visual: que una página se vea bien, se entienda rápido y funcione igual de bien en el celular. También me gusta resolver problemas y aprender cosas nuevas todo el tiempo.",
      "Tengo mi propio emprendimiento de perfumes, Widi Store, y su tienda online la hice y la mantengo yo. Además trabajo en tareas administrativas y de atención al público, donde aprendí a organizarme, cumplir plazos y tratar con clientes.",
    ],
  },
  formacion: {
    titulo: "Formación",
    lista: [
      {
        titulo: "Tecnicatura en Programación",
        lugar: "UTN, Facultad Regional Avellaneda",
        estado: "En curso",
        enCurso: true,
        detalle: "Programación, bases de datos y análisis de datos. Hice CineWidi y Petgram para Programación IV.",
      },
      {
        titulo: "Carrera de Desarrollo Frontend React",
        lugar: "Coderhouse",
        estado: "Completa",
        detalle:
          "Incluye los cursos de Desarrollo Web, JavaScript y React JS: una tienda online desde el diseño en Figma hasta React.",
      },
      {
        titulo: "Python",
        lugar: "Coderhouse",
        estado: "Completo",
        detalle: "Programación orientada a objetos, módulos y una introducción a Django.",
      },
    ],
  },
  skills: {
    titulo: "Skills",
    grupos: [
      { grupo: "Frontend", items: SKILLS_ITEMS.frontend },
      { grupo: "Back y datos", items: SKILLS_ITEMS.back },
      { grupo: "Herramientas y diseño", items: SKILLS_ITEMS.herramientas },
    ],
  },
  contacto: {
    titulo: "¿Hablamos?",
    bajada: "Si tenés una búsqueda o un proyecto, escribime.",
    cv: "Descargar CV",
  },
};

const EN = {
  titulo: "Guadalupe Festinese · Frontend developer",
  descripcion:
    "Portfolio of Guadalupe Festinese, frontend developer in Buenos Aires. Projects built with React, Angular, Supabase and NestJS.",
  menuEtiqueta: "Sections",
  menu: { proyectos: "Projects", sobreMi: "About", formacion: "Education", skills: "Skills", contacto: "Contact" },
  saltar: "Skip to projects",
  cambiarIdioma: { texto: "ES", etiqueta: "Ver en español" },
  portada: {
    rol: "Frontend developer in Buenos Aires",
    bajada:
      "I build online stores, admin dashboards and apps with users and roles, from design to deployment. I'm studying programming at UTN and looking for my first role on a development team.",
    cv: "Download CV",
    verProyectos: "See projects",
  },
  proyectos: {
    titulo: "Projects",
    tecnologias: "Technologies:",
    verSitio: "Visit site",
    verCodigo: "View code",
    lista: [
      {
        id: "widi",
        contexto: "My own perfume business",
        descripcion:
          "The online store for Widi Store, the perfume brand I sell on Instagram. Customers pick their fragrances, fill their cart, and the order reaches me on WhatsApp.",
        logros: [
          "Catalog with search, filters and favorites",
          "Quantity discounts calculated by the database, so no one can change a price from the browser",
          "Admin dashboard to manage perfumes, prices and stock, and confirm orders",
        ],
      },
      {
        id: "petgram",
        contexto: "Coursework for Programming IV, UTN FRA",
        descripcion: "A social network for sharing pet photos, with the frontend and backend built from scratch.",
        logros: [
          "Sign-up and login with JWT tokens, and protected routes on both frontend and backend",
          "Photo posts, comments and editable profiles",
          "Admin dashboard with users and statistics charts",
        ],
      },
      {
        id: "cinewidi",
        contexto: "Coursework for Programming IV, UTN FRA",
        descripcion: "Ticket and concession sales for a movie theater complex.",
        logros: [
          "Real-time seat selection and reservations",
          "QR-code tickets, coupons and a loyalty points program",
          "Customer, employee and admin roles, with PDF and Excel reports",
        ],
      },
      {
        id: "chupitraki",
        contexto: "Website for a beverage distributor",
        descripcion: "Online catalog and shopping cart for a beverage distributor in Barracas, Buenos Aires.",
        logros: [
          "Products by category: whisky, champagne, vodka and tequila",
          "Shopping cart and direct contact via WhatsApp and Instagram",
        ],
      },
    ],
  },
  sobreMi: {
    titulo: "About me",
    parrafos: [
      "What I enjoy most about development is the visual side: making a page look good, easy to understand and just as good on a phone. I also like solving problems and I'm always learning something new.",
      "I run my own perfume business, Widi Store, and I built and maintain its online store myself. I also work in administration and customer service, where I learned to stay organized, meet deadlines and work with clients.",
    ],
  },
  formacion: {
    titulo: "Education",
    lista: [
      {
        titulo: "Programming degree (associate)",
        lugar: "UTN, Avellaneda Regional School",
        estado: "In progress",
        enCurso: true,
        detalle: "Programming, databases and data analysis. I built CineWidi and Petgram for Programming IV.",
      },
      {
        titulo: "Frontend React Development Program",
        lugar: "Coderhouse",
        estado: "Completed",
        detalle:
          "Includes the Web Development, JavaScript and React JS courses: an online store from the Figma design to React.",
      },
      {
        titulo: "Python",
        lugar: "Coderhouse",
        estado: "Completed",
        detalle: "Object-oriented programming, modules and an introduction to Django.",
      },
    ],
  },
  skills: {
    titulo: "Skills",
    grupos: [
      { grupo: "Frontend", items: SKILLS_ITEMS.frontend },
      { grupo: "Backend and data", items: SKILLS_ITEMS.back },
      { grupo: "Tools and design", items: SKILLS_ITEMS.herramientas },
    ],
  },
  contacto: {
    titulo: "Let's talk",
    bajada: "If you're hiring or have a project in mind, send me an email.",
    cv: "Download CV",
  },
};

// Une los textos de cada idioma con los datos fijos de cada proyecto
function armar(textos) {
  return {
    ...textos,
    proyectos: {
      ...textos.proyectos,
      lista: textos.proyectos.lista.map((p) => ({ ...PROYECTOS_BASE[p.id], ...p })),
    },
  };
}

export const TEXTOS = { es: armar(ES), en: armar(EN) };
