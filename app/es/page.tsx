import { MotionConfig } from "framer-motion";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Experience from "@/components/experience";
import Contact from "@/components/contact";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Desarrollador Backend y Automatización de Procesos | Laravel, Node.js, n8n | Cartagena, Colombia",
  description:
    "Desarrollador Backend y Automatización de Procesos | Laravel, Node.js, n8n | Cartagena, Colombia.",
  alternates: {
    canonical: "/es",
    languages: { es: "/es", en: "/en", "x-default": "/es" },
  },
  openGraph: {
    title: "Desarrollador Backend y Automatización de Procesos | Laravel, Node.js, n8n | Cartagena, Colombia",
    description:
      "Desarrollador Backend y Automatización de Procesos | Laravel, Node.js, n8n | Cartagena, Colombia.",
    url: "/es",
    locale: "es_CO",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function SpanishHome() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <div className="min-h-screen bg-background flex flex-col">
          <Header />
          <main className="flex-1">
            <Hero />
            <Experience />
            <Services />
            <Projects />
            <Skills />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
