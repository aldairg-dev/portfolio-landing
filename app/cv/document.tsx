import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { certifications } from "@/data/certifications";
import { contactDetails } from "@/data/contact";
import { education } from "@/data/education";
import { workExperience } from "@/data/experience";
import { projects } from "@/data/projects";
import { cvSkillLines } from "@/data/skills";

const selectedProjectOrder = ["tecnopro", "e-factura", "pharmaguide", "studentchoice"];
const selectedProjects = selectedProjectOrder
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project) => project !== undefined);

const profile =
  "Ingeniero de Sistemas y Desarrollador Backend (Backend Developer) con 3 años de experiencia construyendo APIs REST y aplicaciones con Laravel y Node.js + TypeScript. Especializado en automatización de procesos empresariales: validación de documentos y vencimientos, procesamiento de PDF, reportes programados, alertas por correo y SMS, y chatbots de WhatsApp. Experiencia en integración de pasarelas de pago (ePayco), bases de datos PostgreSQL y MySQL, y despliegue con Docker en Azure.";

const styles = StyleSheet.create({
  page: {
    paddingTop: 52,
    paddingBottom: 52,
    paddingHorizontal: 54,
    fontFamily: "Helvetica",
    fontSize: 10.5,
    lineHeight: 1.25,
    color: "#1a1a1a",
    backgroundColor: "#ffffff",
  },
  header: {
    marginBottom: 10,
  },
  name: {
    color: "#1d4ed8",
    fontSize: 21,
    fontFamily: "Helvetica-Bold",
    marginBottom: 3,
  },
  subtitle: {
    fontSize: 11,
    marginBottom: 5,
  },
  contactLine: {
    fontSize: 10.5,
    lineHeight: 1.3,
    color: "#555555",
  },
  section: {
    marginTop: 8,
    marginBottom: 5,
  },
  sectionTitle: {
    color: "#1d4ed8",
    fontFamily: "Helvetica-Bold",
    fontSize: 12.5,
    marginBottom: 3,
  },
  rule: {
    borderBottomWidth: 0.6,
    borderBottomColor: "#1d4ed8",
  },
  paragraph: {
    marginBottom: 3,
  },
  skillLine: {
    marginBottom: 2,
  },
  entry: {
    marginBottom: 6,
  },
  entryTitle: {
    fontFamily: "Helvetica-Bold",
  },
  secondary: {
    color: "#555555",
    fontSize: 10.5,
  },
  bullet: {
    marginLeft: 8,
    marginTop: 1,
  },
  footer: {
    position: "absolute",
    bottom: 25,
    left: 54,
    right: 54,
    color: "#555555",
    fontSize: 8.5,
    textAlign: "right",
  },
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.rule} />
      <View style={{ marginTop: 5 }}>{children}</View>
    </View>
  );
}

function dateRange(period: string) {
  return period.replace(/\s+-\s+/g, " – ");
}

function achievementForCv(text: string, role: string) {
  const rewrites: Record<string, string> = {
    "Implementé y mantengo la pasarela de pagos ePayco (DaviPay).":
      "Implementé y mantuve la pasarela de pagos ePayco (DaviPay).",
    "Desarrollo y mantenimiento de la app corporativa en Ionic + MySQL.":
      "Desarrollé y mantuve la app corporativa en Ionic + MySQL.",
    "Auditor de PDF y correo: valida valores de documentos, recalcula los incorrectos y envía reportes cada hora.":
      "Desarrollé un auditor automático de PDF y correo que valida valores, recalcula los incorrectos y envía reportes cada hora.",
    "Control de licencias de conductores: alertas por vencimiento vía correo y SMS, con desactivación automática de licencias vencidas.":
      "Implementé un control de licencias de conductores con alertas por vencimiento vía correo y SMS, y desactivación automática.",
    "Chatbot de WhatsApp para atención al cliente (Chatwoot, n8n, Docker).":
      "Implementé un chatbot de WhatsApp para atención al cliente con Chatwoot, n8n y Docker.",
    "Coordinación exitosa de despliegues en producción":
      "Coordiné despliegues en producción.",
    "Gestión de requerimientos con stakeholders":
      "Gestioné requerimientos con stakeholders.",
    "Capacitación técnica a usuarios finales":
      "Capacité a usuarios finales.",
    "Alineación con objetivos de negocio":
      "Alineé el desarrollo con objetivos de negocio.",
  };

  if (rewrites[text]) {
    return rewrites[text];
  }
  if (text.startsWith("Desarrollé") || text.startsWith("Automaticé") || text.startsWith("Implementé") || text.startsWith("Administré")) {
    return text;
  }
  if (role === "Full Stack Lead") {
    return rewrites[text];
  }
  return undefined;
}

