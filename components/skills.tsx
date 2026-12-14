import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { skillGroups as groups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <Badge variant="secondary" className="mb-4">Stack tecnológico</Badge>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">Mi stack en producción</h2>
        </header>

        <div className="space-y-10">
          {groups.map((group) => (
            <section key={group.title}>
              <h3 className="mb-5 text-2xl font-semibold">{group.title}</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {group.technologies.map((technology) => (
                  <article key={technology.name} className="rounded-xl border bg-card p-5">
                    <h4 className="mb-2 text-lg font-semibold">{technology.name}</h4>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{technology.description}</p>
                    {technology.usedIn.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {technology.usedIn.map((item) => (
                          <Link key={`${technology.name}-${item.label}`} href={item.href}>
                            <Badge variant="secondary" className="cursor-pointer">Usado en: {item.label}</Badge>
                          </Link>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
