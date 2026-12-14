import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getService(params.slug);
  if (!service) return {};

  return {
    title: `${service.title} en Cartagena y Colombia`,
    description: service.description.slice(0, 155),
    keywords: service.keywords,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: { title: service.title, description: service.description },
  };
}

export default function ServicePage({ params }: Props) {
  const service = getService(params.slug);
  if (!service) notFound();

  return (
    <main className="container mx-auto max-w-4xl px-4 py-16">
      <Link href="/es#services" className="mb-8 inline-block underline underline-offset-4">
        Volver a servicios
      </Link>
      <header className="mb-10">
        <Badge variant="secondary" className="mb-4">Servicio desde Cartagena, Colombia</Badge>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">{service.title}</h1>
        <p className="text-xl text-muted-foreground">{service.summary}</p>
      </header>
      <p className="mb-10 text-lg leading-relaxed">{service.description}</p>
      <section className="mb-10 rounded-xl border bg-card p-6">
        <h2 className="mb-4 text-2xl font-semibold">Qué incluye</h2>
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
          {service.includes.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <p className="mb-8 text-2xl font-semibold">Desde $X COP</p>
      <Button asChild size="lg">
        <Link href="/es#contact">Solicitar cotización</Link>
      </Button>
    </main>
  );
}
