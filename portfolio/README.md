# Portfolio · Guadalupe Festinese

Mi portfolio de desarrolladora frontend: una sola página con proyectos, formación, skills y contacto.

Publicado en Vercel: https://newportfolio-theta-six.vercel.app

## Cómo correrlo

```bash
cd portfolio
npm install
npm run dev        # http://localhost:5173
```

## Cómo cambiar el contenido

Todos los textos y links están en **`src/datos.js`**, en español (`ES`) y en inglés (`EN`). Si cambiás un texto en un idioma, cambialo también en el otro.

- `CONTACTO`: mail, LinkedIn, GitHub, WhatsApp y el PDF del CV.
- `PROYECTOS_BASE`: nombre, tecnologías, captura y links de cada proyecto.
- `proyectos.lista` (en cada idioma): la descripción y qué hice en cada proyecto.
- `sobreMi`, `formacion` y `skills`.

El botón **ES / EN** de arriba cambia el idioma y la página lo recuerda la próxima vez.

Para agregar un proyecto: sumalo en `PROYECTOS_BASE` con un `id` nuevo, agregá su texto en `proyectos.lista` de los dos idiomas con el mismo `id`, y poné la captura en `public/proyectos/` (1280×800, `.webp` o `.jpg`).

El CV que se descarga es `public/CV_FestineseGuadalupe_dev_ats.pdf`: para actualizarlo, reemplazá ese archivo con el mismo nombre.

## Diseño

- Idea: impresión a dos tintas. El nombre va en negro con una copia rosa suave corrida.
- Colores: papel `#f2f1f6`, tinta `#1d1a33`, rosa suave `#f2b3c0`, rosa para subrayados `#e48ba0` y rosa para textos `#a8455c`.
- Tipografías: Bricolage Grotesque (títulos) e Instrument Sans (texto), incluidas en el proyecto con Fontsource.
- Estilos en `src/index.css`. Responsive para celular y accesible con teclado.

## Vista previa al compartir

`public/og.png` (1200×630) es la imagen que muestran LinkedIn, WhatsApp y otras apps cuando compartís el link. Si cambiás el dominio, actualizalo en `og:url` y `og:image` de `index.html`.

Los links viejos (`/proyectos`, `/estudios`, `/skills`) siguen funcionando: llevan a su sección.

## Estructura

```
portfolio/
├── public/
│   ├── proyectos/        Capturas de los proyectos
│   ├── guadalupe.webp    Foto
│   └── CV_...pdf         CV para descargar
└── src/
    ├── datos.js          Todo el contenido
    ├── App.jsx           Secciones de la página
    ├── index.css         Estilos
    └── main.jsx          Entrada y tipografías
```
