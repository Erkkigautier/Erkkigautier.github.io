// Contenido del sitio. Solo información profesional pública (ver FICHA-TECNICA.md).

export const links = {
  linkedin: 'https://www.linkedin.com/in/erick-leoncio-gutierrez-remigio-0a66a2249/',
  github: 'https://github.com/Erkkigautier',
} as const;

export const person = {
  name: 'Erick Gutiérrez Remigio',
  firstLine: 'Erick Gutiérrez',
  secondLine: 'Remigio',
  location: 'Lima, Perú · Disponible: presencial, híbrido o remoto',
  pitch:
    'Administrador de redes y comunicaciones. Mantengo identidades, equipos y redes en orden, y automatizo lo que se repite.',
};

export type NavItem = { id: string; label: string };

export const navItems: NavItem[] = [
  { id: 'perfil', label: 'Perfil' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'estudios', label: 'Estudios' },
  { id: 'certificaciones', label: 'Certificaciones' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'proyectos', label: 'Proyectos' },
];

export type Skill = { area: string; title: string; text: string };

export const skills: Skill[] = [
  {
    area: 'Cloud & Modern Workplace',
    title: 'Identidades y dispositivos',
    text: 'Entra ID y Microsoft 365. Políticas de compliance y perfiles de configuración en Intune. Aprovisionamiento con Autopilot.',
  },
  {
    area: 'Redes y conectividad',
    title: 'Routing & switching Cisco',
    text: 'Switches, access points y cableado estructurado. Diagnóstico de conectividad, DNS y direccionamiento IP.',
  },
  {
    area: 'Automatización',
    title: 'Procesos que se ejecutan solos',
    text: 'Flujos en Power Automate para el ciclo de vida de activos TI. Agentes en Copilot Studio. Ansible para configuración remota.',
  },
  {
    area: 'Gestión de servicios',
    title: 'Service Desk con SLA',
    text: 'Incidentes y requerimientos N1–N2 en Aranda y Zendesk. Exchange Online, Teams y SharePoint con permisos de menor privilegio.',
  },
];

export type Job = {
  period: string;
  role: string;
  org: string;
  current?: boolean;
  tasks: string[];
};

export const jobs: Job[] = [
  {
    period: 'Sept. 2025 — actualidad',
    role: 'Analista de Soporte N2',
    org: 'Grupo DC · Lima',
    current: true,
    tasks: [
      'Identidades y accesos en Entra ID y Microsoft 365, alineados a políticas de seguridad.',
      'Políticas de compliance y configuración en Intune para móviles y equipos de escritorio.',
      'Flujos en Power Automate para entrega y devolución de activos TI.',
      'Exchange Online, Teams y SharePoint con gobierno de permisos internos y externos.',
    ],
  },
  {
    period: 'Dic. 2023 — ago. 2025',
    role: 'Asistente de Soporte N1',
    org: 'inLearning Institutos · Lima',
    tasks: [
      'Soporte a equipos de cómputo y audiovisuales en sesiones presenciales y virtuales.',
      'Mantenimiento preventivo y correctivo, inventario y trazabilidad de activos.',
      'Microsoft Teams, Moodle y EVA, con capacitación a docentes y estudiantes.',
    ],
  },
  {
    period: 'May. 2023 — nov. 2023',
    role: 'Analista N2',
    org: 'Prymera — Caja de Ahorro y Crédito · Lima',
    tasks: [
      'Soporte N2 en aplicaciones críticas y plataformas financieras.',
      'Ciclo de vida de usuarios y permisos con el principio de menor privilegio.',
      'Servidores en VMware vSphere, access points, switches y cableado estructurado.',
    ],
  },
  {
    period: 'Feb. 2023 — abr. 2023',
    role: 'Especialista de Service Desk',
    org: 'Canvia',
    tasks: [
      'Incidentes N1–N2 con acceso remoto y seguimiento hasta el cierre.',
      'Aprovisionamiento automatizado de equipos con Intune y Autopilot.',
    ],
  },
  {
    period: 'Abr. 2022 — feb. 2023',
    role: 'Auxiliar de Soporte TI',
    org: 'UTP Universidad Tecnológica del Perú · Lima',
    tasks: [
      'Mesa de ayuda en campo con Zendesk y control de tiempos de respuesta.',
      'Mantenimiento preventivo en laboratorios y aulas. Inventario de la sede.',
    ],
  },
  {
    period: 'Dic. 2021 — ene. 2022',
    role: 'Auxiliar de Helpdesk',
    org: 'CallSouth Perú',
    tasks: [],
  },
];

export type Study = { period: string; title: string; school: string; main?: boolean };

