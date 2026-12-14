import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import TrackedDownload from "@/components/tracked-download";

const identity = "Backend Developer | APIs, Laravel & Node.js | Cartagena, Colombia";

export const metadata: Metadata = {
  title: identity,
  description:
    "Backend Developer | APIs, Laravel & Node.js | Cartagena, Colombia. I build secure APIs, integrations, and automations for growing businesses.",
  alternates: {
    canonical: "/en",
    languages: { es: "/es", en: "/en", "x-default": "/es" },
  },
  openGraph: {
    title: identity,
    description:
      "I build secure APIs, integrations, and automations for growing businesses.",
    locale: "en_US",
    type: "website",
    url: "/en",
  },
  twitter: {
    card: "summary_large_image",
    title: identity,
    description:
      "I build secure APIs, integrations, and automations for growing businesses.",
    images: ["/og-image.png"],
  },
};

export default function EnglishHome() {
  return (
    <div lang="en" className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="container relative z-10 mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
            <div>
              <p className="mb-6 inline-flex rounded-full bg-secondary px-4 py-2 text-sm">
                Available for projects starting January 2027
              </p>
              <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
                {identity}
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                I build the backend and automations that help your business run
                smoothly: secure APIs, integrations, and reliable deployments.
                My work focuses on API architecture, system integration,
                process automation, OWASP/JWT security, maintainable code, and
                automated testing.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href="/es#contact">Let&apos;s discuss your project</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <TrackedDownload>
                    Download CV (PDF)
                  </TrackedDownload>
                </Button>
              </div>
            </div>
            <Image
              src="/image-dashboard.jpg"
              alt="Backend developer portfolio dashboard with software project interface"
              width={500}
              height={500}
              priority
              className="mx-auto rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </section>
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto grid gap-8 px-4 md:grid-cols-3">
            {[
              ["Case studies", "Explore backend, web, and automation work."],
              ["Services", "APIs, n8n automation, DevOps, and DIAN e-invoicing."],
              ["Technical approach", "Reliable deployments, containers, and query optimization."],
            ].map(([title, detail]) => (
              <article key={title} className="rounded-xl border bg-card p-6">
                <h2 className="mb-3 text-xl font-semibold">{title}</h2>
                <p className="mb-4 text-muted-foreground">{detail}</p>
                <Link className="font-medium underline underline-offset-4" href="/es">
                  View the Spanish portfolio
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
