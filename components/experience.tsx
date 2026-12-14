"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Award, Briefcase, Building, Calendar, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import Link from "next/link";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { workExperience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <motion.div className="mb-16 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <Badge variant="secondary" className="mb-4">Mi Trayectoria</Badge>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">Experiencia & <span className="text-primary">Formación</span></h2>
          <p className="mx-auto max-w-3xl text-xl text-muted-foreground">Mi crecimiento profesional y académico reflejado en proyectos reales, certificaciones reconocidas y una formación continua en tecnologías backend.</p>
        </motion.div>

        <Tabs defaultValue="work" className="mx-auto w-full max-w-6xl">
          <TabsList className="mb-8 grid w-full grid-cols-3">
            <TabsTrigger value="work" className="flex items-center gap-2"><Briefcase className="h-4 w-4" /><span className="hidden sm:inline">Experiencia</span></TabsTrigger>
            <TabsTrigger value="education" className="flex items-center gap-2"><GraduationCap className="h-4 w-4" /><span className="hidden sm:inline">Educación</span></TabsTrigger>
            <TabsTrigger value="certifications" className="flex items-center gap-2"><Award className="h-4 w-4" /><span className="hidden sm:inline">Certificaciones</span></TabsTrigger>
          </TabsList>

          <TabsContent value="work" className="space-y-8">
            {workExperience.map((job) => (
              <Card key={job.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3"><Building className="h-5 w-5 text-primary" /><Badge variant="outline" className="border-primary text-primary">{job.type}</Badge></div>
                      <CardTitle className="mb-2 text-xl md:text-2xl">{job.role}</CardTitle>
                      <CardDescription className="text-base"><span className="mb-1 flex items-center gap-2"><Building className="h-4 w-4" />{job.company}</span><span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{job.location}</span></CardDescription>
                    </div>
                    {job.period && <div className="flex items-center gap-2 self-start rounded-lg bg-background px-3 py-2 text-sm text-muted-foreground"><Calendar className="h-4 w-4" />{job.period}</div>}
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="mb-6 leading-relaxed text-muted-foreground">{job.description}</p>
                  <div className="mb-6"><h4 className="mb-3 font-semibold">Tecnologías</h4><div className="flex flex-wrap gap-2">{job.technologies.map((technology) => <Badge key={technology} variant="secondary">{technology}</Badge>)}</div></div>
                  <div><h4 className="mb-3 font-semibold text-primary">Logros Destacados</h4><ul className="space-y-2">{job.achievements.map((achievement) => <li key={achievement} className="flex items-start gap-2"><span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary" /><span className="text-sm">{achievement}</span></li>)}</ul></div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="education" className="space-y-8">
            {education.map((edu) => (
              <Card key={edu.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                <CardHeader className="bg-gradient-to-r from-accent/5 to-primary/5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex-1"><div className="mb-2 flex items-center gap-3"><GraduationCap className="h-5 w-5 text-primary" /><Badge variant={edu.status === "Graduado" ? "default" : "secondary"}>{edu.status}</Badge></div><CardTitle className="mb-2 text-xl md:text-2xl">{edu.degree}</CardTitle><CardDescription className="text-base"><span className="mb-1 flex items-center gap-2"><Building className="h-4 w-4" />{edu.institution}</span><span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{edu.location}</span></CardDescription></div>
                    <div className="flex items-center gap-2 self-start rounded-lg bg-background px-3 py-2 text-sm text-muted-foreground"><Calendar className="h-4 w-4" />{edu.period}</div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6"><p className="leading-relaxed text-muted-foreground">{edu.description}</p></CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="certifications">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {certifications.map((cert) => (
                <Card key={cert.id} className="group h-full transition-all duration-300 hover:shadow-lg">
                  <CardHeader><div className="mb-3 flex items-start gap-3"><Award className="mt-1 h-5 w-5 text-primary" /><Badge variant="secondary" className="text-xs">{cert.category}</Badge></div><CardTitle className="text-lg transition-colors group-hover:text-primary">{cert.title}</CardTitle><CardDescription><span className="mb-1 flex items-center gap-2"><Building className="h-4 w-4" />{cert.institution}</span><span className="flex items-center gap-2"><Calendar className="h-4 w-4" />{cert.issued}</span></CardDescription></CardHeader>
                  <CardContent><p className="mb-4 text-sm leading-relaxed text-muted-foreground">{cert.description}</p><div className="mb-4 flex flex-wrap gap-1">{cert.skills.map((skill) => <Badge key={skill} variant="outline" className="text-xs">{skill}</Badge>)}</div><Button asChild variant="outline" size="sm" className="w-full"><Link href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">Ver Certificación<ExternalLink className="ml-2 h-3 w-3" /></Link></Button></CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
