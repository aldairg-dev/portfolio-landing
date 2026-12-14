export type Technology = {
  name: string;
  description: string;
  usedIn: { label: string; href: string }[];
};

export const skillGroups: { title: string; technologies: Technology[] }[] = [
  {
    title: "En producción",
    technologies: [
      { name: "PHP + Laravel + Livewire", description: "Mi stack principal desde hace 3 años. APIs REST, autenticación, lógica de negocio e interfaces reactivas con Livewire.", usedIn: [{ label: "AOA", href: "#experiencia" }, { label: "TecnoPro", href: "/proyectos/tecnopro" }, { label: "E-Factura", href: "/proyectos/e-factura" }, { label: "StudentChoice", href: "/proyectos/studentchoice" }] },
      { name: "Automatización de procesos", description: "Validación de documentos y vencimientos, procesamiento de PDF, tareas programadas, reportes automáticos y alertas por correo y SMS.", usedIn: [{ label: "AOA", href: "#experiencia" }, { label: "Auditor de PDF", href: "/proyectos/auditor-pdf-correo" }, { label: "Control de licencias", href: "/proyectos/control-licencias-conductores" }, { label: "Chatbot de WhatsApp", href: "/proyectos/chatbot-whatsapp" }] },
      { name: "Integración de pasarelas de pago", description: "Implementación y mantenimiento de ePayco (DaviPay) en un entorno empresarial.", usedIn: [{ label: "AOA", href: "#experiencia" }] },
      { name: "Node.js + Express + TypeScript", description: "APIs tipadas y servicios backend.", usedIn: [{ label: "PharmaGuide", href: "/proyectos/pharmaguide" }] },
      { name: "MySQL", description: "Bases de datos relacionales para aplicaciones corporativas e integraciones.", usedIn: [{ label: "AOA", href: "#experiencia" }, { label: "Chatbot de WhatsApp", href: "/proyectos/chatbot-whatsapp" }] },
      { name: "PostgreSQL", description: "Modelado, relaciones y optimización de consultas.", usedIn: [{ label: "TecnoPro", href: "/proyectos/tecnopro" }, { label: "E-Factura", href: "/proyectos/e-factura" }, { label: "StudentChoice", href: "/proyectos/studentchoice" }] },
      { name: "Docker", description: "Contenedores para backends, automatizaciones y despliegue.", usedIn: [{ label: "PharmaGuide", href: "/proyectos/pharmaguide" }, { label: "Chatbot de WhatsApp", href: "/proyectos/chatbot-whatsapp" }] },
      { name: "Azure + Coolify", description: "Instalé y configuré Coolify en una VM de Azure como plataforma de despliegue propia. Apps en contenedores, dominios y SSL automáticos.", usedIn: [] },
    ],
  },
  {
    title: "He trabajado con",
    technologies: [
      { name: "n8n", description: "Flujos de automatización desplegados en Docker.", usedIn: [{ label: "Chatbot de WhatsApp", href: "/proyectos/chatbot-whatsapp" }] },
      { name: "ChatBoot ", description: "Plataforma de atención al cliente integrada con WhatsApp.", usedIn: [{ label: "Chatbot de WhatsApp", href: "/proyectos/chatbot-whatsapp" }] },
      { name: "Ionic", description: "App móvil corporativa.", usedIn: [{ label: "AOA", href: "#experiencia" }] },
      { name: "Prisma ORM", description: "Modelado y migraciones con TypeScript.", usedIn: [{ label: "PharmaGuide", href: "/proyectos/pharmaguide" }] },
      { name: "Redis", description: "Caché y sesiones.", usedIn: [{ label: "PharmaGuide", href: "/proyectos/pharmaguide" }] },
      { name: "MongoDB", description: "Datos no relacionales.", usedIn: [{ label: "Chatbot de WhatsApp", href: "/proyectos/chatbot-whatsapp" }] },
      { name: "Flutter + Dart", description: "Apps móviles multiplataforma.", usedIn: [{ label: "PharmaGuide", href: "/proyectos/pharmaguide" }] },
      { name: "Astro", description: "Sitios web rápidos y optimizados para SEO.", usedIn: [{ label: "MMC", href: "/proyectos/mmc" }] },
      { name: "Java + Spring Boot", description: "Mi primer stack backend, aprendido de forma autodidacta. Lo usé con PostgreSQL en Let's Guide, una plataforma turística para Cartagena. Me dio las bases de arquitectura por capas, inyección de dependencias y APIs REST.", usedIn: [] },
    ],
  },
  {
    title: "Aprendiendo ahora",
    technologies: [
      { name: "Linux para servidores", description: "Configuración de Nginx, despliegue y administración de VPS.", usedIn: [] },
    ],
  },
];

export const cvSkillLines = [
  "Backend: PHP, Laravel, Livewire, Node.js, Express, TypeScript, Java, Spring Boot, APIs REST",
  "Bases de datos: PostgreSQL, MySQL, MongoDB, Redis, Prisma ORM",
  "Automatización: n8n, ChatBoot , tareas programadas, procesamiento de PDF, notificaciones por correo y SMS",
  "DevOps y nube: Docker, Azure, Coolify, Linux, Nginx (en aprendizaje), Git",
  "Integraciones: pasarela de pagos ePayco, chatbots de WhatsApp",
  "Móvil y web: Flutter, Dart, Ionic, Astro",
  "Metodologías: metodologías ágiles, arquitectura de software, gestión de proyectos tecnológicos",
];
