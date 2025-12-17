"use client"

import Image from "next/image"
import { Instagram, Facebook, MapPin } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-[#8AA624] text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center gap-8">
            <button
              onClick={scrollToTop}
              className="hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-white/30 rounded-lg p-2"
              aria-label="Volver al inicio"
            >
              <Image src="/onda-verde-logo.jpg" alt="Onda Verde" width={120} height={40} className="h-12 w-auto" />
            </button>

            <div>
              <p className="text-xl md:text-2xl font-bold mb-2">Onda Verde</p>
              <p className="text-white/90 text-lg">Calidad y frescura de siempre</p>
            </div>

            <div className="flex items-center gap-2 text-white/90">
              <MapPin className="h-5 w-5" />
              <p>Justo José de Urquiza 131, Centro, Córdoba, Argentina</p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => window.open("https://instagram.com", "_blank")}
                className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </button>
              <button
                onClick={() => window.open("https://facebook.com", "_blank")}
                className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </button>
            </div>

            <div className="pt-8 border-t border-white/20 w-full">
              <p className="text-sm text-white/80">
                © {new Date().getFullYear()} Onda Verde. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
