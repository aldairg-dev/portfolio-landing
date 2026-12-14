import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};

  return {
    title: `${project.name} | Caso de estudio`,
    description: `${project.summary} Caso de estudio de desarrollo backend en Cartagena, Colombia.`,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: `${project.name} | Caso de estudio`,
      description: project.summary,
      images: project.captures[0]
        ? [{ url: project.captures[0].src, alt: project.captures[0].alt }]
        : ["/og-image.png"],
    },
  };
}

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <main className="container mx-auto max-w-5xl px-4 py-16">
      <Link href="/es#projects" className="mb-8 inline-block underline underline-offset-4">
        Volver a proyectos
      </Link>
      <header className="mb-12">
        <Badge variant="secondary" className="mb-4">Caso de estudio</Badge>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">{project.name}</h1>
        <p className="max-w-3xl text-xl text-muted-foreground">{project.summary}</p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {[
          ["Contexto", project.context],
          ["Problema", project.problem],
          ["Solución", project.solution],
          ["Decisión técnica clave", project.keyDecision],
          ["Resultados", project.results.join(" ")],
        ].map(([title, detail]) => (
          <section key={title} className="rounded-xl border bg-card p-6">
            <h2 className="mb-3 text-xl font-semibold">{title}</h2>
            <p className="leading-relaxed text-muted-foreground">{detail}</p>
          </section>
        ))}
      </div>

      {project.automation && (
        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold">Flujo</h2>
          <div className="grid gap-3 sm:grid-cols-4">
            {["Disparador", "Procesamiento", "Validación", "Acción / Alerta"].map((step) => (
              <div key={step} className="rounded-xl border bg-card p-5 text-center font-medium">
                {step}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold">Stack</h2>
        {project.stack.length ? (
          <div className="flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <Badge key={technology} variant="outline">{technology}</Badge>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Stack por documentar.</p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold">Capturas</h2>
        {project.captures.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {project.captures.map((capture) => (
              <Image
                key={capture.src}
                src={capture.src}
                alt={capture.alt}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-auto w-full rounded-xl border object-cover"
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
            Capturas próximamente
          </p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold">Enlaces</h2>
        <div className="flex flex-wrap gap-4">
          {project.demoUrl && (
            <Link href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Ver demo
            </Link>
          )}
          {project.repositoryUrl && (
            <Link href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Ver repositorio
            </Link>
          )}
          {!project.demoUrl && !project.repositoryUrl && (
            <p className="text-muted-foreground">Enlaces pendientes de publicar.</p>
          )}
        </div>
      </section>
    </main>
  );
}
