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
      rol: 'Investigación y fundamentación del proyecto. En el desarrollo, implementación de los componentes básicos.',
      descripcion:
        'Investigación, fundamentación y desarrollo de una aplicación web en realidad virtual para enseñar y practicar circuitos electrónicos básicos e intermedios. Incluye un salón de clases virtual, un escenario en realidad aumentada, detección de errores con alertas, un catálogo de componentes (de resistencias y LED hasta Arduino UNO y ESP32) y Yarbiz, un asistente de inteligencia artificial que responde dudas por teclado o voz en tiempo real.',
      tecnologias: [
        'Three.js',
        'WebXR (realidad virtual y aumentada)',
        'JavaScript',
        'API de Gemini (inteligencia artificial del asistente Yarbiz)',
        'Web Speech API (voz del asistente)',
        'Vercel',
      ],
      evidencias: [
        {
          tipo: 'imagen',
          titulo: 'La plataforma en las etapas local, regional y nacional',
          src: 'evidencias/vr-circuit/evolucion-plataforma.jpg',
          alt: 'Tres capturas de VR-Circuit: en la etapa local, un protoboard con LED en un salón virtual; en la regional se suman multímetros de corriente y voltaje; en la nacional, un editor de código de Arduino, el modo de edición de componentes y el asistente Yarbiz',
        },
        {
          tipo: 'imagen',
          titulo: 'El equipo en las tres etapas de InnovaTecNM 2026',
          src: 'evidencias/vr-circuit/equipo-etapas.jpg',
          alt: 'El equipo de VR-Circuit en el Tecnológico de Pachuca, con el pase al nacional de la Región 5 y en su stand de la etapa nacional con los visores de realidad virtual',
        },
        {
          tipo: 'enlace',
          titulo: 'Plataforma web (se usa con un visor de realidad virtual)',
          src: 'https://vr-circuit-uri.vercel.app/',
        },
      ],
    },
    {
      id: 'med-metry',
      nombre: 'Med Metry',
      materia: 'Certamen InnovaTecNM 2025, etapa local, categoría Tecnologías para la Salud.',
      periodo: '27 de mayo de 2025',
      rol: 'Diseño del maquetado, fundamentación, investigación y desarrollo.',
      descripcion:
        'Aplicación móvil multiplataforma con dos versiones, una para pacientes y otra para médicos. Incluye un calendario con recordatorios, una calculadora de dosis de medicamentos para el médico, una base de datos de medicamentos con las operaciones de cada uno e inicio de sesión validado.',
      tecnologias: [
        'Flutter',
        'Dart',
        'Firebase (Authentication, Firestore, Storage)',
        'Riverpod',
        'go_router',
        'Moqups (maquetado de la interfaz)',
        'MySQL Workbench (modelo de datos)',
      ],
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
