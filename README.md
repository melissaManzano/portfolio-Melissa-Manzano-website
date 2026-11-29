# Portafolio de Melissa Manzano

Portafolio profesional con una computadora 3D cuya pantalla es un explorador de proyectos y evidencias.

Sitio publicado: <https://melissamanzano.github.io/portfolio-Melissa-Manzano-website/>

## Trabajar en tu computadora

Necesitas [Node.js](https://nodejs.org/) 20 o superior.

```bash
npm install     # solo la primera vez
npm run dev     # abre el sitio local y se actualiza al guardar
```

Antes de publicar, puedes comprobar la versión final con:

```bash
npm run build
npm run preview
```

## Actualizar tu información

Todo el contenido está en [content/portfolio.js](content/portfolio.js).

- `pendiente('...')` se muestra con un borde punteado. Sustitúyelo por tu dato real.
- Para añadir un proyecto, duplica un bloque de `proyectos` y dale un `id` único, sin espacios ni acentos.
- Cada proyecto tiene su propio enlace, por ejemplo `.../portfolio-Melissa-Manzano-website/#proyectos/vr-circuit`. Úsalo en tu CV.
- Tu CV está en `public/documentos/cv-melissa-manzano-luna.pdf`. Para actualizarlo, reemplaza ese archivo con el mismo nombre. Al publicar, su enlace cambia solo para que los navegadores descarguen la versión nueva en lugar de la guardada; lo mismo pasa con las imágenes de evidencia.

## Subir evidencias

1. Crea una carpeta con el `id` del proyecto: `public/evidencias/mi-proyecto/`.
2. Copia ahí tus archivos.
3. Agrégalos a `evidencias`, escribiendo la ruta sin `public/`:

```js
evidencias: [
  { tipo: 'imagen', titulo: 'Pantalla principal', src: 'evidencias/mi-proyecto/principal.png', alt: 'Qué se ve en la imagen' },
  { tipo: 'pdf', titulo: 'Reporte técnico', src: 'evidencias/mi-proyecto/reporte.pdf' },
  { tipo: 'video', titulo: 'Demostración', src: 'evidencias/mi-proyecto/demo.mp4' },
  { tipo: 'enlace', titulo: 'Repositorio', src: 'https://github.com/...' },
],
```

Recomendaciones:

- Revisa que tus evidencias no incluyan contraseñas, datos personales ni información confidencial: todo lo que subas será público.
- GitHub rechaza archivos de más de 100 MB. Para videos largos, súbelos a YouTube y agrégalos como `enlace`.
- Comprime las imágenes a un ancho de 1600 px como máximo para que el sitio cargue rápido.

## Publicar

Cada `git push` a la rama `main` publica el sitio automáticamente.

```bash
git add .
git commit -m "Agrega proyecto X"
git push
```

Puedes ver el avance en la pestaña **Actions** del repositorio.

**Configuración inicial, solo una vez:** en GitHub, entra a **Settings → Pages** y en **Source** elige **GitHub Actions**.

## Personalizar

| Quiero cambiar | Archivo |
| --- | --- |
| Colores y fuentes | [src/styles/tokens.css](src/styles/tokens.css) |
| Tamaño del monitor en la ventana (`MARGIN`) | [src/stage3d.js](src/stage3d.js) |
| Modelo 3D, luces y cámara | [src/stage3d.js](src/stage3d.js) |
| Estructura de cada sección | [src/render.js](src/render.js) |
| Estilos de la pantalla | [src/styles/screen.css](src/styles/screen.css) |

En pantallas pequeñas, o si el navegador no puede mostrar 3D, el contenido ocupa toda la ventana sin el monitor. Sin JavaScript, todo se muestra en una sola página.

## Créditos

La idea de una computadora 3D con una interfaz real dentro se inspiró en el [portafolio de Henry Heffernan](https://github.com/henryjeff/portfolio-website). El modelo y el código de este sitio se crearon desde cero.

Fuentes: [Pixelify Sans](https://fontsource.org/fonts/pixelify-sans) y [Atkinson Hyperlegible Mono](https://fontsource.org/fonts/atkinson-hyperlegible-mono), ambas con licencia SIL OFL.
