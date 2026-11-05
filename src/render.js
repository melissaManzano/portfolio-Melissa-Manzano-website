// Convierte content/portfolio.js en HTML al construir el sitio.
// Así todo el contenido existe sin JavaScript y los buscadores pueden leerlo.

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const isPending = (value) => value && typeof value === 'object' && 'pendiente' in value;

const text = (value) =>
  isPending(value) ? `<span class="fill">${esc(value.pendiente)}</span>` : esc(value);

const external = (url) => /^https?:/.test(url);
const linkAttrs = (url) => (external(url) ? ' target="_blank" rel="noopener"' : '');

const TYPE_LABEL = { imagen: 'Imagen', pdf: 'PDF', video: 'Video', enlace: 'Enlace' };

function evidenceImage(item) {
  if (!item.src) {
    return `<li class="shot shot--empty"><span>${esc(item.titulo)}</span><span class="fill">Imagen pendiente</span></li>`;
  }
  return `<li class="shot">
    <a href="${esc(item.src)}" data-viewer data-caption="${esc(item.titulo)}">
      <img src="${esc(item.src)}" alt="${esc(item.alt ?? item.titulo)}" loading="lazy">
    </a>
    <span>${esc(item.titulo)}</span>
  </li>`;
}

function evidenceRow(item) {
  const label = TYPE_LABEL[item.tipo] ?? 'Archivo';
  if (!item.src) {
    return `<tr><td>${label}</td><td>${esc(item.titulo)}</td><td><span class="fill">Pendiente</span></td></tr>`;
  }
  if (item.tipo === 'video') {
    return `<tr><td>${label}</td><td colspan="2">${esc(item.titulo)}
      <video src="${esc(item.src)}" controls preload="metadata"></video></td></tr>`;
  }
  const action = item.tipo === 'pdf' ? 'Abrir PDF' : 'Abrir enlace';
  return `<tr><td>${label}</td><td>${esc(item.titulo)}</td>
    <td><a href="${esc(item.src)}" target="_blank" rel="noopener">${action}</a></td></tr>`;
}

function renderEvidence(items) {
  const images = items.filter((item) => item.tipo === 'imagen');
  const rows = items.filter((item) => item.tipo !== 'imagen');
  return `<h4>Evidencias</h4>
    ${images.length ? `<ul class="shots">${images.map(evidenceImage).join('')}</ul>` : ''}
    ${rows.length ? `<table class="files"><thead><tr><th scope="col">Tipo</th><th scope="col">Archivo</th><th scope="col">Acción</th></tr></thead><tbody>${rows.map(evidenceRow).join('')}</tbody></table>` : ''}`;
}

function renderProject(project, index) {
  const stack = project.tecnologias.length
    ? esc(project.tecnologias.join(', '))
    : '<span class="fill">Tecnologías usadas</span>';
  return `<article class="project${index === 0 ? ' is-active' : ''}" id="proyectos/${esc(project.id)}" aria-labelledby="titulo-${esc(project.id)}">
    <h3 id="titulo-${esc(project.id)}" tabindex="-1">${esc(project.nombre)}</h3>
    <p class="project__summary">${text(project.descripcion)}</p>
    <dl class="facts">
      <div><dt>Contexto</dt><dd>${text(project.materia)}</dd></div>
      <div><dt>Periodo</dt><dd>${text(project.periodo)}</dd></div>
      <div><dt>Rol</dt><dd>${text(project.rol)}</dd></div>
      <div><dt>Tecnologías</dt><dd>${stack}</dd></div>
    </dl>
    ${renderEvidence(project.evidencias)}
  </article>`;
}

function renderHome({ perfil, proyectos }) {
  const [first, last] = perfil.nombre.split(' ');
  return `<section class="panel home is-active" id="inicio" aria-labelledby="titulo-inicio">
    <div class="home__intro">
      <h1 id="titulo-inicio" tabindex="-1">${esc(first)}<br>${esc(last)}</h1>
      <p class="home__lead">${esc(perfil.resumen)}</p>
      <div class="home__actions">
        <a class="btn" href="#proyectos">Ver proyectos</a>
        <a class="btn btn--quiet" href="#contacto">Contacto</a>
      </div>
    </div>
    <div class="home__index">
      <h2>Carpeta de proyectos</h2>
      <ul>${proyectos
        .map(
          (project) =>
            `<li><a href="#proyectos/${esc(project.id)}">${esc(project.nombre)}</a><span>${project.evidencias.filter((item) => item.src).length} de ${project.evidencias.length} evidencias</span></li>`,
        )
        .join('')}</ul>
    </div>
  </section>`;
}

