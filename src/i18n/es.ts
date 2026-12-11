/**
 * Textos del sitio en español. Para cambiar un texto, editalo acá
 * (y su equivalente en en.ts). No hace falta tocar los componentes.
 */
const es = {
  meta: {
    title: 'Mariela Peralta · Desarrolladora orientada a datos',
    description:
      'Portfolio de Mariela (Azu) Peralta: modelado de datos, SQL, Python, Java y React. Trabajo en el Ministerio de Economía de la Provincia de Buenos Aires.',
  },
  nav: {
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Skills',
    learning: 'Aprendiendo',
    contact: 'Contacto',
    switchLabel: 'Read in English',
    skip: 'Saltar al contenido',
  },
  hero: {
    hello: 'Hola, soy',
    role: 'Desarrolladora orientada a datos',
    tagline: 'Modelado de datos, SQL, Python, Java y React. Hoy diseño un modelo de datos para los sueldos del sector público de la Provincia de Buenos Aires.',
    ctaProjects: 'Ver proyectos',
    ctaCv: 'Descargar CV',
    ctaContact: 'Contacto',
  },
  about: {
    title: 'Sobre mí',
    paragraphs: [
      'Soy Mariela, pero me dicen Azu. Me gusta ordenar la información: decidir cómo se guarda, qué estructura tiene que seguir, controlar que sea correcta y después analizarla. Eso es lo que hago en el Ministerio de Economía de la Provincia de Buenos Aires, donde trabajo desde octubre de 2025.',
      'Estudio la Tecnicatura Universitaria en Programación Informática y la Licenciatura en Informática en la Universidad Nacional de Quilmes (UNQ). Ahí hice proyectos con Java, React y programación funcional, y antes cursé desarrollo web full stack en Acámica.',
      'Busco seguir creciendo donde los datos y el desarrollo van juntos: modelado, backend y análisis.',
    ],
    languages: 'Español nativo · Inglés intermedio alto (B2)',
  },
  experience: {
    title: 'Experiencia',
    job: {
      role: 'Analista de datos · Modelado e integración de datos de haberes',
      org: 'Ministerio de Economía de la Provincia de Buenos Aires',
      unit: 'Unidad de Coordinación de los Subsistemas de la Ley de Administración Financiera',
      dates: 'Octubre 2025 – actualidad',
      bullets: [
        'Diseñé y documenté un modelo de datos estándar para las liquidaciones de haberes del sector público provincial: 5 bloques, clave compuesta, 10 reglas de integridad y tablas de referencia codificadas. Está en desarrollo y va por la versión 4.1, documentada con manual técnico y wiki en GitLab. Lo estoy estabilizando junto con 3 organismos piloto.',
        'Desarrollé en Python y pandas un pipeline configurable por organismo, con pruebas de regresión, que genera las plantas valorizadas del sistema presupuestario. Lo validé con diferencia cero en 52 plantas, después de descubrir y codificar una regla de negocio que no estaba documentada.',
        'Optimicé un ETL que cruza 3 fuentes y más de un millón de registros por mes: pasó de no terminar a correr en menos de 2 minutos.',
        'Reconcilié el archivo mensual de estadística laboral generado desde el modelo: 52 de 55 conceptos coinciden al centavo, y cada diferencia se convirtió en un cambio del modelo.',
        'En curso: automatización del control de cargos para Presupuesto y una tabla maestra de conceptos común a varios sistemas liquidadores, diseñada a partir de 816 reglas analizadas.',
      ],
      ai: 'Escribo el código con asistencia de IA (Claude Code): yo defino qué construir, oriento la solución y reviso el resultado. El diseño del modelo, las reglas de negocio y la validación son míos.',
    },
    education: [
      { what: 'Licenciatura en Informática', where: 'Universidad Nacional de Quilmes (UNQ)', when: 'En curso' },
      { what: 'Tecnicatura Universitaria en Programación Informática', where: 'Universidad Nacional de Quilmes (UNQ)', when: 'En curso' },
      { what: 'Desarrollo web full stack', where: 'Acámica', when: '2019 – 2020' },
    ],
    educationTitle: 'Estudios',
  },
  projects: {
    title: 'Proyectos',
    intro: 'Mi trabajo en el Ministerio y los proyectos que mejor muestran cómo programo.',
    viewMore: 'Ver proyecto',
    items: {
      ministerio: {
        kicker: 'Trabajo · Ministerio de Economía PBA',
        title: 'Modelo de datos de haberes',
        summary: 'Un modelo común para que unos 50 organismos reporten sus sueldos de la misma forma.',
        headline: 'Un modelo de datos común para los sueldos del sector público provincial',
        body: [
          'Todos los organismos de la Provincia reportan la liquidación de sueldos al Ministerio de Economía, pero cada uno lo hace a su manera. Eso obliga a resolver a mano muchas tareas que podrían ser automáticas.',
          'Mi trabajo es diseñar un modelo de datos lo bastante robusto como para que todos se adapten a él. Con eso se pueden automatizar unos 5 procesos repetitivos, y se gana trazabilidad y transparencia sobre el gasto en sueldos.',
          'El modelo va por la versión 4.1 y lo estamos estabilizando con 3 organismos piloto. Cuando esté estable, deberían sumarse alrededor de 50. Explico las decisiones de diseño a Tesorería, Contaduría y Economía Laboral.',
        ],
        note: 'Por confidencialidad, no muestro datos ni capturas de los sistemas internos.',
      },
      'palabras-encadenadas': {
        kicker: 'UNQ · Interfaces de Usuario',
        title: 'Palabras Encadenadas',
        summary: 'Juego web donde cada palabra empieza con la última letra de la anterior.',
        headline: 'Un juego de palabras encadenadas en el navegador',
        body: [
          'Trabajo final de Interfaces de Usuario en la UNQ. Es un juego web en el que cada palabra tiene que empezar con la última letra de la anterior.',
          'Está hecho con React 19 y Vite. Cada palabra se valida contra un diccionario a través de una API que nos dio la cátedra. Usa ESLint para mantener el código prolijo, y el README explica cómo correrlo.',
        ],
        note: '',
      },
      'api-productos': {
        kicker: 'Full stack · Java y React',
        title: 'API de productos',
        summary: 'API REST en Spring Boot con PostgreSQL, y un listado en React que la consume.',
        headline: 'Una API REST de productos con su front en React',
        body: [
          'El backend es una API REST hecha con Java, Spring Boot e Hibernate, con los datos guardados en PostgreSQL. Permite crear, listar, editar y borrar productos.',
          'El front es una aplicación en React que consume esa API y muestra el listado de productos.',
        ],
        note: '',
      },
      poo2: {
        kicker: 'UNQ · Programación con Objetos II',
        title: 'Patrones de diseño en Java',
        summary: 'Diseño orientado a objetos con patrones y 95% de cobertura de tests.',
        headline: 'Diseño orientado a objetos con patrones y tests',
        body: [
          'Los trabajos prácticos de Programación con Objetos II en la UNQ, en Java. La materia se centra en aplicar patrones de diseño para modelar dominios con objetos.',
          'El trabajo final tenía que llegar al 95% de cobertura con tests en JUnit.',
        ],
        note: '',
      },
      'confirmacion-de-asistencia': {
        kicker: 'Proyecto personal',
        title: 'Confirmación de asistencia',
        summary: 'Invitación web para un evento real. La usaron 55 invitados.',
        headline: 'Una invitación web con confirmación de asistencia',
        body: [
          'Invitación web con confirmación de asistencia para un evento real: React y Vite, con las respuestas guardadas en Google Sheets. La usaron 55 invitados.',
          'Se publicó en GitHub Pages. El repo original es privado porque tiene datos personales de los invitados.',
        ],
        note: 'Estoy armando una demo con datos inventados.',
      },
    },
  },
  project: {
    back: 'Volver al inicio',
    techs: 'Tecnologías',
    code: 'Código',
    demo: 'Ver demo',
    noLinks: 'Sin código público.',
  },
  skills: {
    title: 'Skills',
    groups: [
      {
        name: 'Datos',
        items: ['Modelado de datos', 'SQL', 'Oracle', 'PostgreSQL', 'Python', 'pandas', 'Jupyter', 'Apache Superset'],
        context: 'Lo que uso todos los días en el Ministerio.',
      },
      {
        name: 'Backend',
        items: ['Java', 'Spring Boot', 'Hibernate', 'APIs REST', 'Patrones de diseño', 'JUnit'],
        context: 'En la API de productos y en Programación con Objetos II.',
      },
      {
        name: 'Frontend',
        items: ['React', 'Vite', 'JavaScript', 'HTML y CSS', 'Astro'],
        context: 'En Palabras Encadenadas, la invitación web y este sitio.',
      },
      {
        name: 'Herramientas',
        items: ['Git', 'GitHub', 'GitLab', 'GitHub Actions', 'Claude Code'],
        context: 'Control de versiones, documentación y desarrollo con IA.',
      },
    ],
  },
  learning: {
    title: 'Aprendiendo ahora',
    items: [
      {
        icon: 'chart',
        title: 'Tableros en Apache Superset',
        date: 'Diciembre 2026',
        text: 'Hoy uso Superset para consultas. El próximo paso es armar tableros que muestren los datos del modelo de forma clara.',
      },
      {
        icon: 'code',
        title: 'TypeScript',
        date: 'Diciembre 2026',
        text: 'Para sumar tipos a mis proyectos en React y encontrar errores antes de correr el código.',
      },
      {
        icon: 'rocket',
        title: 'Deploy automático con GitHub Actions',
        date: 'Diciembre 2026',
        text: 'Este sitio se publica solo en GitHub Pages cada vez que guardo un cambio.',
      },
    ],
  },
  contact: {
    title: 'Contacto',
    text: '¿Querés charlar sobre datos, un proyecto o una búsqueda? Escribime.',
    email: 'Mail',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'CV (PDF)',
    pending: 'pendiente',
  },
  footer: {
    made: 'Hecho con Astro y publicado con GitHub Actions.',
    source: 'Ver el código',
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'Esta página no existe.',
    back: 'Volver al inicio',
  },
};

export default es;
export type Dict = typeof es;
