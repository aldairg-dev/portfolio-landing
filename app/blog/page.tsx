import type { Metadata } from "next";
import DraftArticle from "@/content/blog/primer-articulo.mdx";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notas técnicas sobre arquitectura de APIs, backend, automatización y despliegues.",
  alternates: { canonical: "/blog" },
  robots: { index: false, follow: true },
};

export default function BlogPage() {
  return (
    <main className="container mx-auto max-w-4xl px-4 py-16">
      <header className="mb-10">
        <h1 className="mb-4 text-4xl font-bold">Blog técnico</h1>
        <p className="text-lg text-muted-foreground">
          Plantilla para publicar aprendizajes de proyectos reales.
        </p>
      </header>
      <article className="rounded-xl border bg-card p-6">
        <p className="mb-2 text-sm font-medium text-primary">BORRADOR — NO PUBLICAR</p>
        <div className="mt-6 border-t pt-6">
          <DraftArticle
            components={{
              h1: (props) => <h2 className="mb-3 text-2xl font-semibold" {...props} />,
            }}
          />
        </div>
      </article>
    </main>
  );
}
