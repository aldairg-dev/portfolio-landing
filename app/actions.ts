"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const toEmail = process.env.TO_EMAIL;

type EmailData = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  serviceType: string;
  budget?: string;
  timeline?: string;
  subject: string;
  message: string;
};

const escapeHtml = (value?: string) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function buildLeadEmail(
  data: EmailData,
  serviceTypes: Record<string, string>,
  budgetRanges: Record<string, string>,
  timelineOptions: Record<string, string>
) {
  const {
    name,
    email,
    company,
    phone,
    serviceType,
    budget,
    timeline,
    message,
    subject,
  } = data;
  const c = {
    bg: "#f4f4f7",
    card: "#ffffff",
    ink: "#111827",
    text: "#374151",
    muted: "#6b7280",
    line: "#e5e7eb",
    soft: "#f9fafb",
    accent: "#4f46e5",
    accentSoft: "#eef2ff",
  };
  const font =
    "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    company: escapeHtml(company),
    phone: escapeHtml(phone),
    service: escapeHtml(serviceTypes[serviceType] || serviceType),
    budget: escapeHtml((budget && budgetRanges[budget]) || budget),
    timeline: escapeHtml((timeline && timelineOptions[timeline]) || timeline),
    message: escapeHtml(message).replace(/\r?\n/g, "<br>"),
  };
  const firstName = safe.name.split(" ")[0] || safe.name;
  const phoneHref = (phone || "").replace(/[^\d+]/g, "");
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Re: ${subject || "Tu solicitud de servicios"}`
  )}`;
  const receivedAt = new Date().toLocaleString("es-CO", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Bogota",
  });

  const summaryCell = (label: string, value: string, last = false) => `
    <td valign="top" style="padding:16px 12px; border-right:${last ? "0" : `1px solid ${c.line}`};">
      <div style="font-size:11px; letter-spacing:.08em; text-transform:uppercase; color:${c.muted}; margin-bottom:6px;">${label}</div>
      <div style="font-size:15px; font-weight:600; color:${c.ink};">${value || "—"}</div>
    </td>`;
  const contactRow = (label: string, value?: string) =>
    value
      ? `
    <tr>
      <td style="padding:12px 0; border-bottom:1px solid ${c.line}; font-size:13px; color:${c.muted}; width:120px;" valign="top">${label}</td>
      <td style="padding:12px 0; border-bottom:1px solid ${c.line}; font-size:15px; color:${c.ink};">${value}</td>
    </tr>`
      : "";
  const button = (
    href: string,
    label: string,
    bg: string,
    color: string,
    border: string
  ) => `
    <td style="padding:0 6px;">
      <a href="${href}" style="display:inline-block; padding:13px 26px; background:${bg}; color:${color}; border:1px solid ${border}; border-radius:8px; font-size:15px; font-weight:600; text-decoration:none;">${label}</a>
    </td>`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>Nueva solicitud de ${safe.name}</title>
