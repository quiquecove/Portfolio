export const links = {
  email: 'ehuelop@gmail.com',
  github: 'https://github.com/quiquecove',
  linkedin: 'https://www.linkedin.com/in/enrique-huerta-l%C3%B3pez-4936041b5/',
  cv: 'cv/Enrique_Huerta_Lopez_CV.pdf',
};

export const experience = [
  {
    when: '12/2025 – hoy',
    company: 'Cognodata',
    role: 'Junior Software Developer',
    summary: 'Plataforma de gestión y gobierno de campañas para una entidad bancaria, en un equipo Scrum.',
  },
  {
    when: '03/2024 – 11/2024',
    company: 'Deloitte',
    role: 'Junior Delivery Analyst',
    summary: 'Aplicación de gestión y detección de fraude con Angular y NodeJS, pipelines en Jenkins y mantenimiento de servicios en Python/Django.',
  },
  {
    when: '03/2022 – 06/2022',
    company: 'EQA',
    role: 'Soporte IT',
    summary: 'Resolución de incidencias técnicas y soporte a usuarios.',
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
    description: 'App de finanzas personales que mete fricción a propósito para gastar mejor: presupuesto 50/30/20 que descuenta fijos y Bizums, cada compra traducida a horas de trabajo y caprichos aparcados 48\u00a0h antes de poder comprarlos.',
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
