import * as THREE from 'three';
import { CSS3DObject, CSS3DRenderer } from 'three/addons/renderers/CSS3DRenderer.js';

// Medidas en unidades de escena. La pantalla es ancha para aprovechar las ventanas actuales.
const SCREEN = { w: 1.72, h: 1 };
const BEZEL = { side: 0.052, top: 0.052, chin: 0.098 };
const CASE = {
  w: SCREEN.w + BEZEL.side * 2,
  h: SCREEN.h + BEZEL.top + BEZEL.chin,
  y: (BEZEL.top - BEZEL.chin) / 2,
  front: 0.018,
};
// Margen mínimo alrededor del monitor. Valores pequeños = pantalla más grande.
const MARGIN = { x: 0.04, y: 0.032 };
const FOV = 26;
const INTRO_MS = 1500;

function token(name) {
  return new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
}

function roundedRect(path, w, h, r, centerY = 0) {
  const x = -w / 2;
  const y = centerY - h / 2;
  path.moveTo(x + r, y);
  path.lineTo(x + w - r, y);
  path.quadraticCurveTo(x + w, y, x + w, y + r);
  path.lineTo(x + w, y + h - r);
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  path.lineTo(x + r, y + h);
  path.quadraticCurveTo(x, y + h, x, y + h - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
  return path;
}

function shadowed(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

async function chinLabel(name) {
  await document.fonts.load('700 40px "Pixelify Sans"').catch(() => {});
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 96;
  const context = canvas.getContext('2d');
  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-case-ink').trim();
  context.font = '700 60px "Pixelify Sans", monospace';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(name, 512, 50);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

async function buildMonitor() {
  const monitor = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: token('--color-case'), roughness: 0.68 });
  const shellDark = new THREE.MeshStandardMaterial({ color: token('--color-case-shade'), roughness: 0.78 });
  const recess = new THREE.MeshStandardMaterial({ color: token('--color-recess'), roughness: 0.9 });

  // Marco frontal con el hueco de la pantalla.
  const faceShape = roundedRect(new THREE.Shape(), CASE.w, CASE.h, 0.05);
  faceShape.holes.push(roundedRect(new THREE.Path(), SCREEN.w + 0.006, SCREEN.h + 0.006, 0.016, -CASE.y));
  const faceGeometry = new THREE.ExtrudeGeometry(faceShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.008,
    bevelSegments: 4,
    curveSegments: 12,
  });
  const face = shadowed(new THREE.Mesh(faceGeometry, shell));
  face.position.set(0, CASE.y, CASE.front - 0.112);
  monitor.add(face);

  const back = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN.w + 0.02, SCREEN.h + 0.02), recess);
  back.position.z = -0.02;
  monitor.add(back);

  // Carcasa trasera, se ve durante el acercamiento inicial.
  const rearGeometry = new THREE.CylinderGeometry(0.72, 1, 0.62, 4, 1);
  rearGeometry.rotateY(Math.PI / 4);
  rearGeometry.rotateX(-Math.PI / 2);
  rearGeometry.scale(CASE.w * 0.66, CASE.h * 0.66, 1);
  const rear = shadowed(new THREE.Mesh(rearGeometry, shell));
  rear.material = shell.clone();
  rear.material.flatShading = true;
  rear.position.set(0, CASE.y, -0.42);
  monitor.add(rear);

  // Cuello y base.
  const neck = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.13, 32), shellDark));
  const bottom = CASE.y - CASE.h / 2;
  neck.position.set(0, bottom - 0.05, -0.28);
  monitor.add(neck);
  const foot = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.48, 0.035, 48), shell));
  foot.scale.z = 0.74;
  foot.position.set(0, bottom - 0.12, -0.28);
  monitor.add(foot);

  // Detalles del marco inferior.
  const chinY = -SCREEN.h / 2 - BEZEL.chin / 2;
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.6, 0.056),
    new THREE.MeshBasicMaterial({ map: await chinLabel('melissa manzano'), transparent: true }),
  );
  label.position.set(0, chinY, CASE.front + 0.0015);
  monitor.add(label);

  const led = new THREE.Mesh(
    new THREE.CircleGeometry(0.0085, 20),
    new THREE.MeshBasicMaterial({ color: token('--color-led') }),
  );
  led.position.set(CASE.w / 2 - 0.09, chinY, CASE.front + 0.0015);
  monitor.add(led);

  return { monitor, floorY: bottom - 0.1375 };
}

