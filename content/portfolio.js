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
    resumen: 'Estudiante de Ingeniería en TIC, en busca de residencia profesional.',
  },

  // Tipos de evidencia: 'imagen', 'pdf', 'video' y 'enlace'.
  // Si una evidencia todavía no tiene archivo, deja src en null y se marca como pendiente.
  // Para enlazar un proyecto desde tu CV usa su id, por ejemplo:
  // https://melissamanzano.github.io/portfolio-Melissa-Manzano-website/#proyectos/vr-circuit
  proyectos: [
    {
      id: 'vr-circuit',
      nombre: 'VR-Circuit',
      materia: 'Certamen InnovaTecNM 2026, categoría Industria Eléctrica y Electrónica. Finalista nacional.',
      periodo: '27 de mayo al 27 de noviembre de 2026',
      rol: pendiente('Tu rol en el equipo y lo que desarrollaste tú'),
      descripcion:
        'Investigación, fundamentación y desarrollo de una aplicación web en realidad virtual para enseñar y practicar circuitos electrónicos básicos e intermedios. Incluye un salón de clases virtual, un escenario en realidad aumentada, detección de errores con alertas, un catálogo de componentes (de resistencias y LED hasta Arduino UNO y ESP32) y Yarbiz, un asistente de inteligencia artificial que responde dudas por teclado o voz en tiempo real.',
      tecnologias: [],
      evidencias: [
        { tipo: 'imagen', titulo: 'Salón de clases virtual', src: null },
        { tipo: 'imagen', titulo: 'Escenario en realidad aumentada', src: null },
        { tipo: 'video', titulo: 'Demostración del asistente Yarbiz', src: null },
      ],
    },
    {
      id: 'med-metry',
      nombre: 'Med Metry',
      materia: 'Certamen InnovaTecNM 2025, etapa local, categoría Tecnologías para la Salud.',
      periodo: '27 de mayo de 2025',
      rol: pendiente('Tu rol en el equipo y lo que desarrollaste tú'),
      descripcion:
        'Aplicación móvil multiplataforma con dos versiones, una para pacientes y otra para médicos. Incluye un calendario con recordatorios, una calculadora de dosis de medicamentos para el médico, una base de datos de medicamentos con las operaciones de cada uno e inicio de sesión validado.',
      tecnologias: ['Moqups (maquetado de la interfaz)', 'MySQL', 'MySQL Workbench'],
      evidencias: [
        {
          tipo: 'imagen',
          titulo: 'Maquetado: versión para médicos',
          src: 'evidencias/med-metry/version-medico.png',
          alt: 'Cuatro pantallas de Med Metry para médicos: inicio de sesión, inicio, calculadora de dosis y perfil',
        },
        {
          tipo: 'imagen',
          titulo: 'Maquetado: versión para pacientes',
          src: 'evidencias/med-metry/version-paciente.png',
          alt: 'Cuatro pantallas de Med Metry para pacientes: inicio de sesión, inicio, calendario de citas y recordatorios',
        },
        {
          tipo: 'enlace',
          titulo: 'Maquetado completo en Moqups (17 pantallas)',
          src: 'https://app.moqups.com/1R5j7lmaSjAU4Cd2RpJS2plxLDvFnLu5/view/page/ad64222d5',
        },
      ],
    },
    {
      id: 'portafolio-web',
      nombre: 'Este portafolio',
      materia: 'Proyecto personal de trabajo',
      periodo: '2026',
      rol:'Desarrollo de una página web para registro de evidencias de proyectos y trabajos',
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
  ],

  contacto: {
    invitacion: '¿Tienes una vacante de residencia profesional? Hablemos.',
    medios: [
      { nombre: 'GitHub', texto: 'melissaManzano', url: 'https://github.com/melissaManzano' },
      { nombre: 'Correo', texto: 'melissamanzanoluna17@gmail.com', url: 'mailto:melissamanzanoluna17@gmail.com' },
      { nombre: 'LinkedIn', texto: 'melissa Manzano', url: 'https://www.linkedin.com/in/melissa-manzano-luna-465b10301/' },
      // El PDF está en public/documentos/. Para actualizarlo, reemplaza ese archivo con el mismo nombre.
      { nombre: 'Currículum', texto: 'Ver CV (PDF)', url: 'documentos/cv-melissa-manzano-luna.pdf' },
    ],
  },
};
