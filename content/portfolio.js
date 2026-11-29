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
      id: 'laboratorio-vr',
      nombre: 'Laboratorio VR de clasificación geométrica',
      materia: 'Desarrollo de Ambientes Virtuales, práctica 3.2 Interacción virtual.',
      periodo: 'Noviembre de 2026',
      rol: 'Proyecto individual: diseño, desarrollo y publicación.',
      descripcion:
        'Aplicación web de realidad virtual inmersiva para Meta Quest 3. Veinte figuras de cuatro clases están repartidas sobre cuatro mesas; con seguimiento de manos y gesto de pinza, el usuario las toma y las clasifica en cuatro recipientes. La gravedad, los rebotes, la fricción y las colisiones las calcula un motor de física, no son animaciones.',
      tecnologias: [
        'Three.js',
        'WebXR (seguimiento de manos en Meta Quest 3)',
        'cannon-es (motor de física)',
        'JavaScript (módulos ES)',
        'Bootstrap 5',
        'HTML5 y CSS3',
      ],
      evidencias: [
        {
          tipo: 'imagen',
          titulo: 'Las cuatro mesas, las 20 figuras y el marcador',
          src: 'evidencias/laboratorio-vr/vista-general.png',
          alt: 'Escena de realidad virtual con cuatro mesas de figuras geométricas, cuatro recipientes de colores y un panel con aciertos, tiempo, intentos, errores y precisión',
        },
        {
          tipo: 'imagen',
          titulo: 'Una figura clasificada correctamente',
          src: 'evidencias/laboratorio-vr/clasificacion.png',
          alt: 'Recipiente de cubos iluminado en verde con el contador en 1 de 5 tras recibir una figura correcta',
        },
        { tipo: 'enlace', titulo: 'Sitio publicado (la experiencia completa requiere Meta Quest 3)', src: 'https://melissamanzano.github.io/interaccion-vr-lab/' },
        { tipo: 'enlace', titulo: 'Código en GitHub', src: 'https://github.com/melissaManzano/interaccion-vr-lab' },
      ],
    },
    {
      id: 'stereovision-studio',
      nombre: 'StereoVision Studio 3D',
      materia: 'Desarrollo de Ambientes Virtuales.',
      periodo: 'Noviembre de 2026',
      rol: 'Proyecto individual: diseño, desarrollo y publicación.',
      descripcion:
        'Aplicación web para importar, calibrar y visualizar imágenes anaglifo rojo-cian, imágenes y videos estereoscópicos Side-by-Side, con modo VR para gafas tipo Cardboard y un editor estéreo para alinear, recortar y exportar pares de fotografías 3D. El procesamiento de imagen (detección de rasgos, RANSAC, histogramas) está escrito desde cero y los archivos nunca salen del equipo.',
      tecnologias: ['Three.js', 'Web Workers', 'JavaScript (módulos ES)', 'HTML y CSS'],
      evidencias: [
        {
          tipo: 'imagen',
          titulo: 'Módulo de anaglifo con sus ajustes',
          src: 'evidencias/stereovision-studio/anaglifo.jpg',
          alt: 'StereoVision Studio 3D mostrando una imagen anaglifo de figuras 3D, con los datos del archivo a la izquierda y los controles de zoom, brillo y contraste a la derecha',
        },
        {
          tipo: 'imagen',
          titulo: 'Imagen Side-by-Side separada en ojo izquierdo y derecho',
          src: 'evidencias/stereovision-studio/imagen-sbs.jpg',
          alt: 'Imagen estereoscópica dividida en vista del ojo izquierdo y del derecho, con ajustes de desplazamiento, alineación, escala y corrección de lente Cardboard',
        },
        { tipo: 'enlace', titulo: 'Sitio publicado', src: 'https://melissamanzano.github.io/StereoVision-Studio-3D/' },
        { tipo: 'enlace', titulo: 'Código en GitHub', src: 'https://github.com/melissaManzano/StereoVision-Studio-3D' },
      ],
    },
    {
      id: 'agente-investigador',
      nombre: 'Agente investigador con IA',
      materia: 'Inteligencia Artificial aplicada a las TIC, práctica 2.2.',
      periodo: 'Octubre de 2026',
      rol: 'Proyecto individual: diseño, desarrollo y publicación.',
      descripcion:
        'Agente que investiga en la web y genera reportes estructurados a partir de varias fuentes: plan, hallazgos, tabla comparativa, coincidencias y diferencias, tendencias y conclusiones. Responde sobre tecnologías de la información y sobre trámites del Tecnológico de Pachuca, prioriza fuentes oficiales, muestra el progreso en tiempo real y permite descargar el reporte en PDF.',
      tecnologias: ['Python', 'Flask', 'API de OpenAI (Responses API con búsqueda web)', 'JavaScript', 'Vercel'],
      evidencias: [
        {
          tipo: 'imagen',
          titulo: 'Pantalla para iniciar una investigación',
          src: 'evidencias/agente-investigador/inicio.jpg',
          alt: 'Agente Investigador con un campo para escribir la pregunta, ejemplos sugeridos y el botón Iniciar investigación',
        },
        { tipo: 'enlace', titulo: 'Sitio publicado', src: 'https://agente-investigador-tic-melissa-2301.vercel.app/' },
        { tipo: 'enlace', titulo: 'Código en GitHub', src: 'https://github.com/melissaManzano/-agente-investigador-tic' },
      ],
    },
    {
      id: 'agente-documental',
      nombre: 'Archivo TIC IA: agente documental',
      materia: 'Inteligencia Artificial aplicada a las TIC, práctica 2.3.',
      periodo: 'Octubre de 2026',
      rol: 'Proyecto individual: diseño, desarrollo y publicación.',
      descripcion:
        'Continuación del agente investigador: en lugar de buscar en internet, responde a partir de documentos propios guardados en una carpeta autorizada de Google Drive. Sincroniza e indexa los archivos con búsqueda semántica (RAG), genera un resumen y preguntas sugeridas de cada documento, rechaza las preguntas ajenas a ellos y cita las fuentes de cada respuesta.',
      tecnologias: [
        'Python',
        'FastAPI',
        'API de OpenAI (Responses API, Vector Stores y File Search)',
        'Google Drive API con OAuth',
        'Vercel',
      ],
      evidencias: [
        {
          tipo: 'imagen',
          titulo: 'Base documental y consulta al agente',
          src: 'evidencias/agente-documental/inicio.jpg',
          alt: 'Archivo TIC IA con el panel de base documental de Google Drive y el formulario para consultar al agente con búsqueda RAG',
        },
        { tipo: 'enlace', titulo: 'Sitio publicado', src: 'https://agente-documental-tic-nine.vercel.app/' },
        { tipo: 'enlace', titulo: 'Código en GitHub', src: 'https://github.com/melissaManzano/agente-documental-tic' },
      ],
    },
    {
      id: 'webapp-automatizacion-ia',
      nombre: 'Web app para automatización con IA',
      materia: 'Inteligencia Artificial aplicada a las TIC, práctica 3.4.',
      periodo: 'Noviembre de 2026',
      rol: 'Proyecto individual: diseño, desarrollo y publicación.',
      descripcion:
        'Aplicación web que envía una consulta académica a un flujo automatizado en n8n Cloud. El flujo valida los datos, consulta OpenAI por una de dos rutas (nodo nativo o petición HTTP a la Responses API) y devuelve una respuesta unificada que la página muestra sin recargar, con validación de campos, límite de tiempo y manejo de errores.',
      tecnologias: ['HTML5 y CSS3', 'Bootstrap 5', 'JavaScript (módulos ES)', 'n8n Cloud (webhook)', 'API de OpenAI'],
      evidencias: [
        {
          tipo: 'imagen',
          titulo: 'Formulario de consulta',
          src: 'evidencias/webapp-automatizacion-ia/formulario.jpg',
          alt: 'Formulario Nueva consulta con tema, nivel, pregunta y la elección entre integración con el nodo OpenAI o con petición HTTP',
        },
        { tipo: 'enlace', titulo: 'Sitio publicado', src: 'https://melissamanzano.github.io/webapp-automatizacion-ia/' },
        { tipo: 'enlace', titulo: 'Código en GitHub', src: 'https://github.com/melissaManzano/webapp-automatizacion-ia' },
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
