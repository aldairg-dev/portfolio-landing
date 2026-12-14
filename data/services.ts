export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  includes: string[];
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "automatizacion-n8n",
    title: "Automatización de procesos",
    summary: "Procesos empresariales que funcionan solos.",
    description:
      "Diseño automatizaciones para validación de documentos, vencimientos, procesamiento de PDF, reportes programados y alertas por correo o SMS.",
    includes: [
      "Validación de documentos y vencimientos",
      "Procesamiento de PDF y reportes programados",
      "Alertas por correo y SMS",
    ],
    keywords: ["automatización de procesos empresariales", "automatización con n8n", "validación de documentos"],
  },
  {
    slug: "chatbots-whatsapp",
    title: "Chatbots y atención automatizada por WhatsApp",
    summary: "Atención automatizada con derivación a agentes.",
    description:
      "Implemento chatbots y flujos de atención para centralizar conversaciones de WhatsApp y automatizar consultas recurrentes.",
    includes: [
      "Configuración de flujos y respuestas",
      "Integración con ChatBoot  y n8n",
      "Derivación y administración de conversaciones",
    ],
    keywords: ["chatbot de WhatsApp para empresas", "ChatBoot ", "atención automatizada"],
  },
  {
    slug: "desarrollo-api-rest",
    title: "APIs REST e integraciones",
    summary: "Servicios backend seguros y integraciones entre sistemas.",
    description:
      "Diseño APIs REST documentadas y conecto servicios existentes mediante integraciones mantenibles.",
    includes: [
      "Diseño de recursos y autenticación",
      "Integraciones con APIs externas",
      "Documentación y pruebas",
    ],
    keywords: ["desarrollo API REST Cartagena", "desarrollador Laravel Colombia", "integraciones"],
  },
  {
    slug: "pasarela-pagos",
    title: "Integración de pasarelas de pago",
    summary: "Pagos en línea con integración y mantenimiento.",
    description:
      "Implemento y mantengo integraciones de pago, incluyendo ePayco en flujos empresariales.",
    includes: [
      "Configuración de la integración",
      "Manejo de pagos y estados",
      "Pruebas y documentación",
    ],
    keywords: ["integración ePayco", "pasarela de pagos Colombia"],
  },
  {
    slug: "bases-datos-docker",
    title: "Bases de datos y Docker / despliegue",
    summary: "Datos, contenedores y despliegue repetible.",
    description:
      "Modelo bases de datos relacionales y preparo aplicaciones para ejecutarse en contenedores y VPS.",
    includes: [
      "Modelado y optimización",
      "Contenedores Docker",
      "Configuración de despliegue y dominios",
    ],
    keywords: ["Docker", "PostgreSQL", "MySQL", "Coolify"],
  },
];