function renderProjects({ proyectos }) {
  return `<section class="panel explorer" id="proyectos" aria-labelledby="titulo-proyectos">
    <div class="explorer__list">
      <h2 id="titulo-proyectos" tabindex="-1">Proyectos</h2>
      <ul data-project-list>${proyectos
        .map(
          (project, index) =>
            `<li><a href="#proyectos/${esc(project.id)}" data-project="${esc(project.id)}"${index === 0 ? ' aria-current="true"' : ''}>${esc(project.nombre)}</a></li>`,
        )
        .join('')}</ul>
    </div>
    <div class="explorer__detail" tabindex="0" role="region" aria-label="Detalle del proyecto" data-scroll>
      ${proyectos.map(renderProject).join('')}
    </div>
  </section>`;
}

function renderAbout({ perfil, formacion, habilidades }) {
  const portrait = perfil.foto.src
    ? `<img src="${esc(perfil.foto.src)}" alt="${esc(perfil.foto.alt)}">`
    : '<span class="fill">Tu fotografía, vertical, de al menos 800 × 1000 px</span>';
  return `<section class="panel about" id="sobre-mi" aria-labelledby="titulo-sobre-mi" data-scroll>
    <div class="about__portrait">${portrait}</div>
    <div class="about__body">
      <h2 id="titulo-sobre-mi" tabindex="-1">Sobre mí</h2>
      <p class="about__bio">${text(perfil.sobreMi)}</p>
      <h3>Formación</h3>
      <ul class="plain">${formacion
        .map(
          (item) =>
            `<li><strong>${text(item.titulo)}</strong><br>${text(item.lugar)}<br>${text(item.periodo)}</li>`,
        )
        .join('')}</ul>
      <h3>Habilidades</h3>
      <dl class="facts">${habilidades
        .map(
          (group) =>
            `<div><dt>${esc(group.grupo)}</dt><dd>${group.lista.length ? esc(group.lista.join(', ')) : '<span class="fill">Por completar</span>'}</dd></div>`,
        )
        .join('')}</dl>
    </div>
  </section>`;
}

function renderContact({ contacto }) {
  const rows = contacto.medios.map((item) => {
    const value = item.url
      ? `<a href="${esc(item.url)}"${linkAttrs(item.url)}>${text(item.texto)}</a>`
      : text(item.texto);
    return `<div><dt>${esc(item.nombre)}</dt><dd>${value}</dd></div>`;
  });
  return `<section class="panel contact" id="contacto" aria-labelledby="titulo-contacto" data-scroll>
    <h2 id="titulo-contacto" tabindex="-1">${esc(contacto.invitacion)}</h2>
    <dl class="contact__list">${rows.join('')}</dl>
  </section>`;
}

const NAV = [
  ['inicio', 'Inicio'],
  ['proyectos', 'Proyectos'],
  ['sobre-mi', 'Sobre mí'],
  ['contacto', 'Contacto'],
];

export function renderScreen(data) {
  return `<div class="screen" id="screen">
  <div class="screen__glass">
    <nav class="path" aria-label="Ubicación actual"><a class="path__root" href="#inicio">melissa</a><span data-path></span></nav>
    <main class="panels" id="main">
      ${renderHome(data)}
      ${renderProjects(data)}
      ${renderAbout(data)}
      ${renderContact(data)}
    </main>
    <nav class="keys" aria-label="Secciones">
      ${NAV.map(
        ([id, label], index) =>
          `<a href="#${id}" data-nav="${id}"${index === 0 ? ' aria-current="page"' : ''}><kbd>${index + 1}</kbd>${label}</a>`,
      ).join('')}
    </nav>
  </div>
</div>`;
}
