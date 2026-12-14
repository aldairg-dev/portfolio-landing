import Link from "next/link";
import {
  Code2,
  Workflow,
  Container,
  ReceiptText,
  Database,
  MessageCircle,
} from "lucide-react";
import { services } from "@/data/services";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const icons = [Workflow, MessageCircle, Code2, ReceiptText, Database];

export default function Services() {
  return (
    <section id="services" className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-16 max-w-3xl text-center">
          <Badge variant="secondary" className="mb-4">Servicios</Badge>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">
            Backend que no se cae cuando tu negocio crece
          </h2>
          <p className="text-lg text-muted-foreground">
            Arquitectura de APIs, integración de sistemas y automatización de
            procesos con enfoque en seguridad OWASP/JWT, optimización de
            consultas, contenedores, CI/CD, alta disponibilidad y despliegue en
            Azure para negocios en Cartagena y Colombia.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <Card key={service.slug} className="h-full">
                <CardHeader>
                  <Icon className="mb-2 h-7 w-7 text-primary" aria-hidden="true" />
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.summary}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    {service.includes.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="font-semibold">Desde $X COP</p>
                  <Button asChild variant="outline">
                    <Link href={`/servicios/${service.slug}`} prefetch>
                      Ver servicio
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted-foreground">
          Como servicios complementarios también ofrezco desarrollo con Flutter
          y landing pages. n8n se utiliza para automatizaciones cuando el
          proceso lo requiere.
        </p>
      </div>
    </section>
  );
}
