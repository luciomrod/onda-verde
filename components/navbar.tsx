"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setIsMenuOpen(false)
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#8AA624] shadow-lg" : "bg-[#8AA624]"
      }`}
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-white/30 rounded-lg p-1 cursor-pointer"
            aria-label="Volver al inicio de la página"
          >
            <Image
              src="/onda-verde-logo.jpg"
              alt="Onda Verde - Verdulería, Frutería y Carnicería en Córdoba"
              width={140}
              height={47}
              className="h-12 w-auto"
              priority
            />
          </button>

          <div className="hidden md:flex items-center gap-2" role="menubar">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-white hover:bg-white/10 px-4 py-2 rounded-lg transition-all font-medium"
              role="menuitem"
              aria-label="Ir a la sección de inicio"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("productos")}
              className="text-white hover:bg-white/10 px-4 py-2 rounded-lg transition-all font-medium"
              role="menuitem"
              aria-label="Ir a la sección de productos"
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="text-white hover:bg-white/10 px-4 py-2 rounded-lg transition-all font-medium"
              role="menuitem"
              aria-label="Ir a la sección de contacto"
            >
              Contacto
            </button>
            <button
              onClick={() => window.open("https://wa.me/5491112345678", "_blank")}
              className="bg-[#FEA405] hover:bg-[#e59404] text-white font-semibold px-6 py-2.5 rounded-lg transition-all ml-2 shadow-md hover:shadow-lg"
              role="menuitem"
              aria-label="Contactar por WhatsApp, abre en nueva pestaña"
            >
              WhatsApp
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-all"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2" role="menu" aria-label="Menú de navegación móvil">
            <button
              onClick={() => scrollToSection("inicio")}
              className="block w-full text-left text-white hover:bg-white/10 font-medium py-3 px-4 rounded-lg transition-all"
              role="menuitem"
            >
              Inicio
            </button>
            <button
              onClick={() => scrollToSection("productos")}
              className="block w-full text-left text-white hover:bg-white/10 font-medium py-3 px-4 rounded-lg transition-all"
              role="menuitem"
            >
              Productos
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="block w-full text-left text-white hover:bg-white/10 font-medium py-3 px-4 rounded-lg transition-all"
              role="menuitem"
            >
              Contacto
            </button>
            <button
              onClick={() => window.open("https://wa.me/5491112345678", "_blank")}
              className="w-full bg-[#FEA405] hover:bg-[#e59404] text-white font-semibold py-3 px-4 rounded-lg transition-all shadow-md"
              role="menuitem"
            >
              WhatsApp
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
