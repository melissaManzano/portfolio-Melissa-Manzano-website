import '@fontsource/pixelify-sans/latin-700.css';
import '@fontsource/atkinson-hyperlegible-mono/latin-400.css';
import '@fontsource/atkinson-hyperlegible-mono/latin-700.css';
import './styles/screen.css';

const root = document.documentElement;
const screen = document.getElementById('screen');
const panels = document.getElementById('main');
const pathLabel = screen.querySelector('[data-path]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const SECTIONS = ['inicio', 'proyectos', 'contacto'];

// ── Navegación por secciones ──────────────────────────────────────────────

function parseHash() {
  const [section, project] = location.hash.replace(/^#/, '').split('/');
  return { section: SECTIONS.includes(section) ? section : 'inicio', project };
}

function showProject(requestedId) {
  const links = [...screen.querySelectorAll('[data-project]')];
  const link = links.find((item) => item.dataset.project === requestedId) ?? links[0];
  links.forEach((item) => {
    if (item === link) item.setAttribute('aria-current', 'true');
    else item.removeAttribute('aria-current');
  });
  screen.querySelectorAll('.project').forEach((article) => {
    article.classList.toggle('is-active', article.id === `proyectos/${link.dataset.project}`);
  });
  screen.querySelector('.explorer__detail').scrollTop = 0;
  return link.dataset.project;
}

function route({ moveFocus = false } = {}) {
  const { section, project } = parseHash();
  screen.querySelectorAll('.panel').forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === section);
  });
  screen.querySelectorAll('[data-nav]').forEach((link) => {
    if (link.dataset.nav === section) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  let label = `/${section}`;
  if (section === 'proyectos') label += `/${showProject(project)}`;
  pathLabel.textContent = label;
  panels.scrollTop = 0;
  screen.querySelectorAll('[data-scroll]').forEach((area) => (area.scrollTop = 0));

  if (moveFocus) {
    const heading =
      section === 'proyectos' && project
        ? screen.querySelector('.project.is-active h3')
        : screen.querySelector(`#${section} [tabindex="-1"]`);
    heading?.focus({ preventScroll: true });
  }
}

addEventListener('hashchange', () => route({ moveFocus: true }));

addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey || document.querySelector('dialog[open]')) return;
  const index = Number(event.key) - 1;
  if (SECTIONS[index]) {
    location.hash = SECTIONS[index];
    return;
  }
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
  if (parseHash().section !== 'proyectos' || event.target.closest?.('[data-scroll]')) return;
  const links = [...screen.querySelectorAll('[data-project]')];
  const current = links.findIndex((link) => link.hasAttribute('aria-current'));
  const next = links[current + (event.key === 'ArrowDown' ? 1 : -1)];
  if (next) {
    event.preventDefault();
    location.hash = next.getAttribute('href').slice(1);
    next.focus();
  }
});

// ── Visor de imágenes ─────────────────────────────────────────────────────

// ── Rueda del mouse en el monitor 3D ──────────────────────────────────────
// Dentro de una escena 3D algunos navegadores no desplazan el contenido con la
// rueda, y sobre la pared o el marco no hay nada que desplazar. Aquí la rueda
// siempre mueve el contenido de la pantalla.

const canScroll = (el, dy) =>
  /(auto|scroll)/.test(getComputedStyle(el).overflowY) &&
  el.scrollHeight > el.clientHeight + 1 &&
  (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0);

function wheelTarget(start, dy) {
  for (let node = start; node && node !== screen; node = node.parentElement) {
    if (canScroll(node, dy)) return node;
  }
  const panel = screen.querySelector('.panel.is-active');
  const candidates = [panel?.querySelector('[data-scroll]'), panel, panels];
  return candidates.find((node) => node && canScroll(node, dy)) ?? null;
}

addEventListener(
  'wheel',
  (event) => {
    if (!root.classList.contains('stage-ready') || event.ctrlKey || document.querySelector('dialog[open]')) return;
    const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? innerHeight : 1;
    const dy = event.deltaY * unit;
    if (!dy) return;
    const target = wheelTarget(screen.contains(event.target) ? event.target : null, dy);
    event.preventDefault();
    if (target) target.scrollTop += dy;
  },
  { passive: false },
);

const viewer = document.getElementById('viewer');
screen.addEventListener('click', (event) => {
  const link = event.target.closest('[data-viewer]');
  if (!link) return;
  event.preventDefault();
  const source = link.querySelector('img');
  const image = viewer.querySelector('img');
  image.src = link.href;
  image.alt = source.alt;
  viewer.querySelector('p').textContent = link.dataset.caption;
  viewer.showModal();
});
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});

// ── Encendido de la pantalla ──────────────────────────────────────────────

function boot() {
  let alreadyBooted = false;
  try {
    alreadyBooted = sessionStorage.getItem('booted') === '1';
    sessionStorage.setItem('booted', '1');
  } catch {
    /* sin almacenamiento: se muestra el encendido */
  }
  if (alreadyBooted || location.hash || reducedMotion.matches) return;

  const projects = screen.querySelectorAll('[data-project]').length;
  const overlay = document.createElement('div');
  overlay.className = 'boot';
  overlay.setAttribute('aria-hidden', 'true');
  screen.querySelector('.screen__glass').append(overlay);

  const lines = ['melissa-os', 'montando /evidencias', `leyendo ${projects} carpetas de proyectos`, 'listo'];
  const timers = lines.map((line, index) =>
    setTimeout(() => {
      const row = document.createElement('p');
      row.textContent = line;
      overlay.append(row);
    }, 240 * index),
  );

  const finish = () => {
    timers.forEach(clearTimeout);
    overlay.remove();
    removeEventListener('pointerdown', finish);
    removeEventListener('keydown', finish);
  };
  timers.push(setTimeout(finish, 240 * lines.length + 260));
  addEventListener('pointerdown', finish, { once: true });
  addEventListener('keydown', finish, { once: true });
}

// ── Escena 3D, solo en pantallas donde cabe con buen tamaño ───────────────

const roomy = matchMedia('(min-width: 900px) and (min-height: 560px) and (min-aspect-ratio: 11/10)');
let stage = null;
let stageRequest = 0;

async function syncStage() {
  const request = ++stageRequest;
  if (!roomy.matches) {
    stage?.dispose();
    stage = null;
    root.classList.remove('wants-3d', 'stage-ready');
    return;
  }
  root.classList.add('wants-3d');
  if (stage) return;
  try {
    const { mountStage } = await import('./stage3d.js');
    if (request !== stageRequest) return;
    stage = await mountStage({ host: document.getElementById('stage'), screen, reducedMotion: reducedMotion.matches });
    root.classList.add('stage-ready');
  } catch (error) {
    console.warn('Sin escena 3D; se muestra la pantalla a tamaño completo.', error);
    root.classList.remove('wants-3d', 'stage-ready');
  }
}

route();
roomy.addEventListener('change', syncStage);
syncStage().finally(boot);
