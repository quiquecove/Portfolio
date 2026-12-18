export const links = {
  email: 'ehuelop@gmail.com',
  github: 'https://github.com/quiquecove',
  linkedin: 'https://www.linkedin.com/in/enrique-huerta-l%C3%B3pez-4936041b5/',
  cv: 'cv/Enrique_Huerta_Lopez_CV.pdf',
};

// Confidencialidad: el trabajo para clientes se describe en términos genéricos.
// Sin nombres de clientes, capturas, código ni arquitecturas internas.
export const experience = [
  {
    when: '12/2025 – hoy',
    company: 'Cognodata',
    role: 'Junior Software Developer',
    summary: 'Plataforma web de gestión para una empresa del sector financiero, en un equipo Scrum.',
    highlights: [
      'Desarrollo full stack: microservicios en Java y Spring Boot y frontend en React.',
      'Diseño de un modelo de permisos por rol y de flujos de aprobación.',
      'Comunicación entre servicios con eventos y trazabilidad de las acciones de usuario.',
      'Más cobertura de tests y menos deuda técnica, con CI/CD y documentación técnica.',
    ],
    stack: 'Java 17, Spring Boot, Kafka, SQL Server, React, Kubernetes',
  },
  {
    when: '03/2024 – 11/2024',
    company: 'Deloitte',
    role: 'Junior Delivery Analyst',
    summary: 'Aplicación de gestión para un cliente de consultoría, de principio a fin.',
    highlights: [
      'Desarrollo end-to-end con Angular y NodeJS, participando en decisiones de arquitectura.',
      'Pipelines de CI/CD en Jenkins y gestión del repositorio de código.',
      'Mantenimiento y refactorización de servicios en Python/Django.',
    ],
    stack: 'Angular, NodeJS, Python, Django, Jenkins',
  },
  {
    when: '03/2022 – 06/2022',
    company: 'EQA',
    role: 'Soporte IT',
    summary: 'Resolución de incidencias técnicas y soporte a usuarios.',
    highlights: [],
    stack: 'Sistemas y redes',
  },
];

export const education = [
  { when: '09/2024 – en pausa', title: 'Grado en Ingeniería de Software', place: 'U-TAD', note: 'En pausa desde mi incorporación al trabajo.' },
  { when: '09/2022 – 06/2024', title: 'CFGS Desarrollo de Aplicaciones Multiplataforma', place: 'Universidad Europea', note: 'Nota media de 9. Matrícula de Honor en Desarrollo Multimedia y en el proyecto final.' },
  { when: '09/2020 – 06/2022', title: 'CFGM Sistemas Microinformáticos y Redes', place: 'CES Afuera', note: 'Nota media de 9,45.' },
];

export type Project = {
  name: string;
  description: string;
  prize?: string;
  stack: string;
  flow: string[];
  link?: { href: string; label: string };
  /** El destacado se cuenta en el esquema del inicio y no se repite en la rejilla. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'SaveIt!',
    featured: true,
    description: 'Una app de finanzas que no se limita a apuntar gastos: te ayuda a gastar mejor. Te dice lo que de verdad te queda tras fijos y Bizums, convierte cada compra en horas de tu trabajo y congela los caprichos 48\u00a0h para que decidas en frío. Una única lógica en Kotlin Multiplatform mueve la app Android y la web, y muy pronto también iOS.',
    stack: 'Kotlin Multiplatform, SQLDelight, Jetpack Compose, Glance, React, TypeScript, Firebase',
    flow: ['Android y web', 'Lógica KMP', 'SQLDelight', 'Firestore'],
  },
  {
    name: 'Gestor de tickets',
    description: 'Una arquitectura de microservicios completa, montada para practicar lo que se usa en empresa. Cada servicio tiene su propia base de datos.',
    stack: 'Spring Boot, Eureka, Keycloak, Kafka, MySQL, Docker, Angular',
    flow: ['Angular', 'API Gateway', 'Servicios', 'Kafka'],
    link: { href: 'img/ArquitecturaGestorTickets.jpg', label: 'Ver la arquitectura' },
  },
  {
    name: 'BeRated',
    description: 'Red social Android en la que los votos de otros usuarios cambian tu puntuación. Proyecto final del ciclo, hecho en pareja.',
    prize: 'Matrícula de Honor',
    stack: 'Kotlin, Jetpack Compose, Spring Boot, Keycloak, Kafka',
    flow: ['App Android', 'API Gateway', 'Microservicios', 'Kafka'],
    link: { href: 'https://1drv.ms/p/s!AruU7d44n9hUlMt0mmFr4QJw36HPCA', label: 'Ver la presentación' },
  },
  {
    name: 'Comprit-It',
    description: 'Listas de la compra con categorías propias, supermercados en el mapa, historial filtrable y gráficos de gasto mensual.',
    stack: 'Kotlin, Jetpack Compose, Google Maps',
    flow: ['Lista', 'Compra', 'Historial', 'Excel'],
    link: { href: 'https://youtu.be/y_ZC8MwJ25E', label: 'Ver el vídeo' },
  },
  {
    name: 'Fuel Master',
    description: 'Gestión del depósito de combustible del campo de golf La Finca, en colaboración con el grado de Gestión Deportiva.',
    prize: 'Mejor proyecto integrador 2022-23',
    stack: 'Java Swing',
    flow: ['Repostaje', 'Depósito', 'Registro'],
    link: { href: 'https://www.youtube.com/watch?v=FgKghjGOmec', label: 'Ver el vídeo' },
  },
];