</head>
<body style="margin:0; padding:0; background:${c.bg}; font-family:${font}; -webkit-font-smoothing:antialiased;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">
    ${safe.name} solicita ${safe.service}${safe.budget ? ` · ${safe.budget}` : ""}${safe.timeline ? ` · ${safe.timeline}` : ""}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.bg};">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
        <tr><td style="padding:0 4px 16px; font-size:13px; color:${c.muted};">
          <span style="display:inline-block; width:8px; height:8px; background:${c.accent}; border-radius:50%; margin-right:8px; vertical-align:middle;"></span>
          <span style="vertical-align:middle; font-weight:600; color:${c.ink};">aldairg.dev</span>
          <span style="vertical-align:middle;">&nbsp;·&nbsp;Portfolio</span>
        </td></tr>
        <tr><td style="background:${c.card}; border:1px solid ${c.line}; border-radius:12px; overflow:hidden;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr><td style="height:4px; background:${c.accent}; font-size:0; line-height:0;">&nbsp;</td></tr>
            <tr><td style="padding:32px 32px 24px;">
              <span style="display:inline-block; padding:4px 10px; background:${c.accentSoft}; color:${c.accent}; border-radius:999px; font-size:12px; font-weight:600; letter-spacing:.02em;">Nueva solicitud</span>
              <h1 style="margin:16px 0 6px; font-size:24px; line-height:1.3; font-weight:700; color:${c.ink};">${safe.name} quiere trabajar contigo</h1>
              <p style="margin:0; font-size:14px; color:${c.muted};">Recibida el ${receivedAt}</p>
            </td></tr>
            <tr><td style="padding:0 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.soft}; border:1px solid ${c.line}; border-radius:10px;">
                <tr>
                  ${summaryCell("Servicio", safe.service)}
                  ${summaryCell("Presupuesto", safe.budget)}
                  ${summaryCell("Plazo", safe.timeline, true)}
                </tr>
              </table>
            </td></tr>
            <tr><td style="padding:32px 32px 8px;">
              <h2 style="margin:0 0 12px; font-size:12px; letter-spacing:.08em; text-transform:uppercase; color:${c.muted}; font-weight:600;">Mensaje</h2>
              <div style="border-left:3px solid ${c.accent}; padding:4px 0 4px 18px; font-size:16px; line-height:1.65; color:${c.text};">${safe.message}</div>
            </td></tr>
            <tr><td style="padding:28px 32px 8px;">
              <h2 style="margin:0 0 4px; font-size:12px; letter-spacing:.08em; text-transform:uppercase; color:${c.muted}; font-weight:600;">Contacto</h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${contactRow("Nombre", safe.name)}
                ${contactRow("Email", `<a href="mailto:${encodeURIComponent(email)}" style="color:${c.accent}; text-decoration:none;">${safe.email}</a>`)}
                ${contactRow("Empresa", safe.company)}
                ${phone ? contactRow("Teléfono", `<a href="tel:${phoneHref}" style="color:${c.accent}; text-decoration:none;">${safe.phone}</a>`) : ""}
              </table>
            </td></tr>
            <tr><td align="center" style="padding:32px 32px 36px;">
              <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                ${button(replyHref, `Responder a ${firstName}`, c.accent, "#ffffff", c.accent)}
                ${phone ? button(`tel:${phoneHref}`, "Llamar", "#ffffff", c.ink, c.line) : ""}
              </tr></table>
              <p style="margin:14px 0 0; font-size:13px; color:${c.muted};">Tip: responder en menos de 24 h aumenta mucho la tasa de cierre.</p>
            </td></tr>
          </table>
        </td></tr>
        <tr><td align="center" style="padding:24px 16px 8px; font-size:12px; line-height:1.6; color:${c.muted};">
          Notificación automática del formulario de contacto de tu portfolio.<br>
          <a href="mailto:aldairg.dev@gmail.com" style="color:${c.muted};">aldairg.dev@gmail.com</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function sendEmail(data: EmailData) {
  const {
    name,
    email,
    company,
    phone,
    serviceType,
    budget,
    timeline,
    subject,
    message,
  } = data;
  const emailSubject = subject
    ? subject
    : `Nueva solicitud de servicios - ${name}`;

  // Service type mapping for display
  const serviceTypes: { [key: string]: string } = {
    "api-development": "Desarrollo de APIs REST",
    "software-development": "Desarrollo de Software",
    "database-optimization": "Optimización de Bases de Datos",
    "cloud-integration": "Integración Cloud & DevOps",
    "security-implementation": "Seguridad Backend",
    "landing-pages": "Landing Pages",
    "custom-solution": "Solución Personalizada",
    consultation: "Consultoría Técnica",
  };

  const budgetRanges: { [key: string]: string } = {
    "500000-1000000": "$500.000 - $1.000.000 COP",
    "1000000-2500000": "$1.000.000 - $2.500.000 COP",
    "2500000-5000000": "$2.500.000 - $5.000.000 COP",
    "5000000-10000000": "$5.000.000 - $10.000.000 COP",
    "10000000+": "$10.000.000+ COP",
    "to-discuss": "A discutir",
  };

  const timelineOptions: { [key: string]: string } = {
    urgent: "Urgente (1-2 semanas)",
    short: "Corto plazo (1 mes)",
    medium: "Medio plazo (2-3 meses)",
    long: "Largo plazo (3+ meses)",
    flexible: "Flexible",
  };

  if (!toEmail) {
    console.error("toEmail no está definido.");
    throw new Error("No se puede enviar el correo: toEmail no está definido");
  }

  try {
    const { data: emailData, error } = await resend.emails.send({
      from: "Portfolio Contact <devPortafolio@resend.dev>",
      to: toEmail,
      subject: emailSubject,
      replyTo: email,
      html: buildLeadEmail(
        { ...data, subject: emailSubject },
        serviceTypes,
        budgetRanges,
        timelineOptions
      ),
    });

    if (error) {
      console.error("Error sending email:", error);
      throw new Error("Failed to send email");
    }

    return { success: true, data: emailData };
  } catch (error: any) {
    console.error("Error in sendEmail:", error.message || error);
    throw new Error("Failed to send email");
  }
}
