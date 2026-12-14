"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote, ExternalLink } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { testimonials } from "@/data/testimonials";

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const initials = testimonial.name.split(" ").map((part) => part[0]).join("").slice(0, 2);

  return (
    <Card className="group h-full transition-all duration-300 hover:shadow-xl">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <Quote className="h-8 w-8 text-primary/20 transition-colors group-hover:text-primary/40" />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-1 text-sm font-semibold">{testimonial.rating}</span>
            </div>
          </div>
          <div>
            {testimonial.linkedinUrl ? (
              <Link href={testimonial.linkedinUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-primary">
                {testimonial.name}
              </Link>
            ) : (
              <div className="font-semibold">{testimonial.name}</div>
            )}
            <p className="mt-1 text-sm text-muted-foreground">{testimonial.role}</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3 text-sm">
            <span className="font-medium text-primary">Proyecto: </span>
            <span>{testimonial.project}</span>
          </div>
          <blockquote className={`${expanded ? "" : "line-clamp-3"} leading-relaxed text-muted-foreground`}>
            "{testimonial.text}"
          </blockquote>
          {testimonial.text.length > 180 && (
            <button type="button" onClick={() => setExpanded((value) => !value)} className="text-sm font-medium text-primary hover:underline">
              {expanded ? "Leer menos" : "Leer más"}
            </button>
          )}
          <div className="flex items-center gap-3 border-t pt-4">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary/10 font-semibold text-primary">{initials}</AvatarFallback>
            </Avatar>
            <time className="text-sm text-muted-foreground" dateTime={testimonial.datePublished}>
              {testimonial.rating} · {testimonial.date}
            </time>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <motion.div className="mb-16 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <Badge variant="secondary" className="mb-4">Testimonios</Badge>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">Lo que dicen mis Colaboradores</h2>
          <p className="mx-auto max-w-3xl text-xl text-muted-foreground">Reseñas verificadas de mis servicios en LinkedIn, escritas por desarrolladores que han trabajado conmigo.</p>
          <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-6">
            <div><div className="text-3xl font-bold text-primary">4.9/5</div><div className="mt-1 text-sm text-muted-foreground">valoración promedio</div></div>
            <div><div className="text-3xl font-bold text-primary">6</div><div className="mt-1 text-sm text-muted-foreground">reseñas verificadas en LinkedIn</div></div>
          </div>
          <Link href="https://www.linkedin.com/in/aldair-gutierrez-guerrero" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">
            Ver reseñas en LinkedIn
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        <motion.div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3" initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
