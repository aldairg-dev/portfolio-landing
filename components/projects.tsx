"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ProjectAnalyticsLink from "@/components/analytics-link";

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (project.captures.length < 2) return;
    const interval = window.setInterval(() => {
      setCurrentImageIndex((previous) => (previous + 1) % project.captures.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [project.captures.length]);

  return (
    <article key={project.slug} className="overflow-hidden rounded-2xl border bg-card">
      {project.captures.length ? (
        <div className="relative aspect-video overflow-hidden border-b bg-muted/40">
          {project.captures.map((capture, index) => (
            <Image
              key={capture.src}
              src={capture.src}
              alt={capture.alt}
              width={1200}
              height={800}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === currentImageIndex ? "opacity-100" : "opacity-0"}`}
              priority={index === 0}
            />
          ))}
        </div>
      ) : project.automation ? (
        <div className="border-b bg-muted/40 p-5" aria-label={`Diagrama de flujo de ${project.name}`}>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium sm:flex-nowrap">
            {["Disparador", "Procesamiento", "Validación", "Acción / Alerta"].map((step, index) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-full border bg-background px-3 py-2">{step}</span>
                {index < 3 && <span className="text-muted-foreground" aria-hidden="true">→</span>}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex aspect-video items-center justify-center border-b border-dashed bg-muted/40 text-muted-foreground">
          Capturas próximamente
        </div>
      )}
      <div className="space-y-5 p-6">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge>{project.status}</Badge>
            {project.freelance && <Badge variant="outline">Cliente freelance</Badge>}
          </div>
          <h3 className="mb-2 text-2xl font-semibold">{project.name}</h3>
          <p className="text-muted-foreground">{project.problem}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 6).map((technology) => (
            <Badge key={technology} variant="secondary">{technology}</Badge>
          ))}
        </div>
        {project.status === "En desarrollo" ? (
          <p className="text-sm text-muted-foreground">Caso de estudio próximamente.</p>
        ) : (
          <Button asChild>
            <ProjectAnalyticsLink href={`/proyectos/${project.slug}`} projectName={project.name}>Ver proyecto</ProjectAnalyticsLink>
          </Button>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const automationProjects = projects.filter((project) => project.category === "automation");
  const applicationProjects = projects.filter((project) => project.category === "application");
  const renderProject = (project: (typeof projects)[number]) => (
    <ProjectCard key={project.slug} project={project} />
  );

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-16 max-w-3xl text-center">
          <Badge variant="secondary" className="mb-4">Casos de estudio</Badge>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">
            Casos reales: problema → solución → resultado
          </h2>
          <p className="text-lg text-muted-foreground">
            Conoce el contexto, las decisiones técnicas y los resultados
            verificables de cada proyecto.
          </p>
        </header>

        <div className="mb-14">
          <h3 className="mb-3 text-2xl font-semibold">Automatizaciones para empresas</h3>
          <p className="mb-8 text-muted-foreground">Procesos que antes eran manuales y hoy funcionan solos.</p>
          <div className="grid gap-8 lg:grid-cols-2">{automationProjects.map(renderProject)}</div>
        </div>
        <div>
          <h3 className="mb-3 text-2xl font-semibold">Aplicaciones y plataformas</h3>
          <p className="mb-8 text-muted-foreground">Productos web y móviles construidos para resolver necesidades reales.</p>
          <div className="grid gap-8 lg:grid-cols-2">{applicationProjects.map(renderProject)}</div>
        </div>
      </div>
    </section>
  );
}