function ExperienceEntry({ job }: { job: (typeof workExperience)[number] }) {
  const freelance = job.id === 2;
  const company = freelance ? "Proyectos independientes" : job.company;
  const location = freelance ? "Remoto" : job.location;
  const period = job.period ? ` — ${dateRange(job.period)}` : "";
  const achievements = job.achievements
    .map((achievement) => achievementForCv(achievement, job.role))
    .filter((achievement): achievement is string => achievement !== undefined);

  return (
    <View style={styles.entry} wrap={false}>
      <Text style={styles.entryTitle}>{job.role}</Text>
      <Text style={styles.secondary}>
        {company} — {location}{period}
      </Text>
      {achievements.map((achievement) => (
        <Text key={achievement} style={styles.bullet}>• {achievement}</Text>
      ))}
      <Text style={styles.secondary}>Stack: {job.technologies.join(", ")}</Text>
    </View>
  );
}

function CvDocument() {
  return (
    <Document
      title="CV Aldair Gutierrez - Desarrollador Backend y Automatización"
      author="Aldair Gutierrez"
      subject="Ingeniero de Sistemas, Desarrollador Backend, automatización de procesos, Laravel, Node.js, TypeScript, APIs REST, ePayco, procesamiento de PDF y chatbot de WhatsApp."
      keywords={[
        "Ingeniero de Sistemas", "Desarrollador Backend", "Backend Developer", "Laravel", "PHP",
        "Node.js", "TypeScript", "Express", "APIs REST", "PostgreSQL", "MySQL", "MongoDB",
        "Redis", "Docker", "Azure", "automatización de procesos", "n8n",
        "integración de pasarelas de pago", "ePayco", "chatbot de WhatsApp",
        "procesamiento de PDF", "tareas programadas", "metodologías ágiles",
        "arquitectura de software", "Git", "Livewire", "Prisma",
      ].join(", ")}
    >
      <Page size="LETTER" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>ALDAIR GUTIERREZ</Text>
          <Text style={styles.subtitle}>
            Ingeniero de Sistemas · Desarrollador Backend y Automatización de Procesos
          </Text>
          <Text style={styles.contactLine}>
            Cartagena, Colombia · {contactDetails.email} · WhatsApp {contactDetails.phone}
          </Text>
          <Text style={styles.contactLine}>
            LinkedIn: {contactDetails.linkedin} · {contactDetails.github.replace(/^https?:\/\//, "")} · {contactDetails.website.replace(/^https?:\/\//, "")}
          </Text>
        </View>

        <Section title="PERFIL PROFESIONAL">
          <Text style={styles.paragraph}>{profile}</Text>
        </Section>

        <Section title="HABILIDADES TÉCNICAS">
          {cvSkillLines.map((line) => (
            <Text key={line} style={styles.skillLine}>{line}</Text>
          ))}
        </Section>

        <Section title="EXPERIENCIA LABORAL">
          {workExperience.map((job) => (
            <ExperienceEntry key={job.id} job={job} />
          ))}
        </Section>

        <Text
          fixed
          style={styles.footer}
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </Page>

      <Page size="LETTER" style={styles.page}>
        <Section title="PROYECTOS">
          {selectedProjects.map((project) => (
            <View key={project.slug} style={styles.entry} wrap={false}>
              <Text style={styles.entryTitle}>{project.name}</Text>
              <Text>{project.summary} {project.stack.join(", ")}.</Text>
              {project.demoUrl && (
                <Text style={styles.secondary}>
                  {new URL(project.demoUrl).host}
                </Text>
              )}
              {project.repositoryUrl && (
                <Text style={styles.secondary}>{project.repositoryUrl}</Text>
              )}
            </View>
          ))}
        </Section>

        <Section title="EDUCACIÓN">
          {education.map((item) => (
            <View key={item.id} style={styles.entry} wrap={false}>
              <Text style={styles.entryTitle}>
                {item.degree} — {item.status}
              </Text>
              <Text>{item.institution}</Text>
              <Text style={styles.secondary}>
                {item.location} — {dateRange(item.period)}
              </Text>
              <Text>{item.description}</Text>
            </View>
          ))}
        </Section>

        <Section title="CERTIFICACIONES">
          {certifications.map((certification) => {
            const year = certification.issued.match(/\d{4}/)?.[0];
            return year ? (
              <Text key={certification.id} style={styles.skillLine}>
                {certification.title} — {certification.institution} — {year}
              </Text>
            ) : null;
          })}
        </Section>

        <Section title="IDIOMAS">
          <Text>Español: Nativo · Inglés: Básico</Text>
        </Section>

        <Text
          fixed
          style={styles.footer}
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </Page>
    </Document>
  );
}

export default CvDocument;
