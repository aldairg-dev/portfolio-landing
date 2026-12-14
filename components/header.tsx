"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Menu, X, Code } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import TrackedDownload from "@/components/tracked-download"

export default function Header() {
  const pathname = usePathname()
  const isEnglish = pathname.startsWith("/en")
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: isEnglish ? "Home" : "Inicio", href: `${isEnglish ? "/en" : "/es"}#home` },
    { name: isEnglish ? "Services" : "Servicios", href: "/es#services" },
    { name: isEnglish ? "Projects" : "Proyectos", href: "/es#projects" },
    { name: isEnglish ? "Stack" : "Tecnologías", href: "/es#skills" },
    { name: isEnglish ? "Contact" : "Contacto", href: "/es#contact" },
  ]

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href={isEnglish ? "/en" : "/es"} className="flex items-center gap-2 text-xl font-bold">
          <Code className="h-6 w-6" />
          <span className="hidden sm:inline-block">Aldair Gutierrez</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="text-sm font-medium transition-colors hover:text-primary">
              {item.name}
            </Link>
          ))}
          <Button asChild size="sm" variant="outline">
            <TrackedDownload>
              {isEnglish ? "Download CV" : "Descargar CV"}
            </TrackedDownload>
          </Button>
          <Link href={isEnglish ? "/es" : "/en"} lang={isEnglish ? "es" : "en"} className="text-sm font-medium underline underline-offset-4">
            {isEnglish ? "ES" : "EN"}
          </Link>
          <ThemeToggle />
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
          <Button asChild size="sm" variant="outline">
            <TrackedDownload>
              CV
            </TrackedDownload>
          </Button>
          <Link href={isEnglish ? "/es" : "/en"} lang={isEnglish ? "es" : "en"} className="text-sm font-medium underline underline-offset-4">
            {isEnglish ? "ES" : "EN"}
          </Link>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-background border-b"
          >
            <div className="container mx-auto py-4 px-4">
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-sm font-medium py-2 transition-colors hover:text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

