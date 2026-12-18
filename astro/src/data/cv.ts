export const links = {
  email: 'ehuelop@gmail.com',
  github: 'https://github.com/quiquecove',
  linkedin: 'https://www.linkedin.com/in/enrique-huerta-l%C3%B3pez-4936041b5/',
  cv: 'cv/Enrique_Huerta_Lopez_CV.pdf',
};

// Confidencialidad: se puede contar empresa, puesto, sector, tecnologías, rol y logros.
// Nunca el cliente final, capturas, código ni esquemas reales de su sistema.
export const experience = [
  {
    when: '12/2025 – hoy',
    company: 'Cognodata',
    role: 'Junior Software Developer',
    summary: 'Desarrollo full stack de una plataforma de gestión para el sector bancario, en un equipo Scrum con Azure DevOps.',
    highlights: [
      'Microservicios con Java 17 y Spring Boot, y frontend en React con Module Federation.',
      'Diseñé e implementé el modelo de permisos por rol y operación: procedimientos almacenados en SQL Server, anotaciones de Spring y caché Caffeine.',
      'Flujos de aprobación con jBPM embebido, integrado de forma asíncrona con Kafka (Avro y Schema Registry).',
      'Auditoría de las acciones de usuario mediante eventos Kafka.',
      'Calidad y entrega: incidencias de Sonar y PMD, más cobertura con JUnit, Mockito y JaCoCo, Azure Pipelines y despliegue en OpenShift y Kubernetes.',
    ],
    stack: 'Java 17, Spring Boot, Kafka, jBPM, SQL Server, React, OpenShift, Kubernetes',
  },
  {
    when: '03/2024 – 11/2024',
    company: 'Deloitte',
    role: 'Junior Delivery Analyst',
    summary: 'Desarrollo end-to-end de una aplicación de gestión y detección de fraude.',
    highlights: [
      'Frontend en Angular y backend en NodeJS, participando en las decisiones de arquitectura.',
      'Administración del repositorio y pipelines de CI/CD con Jenkins.',
      'Traspaso técnico, mantenimiento evolutivo y refactorización de servicios en Python/Django.',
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
};

export const projects: Project[] = [
  {
    name: 'SaveIt!',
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