export async function mountStage({ host, screen, reducedMotion }) {
  const scene = new THREE.Scene();
  scene.background = token('--color-wall');

  const gl = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  gl.toneMapping = THREE.NoToneMapping;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = THREE.VSMShadowMap;
  gl.domElement.className = 'stage__canvas';
  gl.domElement.setAttribute('aria-hidden', 'true');
  host.prepend(gl.domElement);

  const css = new CSS3DRenderer();
  css.domElement.className = 'stage__css';
  host.append(css.domElement);

  const { monitor, floorY } = await buildMonitor();
  scene.add(monitor);

  // Pared y escritorio: lo justo para dar contexto, sin construir una habitación.
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 8),
    new THREE.MeshStandardMaterial({ color: token('--color-wall'), roughness: 1 }),
  );
  wall.position.z = -1.05;
  wall.receiveShadow = true;
  scene.add(wall);

  const desk = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 5),
    new THREE.MeshStandardMaterial({ color: token('--color-desk'), roughness: 0.85 }),
  );
  desk.rotation.x = -Math.PI / 2;
  desk.position.set(0, floorY, 1.45);
  desk.receiveShadow = true;
  scene.add(desk);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e0d0, 2.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.25);
  sun.position.set(-1.8, 2.6, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 9;
  sun.shadow.blurSamples = 20;
  sun.shadow.intensity = 0.55;
  sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.2, bottom: -2.2, near: 0.5, far: 9 });
  scene.add(sun);

  // La pantalla es HTML real colocado en el plano del monitor.
  const screenObject = new CSS3DObject(screen);
  screen.style.userSelect = 'text';
  scene.add(screenObject);

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);
  const rest = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const pointer = { x: 0, y: 0 };
  const offset = { x: 0, y: 0 };
  let frame = 0;
  let introStart = reducedMotion ? 0 : performance.now();
  let disposed = false;

  function layout() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    const pixelsPerUnit = Math.min(height / (CASE.h + MARGIN.y * 2), width / (CASE.w + MARGIN.x * 2));

    // El tamaño en píxeles coincide con el tamaño real en pantalla: el texto se mantiene nítido.
    const pixelWidth = Math.round((SCREEN.w * pixelsPerUnit) / 2) * 2;
    const pixelHeight = Math.round((SCREEN.h * pixelsPerUnit) / 2) * 2;
    screen.style.width = `${pixelWidth}px`;
    screen.style.height = `${pixelHeight}px`;
    screenObject.scale.setScalar(SCREEN.w / pixelWidth);

    const distance = height / (2 * pixelsPerUnit * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
    const centerY = Math.round((CASE.y - 0.008) * pixelsPerUnit) / pixelsPerUnit;
    rest.set(0, centerY, distance);
    focus.set(0, centerY, 0);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    gl.setSize(width, height);
    css.setSize(width, height);
  }

  const easeOut = (t) => 1 - (1 - t) ** 4;

  function tick(now) {
    frame = 0;
    if (disposed) return;

    const progress = introStart ? Math.min((now - introStart) / INTRO_MS, 1) : 1;
    const eased = easeOut(progress);
    offset.x += (pointer.x - offset.x) * 0.07;
    offset.y += (pointer.y - offset.y) * 0.07;
    if (Math.abs(pointer.x - offset.x) < 0.0004) offset.x = pointer.x;
    if (Math.abs(pointer.y - offset.y) < 0.0004) offset.y = pointer.y;

    camera.position.set(
      rest.x + (1 - eased) * -1.5 + offset.x,
      rest.y + (1 - eased) * 0.55 + offset.y,
      rest.z + (1 - eased) * 1.9,
    );
    camera.lookAt(rest.x, rest.y, 0);
    gl.render(scene, camera);
    css.render(scene, camera);

    if (progress === 1) introStart = 0;
    if (progress < 1 || offset.x !== pointer.x || offset.y !== pointer.y) request();
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  // Movimiento suave solo fuera de la pantalla; sobre ella la vista queda fija para leer.
  function onPointerMove(event) {
    if (reducedMotion) return;
    const overScreen = event.target.closest?.('#screen');
    pointer.x = overScreen ? 0 : (event.clientX / innerWidth - 0.5) * 0.14;
    pointer.y = overScreen ? 0 : (0.5 - event.clientY / innerHeight) * 0.08;
    request();
  }

  function onResize() {
    layout();
    request();
  }

  addEventListener('pointermove', onPointerMove, { passive: true });
  addEventListener('resize', onResize);
  layout();
  if (introStart) {
    // El primer render compila los shaders; el acercamiento empieza cuando ya terminó.
    camera.position.set(rest.x - 1.5, rest.y + 0.55, rest.z + 1.9);
    camera.lookAt(rest.x, rest.y, 0);
    gl.render(scene, camera);
    css.render(scene, camera);
    introStart = performance.now();
  }
  request();

  return {
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', onPointerMove);
      removeEventListener('resize', onResize);
      scene.remove(screenObject);
      host.append(screen);
      screen.removeAttribute('style');
      gl.domElement.remove();
      css.domElement.remove();
      gl.dispose();
    },
  };
}
