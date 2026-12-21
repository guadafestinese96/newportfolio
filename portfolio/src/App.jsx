import { useEffect, useState } from "react";
import { CONTACTO, TEXTOS } from "./datos";

const SECCIONES = ["proyectos", "sobreMi", "formacion", "skills", "contacto"];

// Los links viejos (/proyectos, /estudios, /skills) llevan a su sección
const RUTAS_VIEJAS = { "/proyectos": "proyectos", "/estudios": "formacion", "/skills": "skills" };

function idiomaInicial() {
  try {
    const guardado = localStorage.getItem("idioma");
    if (guardado === "es" || guardado === "en") return guardado;
  } catch {
    /* sin almacenamiento: se usa español */
  }
  return "es";
}

function Encabezado({ t, alternarIdioma }) {
  return (
    <header className="encabezado">
      <a href="#inicio" className="encabezado-nombre">Guadalupe Festinese</a>
      <div className="encabezado-derecha">
        <nav aria-label={t.menuEtiqueta}>
          <ul>
            {SECCIONES.map((id) => (
              <li key={id}>
                <a href={`#${id}`}>{t.menu[id]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" className="idioma" onClick={alternarIdioma} aria-label={t.cambiarIdioma.etiqueta}>
          {t.cambiarIdioma.texto}
        </button>
      </div>
    </header>
  );
}

function Portada({ t }) {
  return (
    <section id="inicio" className="portada">
      <div className="portada-texto">
        <h1 className="nombre" aria-label="Guadalupe Festinese">
          <span className="tinta tinta-sombra" aria-hidden="true">Guadalupe<br />Festinese</span>
          <span className="tinta tinta-frente" aria-hidden="true">Guadalupe<br />Festinese</span>
        </h1>
        <p className="portada-rol">{t.portada.rol}</p>
        <p className="portada-bajada">{t.portada.bajada}</p>
        <div className="portada-acciones">
          <a className="boton" href={CONTACTO.cv} download>{t.portada.cv}</a>
          <a className="boton boton-borde" href="#proyectos">{t.portada.verProyectos}</a>
        </div>
      </div>
      <figure className="portada-foto">
        <img src="/guadalupe.webp" alt="Guadalupe Festinese" width="720" height="900" />
      </figure>
    </section>
  );
}

function Proyecto({ p, t }) {
  return (
    <article className="proyecto" aria-labelledby={`titulo-${p.id}`}>
      <a className="proyecto-captura" href={p.sitio} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
        <img src={p.imagen} alt="" width="1280" height="800" loading="lazy" />
      </a>
      <div className="proyecto-texto">
        <p className="proyecto-contexto">{p.contexto}</p>
        <h3 id={`titulo-${p.id}`} className="proyecto-nombre">{p.nombre}</h3>
        <p className="proyecto-descripcion">{p.descripcion}</p>
        <ul className="proyecto-logros">
          {p.logros.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <p className="proyecto-tecnologias">
          <span className="sr-only">{t.proyectos.tecnologias} </span>
          {p.tecnologias.map((tec) => (
            <span key={tec} className="etiqueta">{tec}</span>
          ))}
        </p>
        <div className="proyecto-links">
          <a href={p.sitio} target="_blank" rel="noopener noreferrer">{t.proyectos.verSitio}</a>
          <a href={p.codigo} target="_blank" rel="noopener noreferrer">{t.proyectos.verCodigo}</a>
        </div>
      </div>
    </article>
  );
}

function Proyectos({ t }) {
  return (
    <section id="proyectos" className="seccion" aria-labelledby="titulo-proyectos">
      <h2 id="titulo-proyectos" className="titulo-seccion">{t.proyectos.titulo}</h2>
      <div className="lista-proyectos">
        {t.proyectos.lista.map((p) => (
          <Proyecto key={p.id} p={p} t={t} />
        ))}
      </div>
    </section>
  );
}

function SobreMi({ t }) {
  return (
    <section id="sobreMi" className="seccion sobre-mi" aria-labelledby="titulo-sobre-mi">
      <h2 id="titulo-sobre-mi" className="titulo-seccion">{t.sobreMi.titulo}</h2>
      <div className="sobre-mi-texto">
        {t.sobreMi.parrafos.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}

function Formacion({ t }) {
  return (
    <section id="formacion" className="seccion" aria-labelledby="titulo-formacion">
      <h2 id="titulo-formacion" className="titulo-seccion">{t.formacion.titulo}</h2>
      <ul className="formacion">
        {t.formacion.lista.map((f) => (
          <li key={f.titulo} className="formacion-item">
            <div>
              <h3 className="formacion-titulo">{f.titulo}</h3>
              <p className="formacion-lugar">{f.lugar}</p>
            </div>
            <p className="formacion-detalle">{f.detalle}</p>
            <p className={`formacion-estado ${f.enCurso ? "en-curso" : ""}`}>{f.estado}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills({ t }) {
  return (
    <section id="skills" className="seccion" aria-labelledby="titulo-skills">
      <h2 id="titulo-skills" className="titulo-seccion">{t.skills.titulo}</h2>
      <div className="skills">
        {t.skills.grupos.map((g) => (
          <div key={g.grupo}>
            <h3 className="skills-grupo">{g.grupo}</h3>
            <ul className="skills-lista">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contacto({ t }) {
  return (
    <section id="contacto" className="seccion contacto" aria-labelledby="titulo-contacto">
      <h2 id="titulo-contacto" className="titulo-seccion">{t.contacto.titulo}</h2>
      <p className="contacto-bajada">{t.contacto.bajada}</p>
      <a className="contacto-mail" href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a>
      <ul className="contacto-redes">
        <li><a href={CONTACTO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href={CONTACTO.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href={CONTACTO.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
        <li><a href={CONTACTO.cv} download>{t.contacto.cv}</a></li>
      </ul>
    </section>
  );
}

export default function App() {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const t = TEXTOS[idioma];

  // Idioma de la página (lectores de pantalla, traductores) y título de la pestaña
  useEffect(() => {
    document.documentElement.lang = idioma;
    document.title = t.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.descripcion);
  }, [idioma, t]);

  useEffect(() => {
    const id = RUTAS_VIEJAS[window.location.pathname];
    if (id) {
      window.history.replaceState(null, "", `/#${id}`);
      document.getElementById(id)?.scrollIntoView();
    }
  }, []);

  const alternarIdioma = () => {
    const nuevo = idioma === "es" ? "en" : "es";
    setIdioma(nuevo);
    try {
      localStorage.setItem("idioma", nuevo);
    } catch {
      /* sin almacenamiento: el idioma dura mientras la página está abierta */
    }
  };

  return (
    <>
      <a className="saltar" href="#proyectos">{t.saltar}</a>
      <Encabezado t={t} alternarIdioma={alternarIdioma} />
      <main>
        <Portada t={t} />
        <Proyectos t={t} />
        <SobreMi t={t} />
        <Formacion t={t} />
        <Skills t={t} />
        <Contacto t={t} />
      </main>
      <footer className="pie">
        <p>Guadalupe Festinese, 2026</p>
      </footer>
    </>
  );
}
