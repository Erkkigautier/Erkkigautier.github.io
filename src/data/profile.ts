// Contenido del sitio. Solo información profesional pública (ver FICHA-TECNICA.md).

export const links = {
  linkedin: 'https://www.linkedin.com/in/erick-leoncio-gutierrez-remigio-0a66a2249/',
  github: 'https://github.com/Erkkigautier',
} as const;

export const person = {
  name: 'Erick Gutiérrez Remigio',
  greeting: 'Hola, soy Erick.',
  location: 'Lima, Perú · Redes · Modern Workplace · Automatización',
  statement:
    'Trabajo en la parte de la tecnología que casi nadie ve: identidades, equipos y redes. Mi meta es que funcionen sin que nadie tenga que pensar en ellos, y automatizar lo que se repite.',
};

export type NavItem = { id: string; label: string };

export const navItems: NavItem[] = [
  { id: 'que-hago', label: 'Qué hago' },
  { id: 'como-trabajo', label: 'Cómo trabajo' },
  { id: 'recorrido', label: 'Recorrido' },
  { id: 'aprendizaje', label: 'Aprendizaje' },
  { id: 'proyectos', label: 'Proyectos' },
];

export type Skill = { area: string; title: string; text: string };

export const skills: Skill[] = [
  {
    area: 'Cloud & Modern Workplace',
    title: 'Identidades y dispositivos',
    text: 'Que cada persona tenga el acceso justo y un equipo listo para trabajar. Entra ID, Microsoft 365, Intune y Autopilot.',
  },
  {
    area: 'Redes y conectividad',
    title: 'Routing & switching',
    text: 'Switches, access points y cableado. Cuando algo no conecta, sigo el camino del paquete hasta encontrar el porqué.',
  },
  {
    area: 'Automatización',
    title: 'Procesos que se ejecutan solos',
    text: 'Si una tarea se repite, la convierto en un flujo. Power Automate, agentes en Copilot Studio y Ansible.',
  },
  {
    area: 'Gestión de servicios',
    title: 'Soporte con criterio',
    text: 'Del ticket al cierre, con tiempos claros y permisos de menor privilegio. Exchange Online, Teams y SharePoint.',
  },
];

// Principios deducidos de la experiencia. Revisar y ajustar con voz propia.
export type Principle = { n: string; title: string; text: string };

export const principles: Principle[] = [
  {
    n: '01',
    title: 'Lo que se repite, se automatiza',
    text: 'Entregar y devolver un equipo no debería depender de la memoria de alguien. Prefiero un flujo que lo haga igual cada vez.',
  },
  {
    n: '02',
    title: 'El acceso justo, ni más ni menos',
    text: 'Cada permiso tiene un motivo. El menor privilegio no frena a nadie si se diseña bien desde el inicio.',
  },
  {
    n: '03',
    title: 'Cerrar es entender',
    text: 'Un ticket resuelto que vuelve no está resuelto. Busco la causa, no solo el síntoma.',
  },
  {
    n: '04',
    title: 'Ordenado para el siguiente',
    text: 'Inventario, trazabilidad y documentación. Lo que dejo tiene que poder entenderlo otra persona.',
  },
];

export const journeyIntro =
  'Empecé en 2021 en mesa de ayuda. Desde entonces pasé por universidades, banca e institutos, siempre un paso más cerca de la infraestructura: del teléfono al campo, del campo al N2, y del N2 a automatizar.';

export type Hop = { year: string; role: string; place: string; current?: boolean };

export const journey: Hop[] = [
  { year: '2021', role: 'Helpdesk', place: 'CallSouth' },
  { year: '2022', role: 'Soporte TI en campo', place: 'UTP' },
  { year: '2023', role: 'Service Desk', place: 'Canvia' },
  { year: '2023', role: 'Soporte N2 en banca', place: 'Prymera' },
  { year: '2023', role: 'Soporte educativo', place: 'inLearning' },
  { year: '2025', role: 'Soporte N2 · Modern Workplace', place: 'Grupo DC', current: true },
];

export const education =
  'Técnico Profesional en Administración de Redes y Comunicaciones por CIBERTEC (egresado 2025) y formación en Cisco Networking Academy.';

export const ccnaPath: { course: string; date: string }[] = [
  { course: 'Introduction to Networks', date: '2020 · 2023' },
  { course: 'Switching, Routing & Wireless Essentials', date: 'Jul. 2024' },
  { course: 'Enterprise Networking, Security & Automation', date: 'Dic. 2024' },
];

export const certs: string[] = [
  'Network Security',
  'CyberOps Associate',
  'Cybersecurity Essentials',
  'Introduction to Cybersecurity',
  'IT Essentials',
  'Linux Unhatched',
  'SQL Server 2019 Expert',
];

export const community: { name: string; when: string }[] = [
  { name: 'Microsoft Ignite', when: 'nov. 2026 · virtual' },
  { name: 'AWS Student Community Day Lima', when: 'nov. 2026' },
  { name: 'DevFest Lima', when: 'nov. 2026' },
  { name: 'Kubernetes Community Days Lima', when: '2026' },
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