export const studies: Study[] = [
  {
    period: 'Mar. 2019 — dic. 2025 · Egresado 2025-II',
    title: 'Técnico Profesional en Administración de Redes y Comunicaciones',
    school: 'Instituto de Educación Superior CIBERTEC · 6 ciclos (3 años)',
    main: true,
  },
  {
    period: 'Jul. 2025 — dic. 2025',
    title: 'Computer Systems Networking and Telecommunications',
    school: 'Cisco Networking Academy',
  },
  { period: 'Ago. 2021 — oct. 2021', title: 'SQL Server 2019 Expert', school: 'NEXTECH' },
];

export const ccnaPath: { course: string; date: string }[] = [
  { course: 'Introduction to Networks', date: '2020 · 2023' },
  { course: 'Switching, Routing & Wireless Essentials', date: 'Jul. 2024' },
  { course: 'Enterprise Networking, Security & Automation', date: 'Dic. 2024' },
];

export const certs: { name: string; issuer: string }[] = [
  { name: 'Network Security', issuer: 'Cisco · Abr. 2026' },
  { name: 'CyberOps Associate', issuer: 'Cisco · 2024' },
  { name: 'Cybersecurity Essentials', issuer: 'Cisco · 2024' },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco · 2024' },
  { name: 'IT Essentials', issuer: 'Cisco · Sep. 2019' },
  { name: 'Linux Unhatched', issuer: 'NDG · Cisco NetAcad' },
  { name: 'SQL Server 2019 Expert', issuer: 'NEXTECH · 2021' },
];

export type EventItem = {
  datetime: string;
  big: string;
  rest?: string;
  name: string;
  detail: string;
  mode: 'Virtual' | 'Presencial';
};

export const events: EventItem[] = [
  {
    datetime: '2026-11-17',
    big: '17–20',
    rest: 'nov. 2026',
    name: 'Microsoft Ignite 2026',
    detail: 'IA, seguridad y Microsoft 365 · Edición digital',
    mode: 'Virtual',
  },
  {
    datetime: '2026-11',
    big: 'Nov.',
    rest: '2026',
    name: 'AWS Student Community Day Lima 2026',
    detail: 'Comunidad de AWS · Lima',
    mode: 'Presencial',
  },
  {
    datetime: '2026-11',
    big: 'Nov.',
    rest: '2026',
    name: 'DevFest Lima 2026',
    detail: 'Google Developer Groups · Lima',
    mode: 'Presencial',
  },
  {
    datetime: '2026',
    big: '2026',
    name: 'Kubernetes Community Days Lima 2026',
    detail: 'Cloud native y Kubernetes · Lima',
    mode: 'Presencial',
  },
];

export type ProjectScreen =
  | { kind: 'brand'; title: string; sub: string }
  | { kind: 'seats' }
  | { kind: 'cli'; lines: string[] }
  | { kind: 'kanban'; columns: string[] };

export type Project = {
  name: string;
  stack: string;
  description: string;
  screen: ProjectScreen;
  demo?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    name: 'Tienda Digital',
    stack: 'Web · HTML, CSS, JavaScript',
    description:
      'Tienda de ropa online con catálogo filtrable, carrito y checkout de demostración con tarjeta, Yape/Plin y PayPal simulados.',
    screen: { kind: 'brand', title: 'UrbanShop', sub: 'catálogo · carrito · checkout' },
    demo: 'https://erkkigautier.github.io/Tienda_Digital/',
    code: 'https://github.com/Erkkigautier/Tienda_Digital',
  },
  {
    name: 'ReservaViajes',
    stack: 'Móvil · Expo, React Native, TypeScript',
    description:
      'Prototipo de app para reservar asientos en viajes en van: datos del pasajero, comprobante de pago y validación por el conductor.',
    screen: { kind: 'seats' },
    code: 'https://github.com/Erkkigautier/App-ReservaViajes',
  },
  {
    name: 'Laboratorios de redes',
    stack: 'Redes · Cisco Packet Tracer',
    description:
      'Topologías en Packet Tracer, desde una LAN básica con router, switch, PCs y servidor hasta el diseño de red LAN con telefonía IP para una institución educativa.',
    screen: {
      kind: 'cli',
      lines: ['R1# show ip route', 'C 192.168.1.0/24 is directly connected', 'S1# show vlan brief'],
    },
  },
  {
    name: 'Sistema Kanban',
    stack: 'Web · React, Vite',
    description:
      'Gestor de tareas con estados, autenticación por roles (admin y usuario) y diseño adaptable a móvil.',
    screen: { kind: 'kanban', columns: ['Pendiente', 'En progreso', 'Hecho'] },
  },
];
