// ─────────────────────────────────────────────────────────────────────────
//  CONTENIDO DEL PORTAFOLIO: este es el único archivo que necesitas editar
//  para actualizar tu información.
//
//  Cómo funciona:
//  - Un texto normal se publica tal cual.
//  - pendiente('...') se muestra con borde punteado para marcar lo que falta.
//    Sustitúyelo por tu dato real cuando lo tengas.
//  - Los archivos de evidencia van en  public/evidencias/<id-del-proyecto>/
//    y aquí se escriben sin "public/":  'evidencias/mi-proyecto/captura.png'
// ─────────────────────────────────────────────────────────────────────────

const pendiente = (texto) => ({ pendiente: texto });

export default {
  perfil: {
    nombre: 'Melissa Manzano',
    resumen: 'Estudiante de Ingeniería en TIC, en busca de prácticas profesionales.',
    sobreMi: pendiente(
      'Dos o tres frases sobre ti: qué te interesa de las TIC y qué buscas en tus prácticas.',
    ),
    foto: {
      src: null, // ejemplo: 'evidencias/perfil/melissa.jpg'
      alt: 'Fotografía de Melissa Manzano',
    },
  },

  // Tipos de evidencia: 'imagen', 'pdf', 'video' y 'enlace'.
  // Si una evidencia todavía no tiene archivo, deja src en null y se marca como pendiente.
  proyectos: [
    {
      id: 'portafolio-web',
      nombre: 'Este portafolio',
      materia: 'Proyecto personal',
      periodo: '2026',
      rol: pendiente('Tu rol y lo que hiciste tú en este proyecto'),
      descripcion:
        'Sitio con una computadora 3D que abre un explorador de proyectos. El contenido se genera desde un solo archivo y se publica en GitHub Pages.',
      tecnologias: ['Three.js', 'Vite', 'JavaScript', 'GitHub Actions'],
      evidencias: [
        {
          tipo: 'imagen',
          titulo: 'Pantalla de inicio',
          src: 'evidencias/portafolio-web/inicio.png',
          alt: 'Monitor 3D de color marfil mostrando la pantalla de inicio del portafolio',
        },
        {
          tipo: 'enlace',
          titulo: 'Código en GitHub',
          src: 'https://github.com/melissaManzano/portfolio-Melissa-Manzano-website',
        },
      ],
    },

    // Plantillas: duplica un bloque por cada proyecto real y borra estos dos cuando ya no los necesites.
    {
      id: 'proyecto-ejemplo-a',
      nombre: 'Proyecto de ejemplo A',
      ejemplo: true,
      materia: pendiente('Materia o contexto'),
      periodo: pendiente('Semestre o año'),
      rol: pendiente('Tu rol en el equipo'),
      descripcion: pendiente('Qué problema resolvía el proyecto y qué lograste.'),
      tecnologias: [],
      evidencias: [
        { tipo: 'imagen', titulo: 'Captura de pantalla', src: null },
        { tipo: 'pdf', titulo: 'Reporte técnico', src: null },
        { tipo: 'enlace', titulo: 'Repositorio', src: null },
      ],
    },
    {
      id: 'proyecto-ejemplo-b',
      nombre: 'Proyecto de ejemplo B',
      ejemplo: true,
      materia: pendiente('Materia o contexto'),
      periodo: pendiente('Semestre o año'),
      rol: pendiente('Tu rol en el equipo'),
      descripcion: pendiente('Qué problema resolvía el proyecto y qué lograste.'),
      tecnologias: [],
      evidencias: [
        { tipo: 'video', titulo: 'Demostración en video', src: null },
        { tipo: 'pdf', titulo: 'Diagrama o documentación', src: null },
      ],
    },
  ],

  formacion: [
    {
      titulo: 'Ingeniería en TIC',
      lugar: pendiente('Nombre de tu universidad'),
      periodo: pendiente('Año de inicio y de egreso previsto'),
    },
  ],

  // Agrupa tus habilidades como prefieras; una lista vacía se marca como pendiente.
  habilidades: [
    { grupo: 'Programación', lista: [] },
    { grupo: 'Redes e infraestructura', lista: [] },
    { grupo: 'Bases de datos', lista: [] },
  ],

  contacto: {
    invitacion: '¿Tienes una vacante de prácticas? Hablemos.',
    medios: [
      { nombre: 'GitHub', texto: 'melissaManzano', url: 'https://github.com/melissaManzano' },
      { nombre: 'Correo', texto: pendiente('El correo que quieras publicar'), url: null },
      { nombre: 'LinkedIn', texto: pendiente('Tu perfil de LinkedIn'), url: null },
      { nombre: 'Currículum', texto: pendiente('Tu CV en PDF'), url: null },
    ],
  },
};
