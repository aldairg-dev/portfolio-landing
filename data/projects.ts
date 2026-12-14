export type Project = {
  slug: string;
  name: string;
  summary: string;
  category: "automation" | "application";
  status: "En producción" | "Completado" | "En desarrollo";
  problem: string;
  freelance: boolean;
  context: string;
  solution: string;
  stack: string[];
  keyDecision: string;
  results: string[];
  captures: { src: string; alt: string }[];
  automation?: boolean;
  demoUrl?: string;
  repositoryUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "pharmaguide",
    name: "PharmaGuide",
    summary: "App móvil con IA para apoyo al aprendizaje en química farmacéutica.",
    category: "application",
    status: "En desarrollo",
    problem: "Los estudiantes necesitaban consultar información y herramientas de aprendizaje desde una aplicación móvil.",
    freelance: false,
    context:
      "Estudiantes de química farmacéutica necesitaban consultar información y herramientas de aprendizaje desde una aplicación móvil.",
    solution:
      "Aplicación Flutter conectada con una API en Node.js para organizar consultas y funcionalidades de aprendizaje.",
    stack: ["Flutter", "Dart", "Node.js", "Express", "TypeScript", "Prisma ORM", "Redis", "Docker"],
    keyDecision:
      "Separar la experiencia móvil de la API para mantener las responsabilidades desacopladas.",
    results: ["Métricas de uso y resultados pendientes de validación."],
    captures: [
      {
        src: "/img/project/pharmaGuide/pharmaGuide.png",
        alt: "Pantalla de PharmaGuide con la interfaz de consulta para estudiantes de farmacia",
      },
    ],
  },
  {
    slug: "mmc",
    name: "MMC - Marine Management Company",
    summary: "Sitio corporativo para una empresa de servicios marítimos.",
    category: "application",
    status: "En producción",
    problem: "La empresa requería un sitio web para presentar sus servicios e información corporativa.",
    freelance: false,
    context:
      "La empresa requería un espacio web para presentar sus servicios e información corporativa a clientes.",
    solution:
      "Sitio corporativo estático con páginas de servicios y un canal de contacto.",
    stack: ["Astro", "TailwindCSS", "Static Generation", "SEO"],
    keyDecision:
      "Usar generación estática para publicar contenido corporativo con una carga ligera.",
    results: ["Sitio publicado; métricas de negocio pendientes de documentar."],
    captures: [
      {
        src: "/img/project/marineManagement/home.png",
        alt: "Página principal del sitio de MMC con navegación y presentación de servicios marítimos",
      },
    ],
    demoUrl: "https://mmcshipping.com",
  },
  {
    slug: "tecnopro",
    name: "TecnoPro",
    summary: "Plataforma para la gestión de semilleros de investigación.",
    category: "application",
    status: "En producción",
    problem: "La gestión de semilleros, proyectos y participantes requería centralizar procesos administrativos y académicos.",
    freelance: false,
    context:
      "La gestión de semilleros, proyectos y participantes requería centralizar procesos administrativos y académicos.",
    solution:
      "Plataforma web para organizar semilleros, dar seguimiento a proyectos y relacionar estudiantes, docentes y coordinadores.",
    stack: ["Laravel", "PostgreSQL", "API REST"],
    keyDecision:
      "Centralizar los flujos académicos en una plataforma común con acceso autenticado.",
    results: ["Métricas de adopción e impacto pendientes de validar."],
    captures: [
      {
        src: "/img/project/tecnoPro/dashboard.png",
        alt: "Panel de TecnoPro con resumen de la gestión de semilleros de investigación",
      },
      {
        src: "/img/project/tecnoPro/estadistica.png",
        alt: "Vista de estadísticas de proyectos académicos en TecnoPro",
      },
      {
        src: "/img/project/tecnoPro/login.png",
        alt: "Formulario de acceso de la plataforma académica TecnoPro",
      },
    ],
    demoUrl: "https://tecnopro.tecnologicocomfenalco.edu.co",
  },
  {
    slug: "e-factura",
    name: "E-Factura",
    summary: "Sistema empresarial para facturación electrónica e inventarios.",
    category: "application",
    status: "Completado",
    problem: "El negocio necesitaba gestionar facturación, inventario y reportes en una misma aplicación.",
    freelance: false,
    context:
      "El negocio necesitaba gestionar facturación, inventario y reportes en una misma aplicación.",
    solution:
      "Aplicación Laravel con integración a la API de Factus para flujos de facturación y administración.",
    stack: ["Laravel", "Livewire", "PostgreSQL", "Redis", "API REST"],
    keyDecision:
      "Integrar el proveedor de facturación mediante API para desacoplar el sistema de la emisión externa.",
    results: ["Métricas de operación pendientes de validar."],
    captures: [
      {
        src: "/img/project/efactura/home.png",
        alt: "Panel principal de E-Factura con accesos a procesos administrativos",
      },
      {
        src: "/img/project/efactura/facturas.png",
        alt: "Listado de documentos de facturación electrónica en E-Factura",
      },
      {
        src: "/img/project/efactura/compras.png",
        alt: "Pantalla de compras e inventario del sistema E-Factura",
      },
    ],
    repositoryUrl: "https://github.com/aldairg-dev/E-Factura",
  },
  {
    slug: "studentchoice",
    name: "StudentChoice",
    summary: "Plataforma para organizar procesos de votación estudiantil.",
    category: "application",
    status: "Completado",
    problem: "Las elecciones institucionales requerían administrar participantes, votos, seguimiento y reportes desde una herramienta central.",
    freelance: false,
    context:
      "Las elecciones institucionales requerían administrar participantes, votos, seguimiento y reportes desde una herramienta central.",
    solution:
      "Aplicación Laravel con panel de administración, importación de datos y soporte para actualización en tiempo real.",
    stack: ["Laravel", "Livewire", "PostgreSQL", "Queue Jobs", "Broadcasting"],
    keyDecision:
      "Separar tareas de procesamiento de la interacción web usando trabajos en cola.",
    results: ["Resultados y métricas de elecciones pendientes de confirmar."],
    captures: [
      {
        src: "/img/project/studentChoise/home.png",
        alt: "Página de inicio de StudentChoice para procesos de votación estudiantil",
      },
      {
        src: "/img/project/studentChoise/dashboard.png",
        alt: "Panel administrativo de StudentChoice con herramientas para gestionar elecciones",
      },
      {
        src: "/img/project/studentChoise/historial.png",
        alt: "Historial de elecciones y actividad registrada en StudentChoice",
      },
    ],
    repositoryUrl: "https://github.com/aldairg-dev/StudentChoice",
  },
  {
    slug: "auditor-pdf-correo",
    name: "Auditor automático de PDF y correo",
    summary: "Automatiza la revisión de documentos PDF recibidos por correo.",
    category: "automation",
    status: "Completado",
    problem: "La revisión manual de documentos PDF consumía tiempo y podía producir inconsistencias.",
    freelance: true,
    context: "El proceso recibía documentos por correo y requería extraer, validar y comparar sus valores.",
    solution: "Se implementó un flujo automatizado que procesa los mensajes entrantes, analiza los PDF y genera un reporte periódico.",
    stack: ["n8n", "Procesamiento de PDF", "Correo", "Docker"],
    keyDecision: "Separar extracción, validación y generación del reporte para facilitar el mantenimiento.",
    results: ["Resultado cuantitativo por completar con datos reales."],
    captures: [],
    automation: true,
  },
  {
    slug: "control-licencias-conductores",
    name: "Control de licencias de conductores",
    summary: "Verifica licencias y automatiza alertas antes y después de su vencimiento.",
    category: "automation",
    status: "Completado",
    problem: "El seguimiento manual de fechas de vencimiento dificultaba prevenir licencias vencidas.",
    freelance: true,
    context: "Cada conductor debía contar con las licencias requeridas y los responsables necesitaban alertas oportunas.",
    solution: "Flujo automatizado con validación de fechas, alertas escalonadas por correo y SMS y desactivación de conductores vencidos.",
    stack: ["n8n", "Correo", "SMS", "Docker"],
    keyDecision: "Centralizar las reglas de vencimiento para ejecutar alertas y desactivación con una sola fuente de datos.",
    results: ["Resultado cuantitativo por completar con datos reales."],
    captures: [],
    automation: true,
  },
  {
    slug: "chatbot-whatsapp",
    name: "Chatbot de WhatsApp",
    summary: "Atención al cliente automatizada por WhatsApp para una empresa externa.",
    category: "application",
    status: "En Producción",
    problem: "Atención al cliente automatizada por WhatsApp para una empresa externa.",
    freelance: true,
    context: "El canal de atención debía responder mensajes de clientes y derivar casos según su necesidad.",
    solution: "Integración de ChatBoot  y n8n para automatizar respuestas y coordinar la atención.",
    stack: ["ChatBoot ", "n8n", "MongoDB", "MySQL", "Docker"],
    keyDecision: "Usar ChatBoot  como capa de atención y n8n como orquestador de flujos.",
    results: ["Métricas de atención pendientes de validar."],
    captures: [
      {
        src: "/img/project/chatbotWhatsaap/portal-ats.png",
        alt: "Chatbot de WhatsApp: portal ATS de atención al cliente",
      },
      {
        src: "/img/project/chatbotWhatsaap/workflow-chatbot.png",
        alt: "Chatbot de WhatsApp: flujo general de automatización de la atención al cliente",
      },
      {
        src: "/img/project/chatbotWhatsaap/workflow-chatbot2.png",
        alt: "Chatbot de WhatsApp: segundo flujo de automatización de conversaciones",
      },
    ],
    automation: true,
  },
  {
    slug: "gestor-servicios-llamadas",
    name: "Gestor de servicios con llamadas",
    summary: "Gestión de servicios con llamadas automatizadas.",
    category: "automation",
    status: "En desarrollo",
    problem: "El proceso de seguimiento de servicios requiere automatizar llamadas y estados.",
    freelance: false,
    context: "Caso de uso por completar con información verificable del cliente.",
    solution: "Arquitectura y flujo en desarrollo.",
    stack: ["n8n", "Docker", "Integración telefónica"],
    keyDecision: "Decisión técnica por documentar.",
    results: ["Resultados pendientes de definir."],
    captures: [],
    automation: true,
  },
];
