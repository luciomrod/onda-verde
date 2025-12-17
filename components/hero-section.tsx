"use client"

import Image from "next/image"
import { MessageCircle, Truck } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative pt-20">
      <div className="relative w-full h-[450px] md:h-[550px] lg:h-[650px]">
        <Image src="/onda-verde-banner.png" alt="Onda Verde Banner" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 text-balance drop-shadow-lg">
              Calidad y frescura todos los días
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-10 max-w-3xl mx-auto text-pretty drop-shadow-md">
              Verduras, frutas, carnes frescas y artículos de almacén. Tu comercio de confianza en el barrio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() =>
                  window.open("https://wa.me/5491112345678?text=Hola!%20Quiero%20hacer%20un%20pedido", "_blank")
                }
                className="bg-[#8AA624] hover:bg-[#7a951f] text-white font-bold text-lg px-8 py-4 rounded-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <MessageCircle className="h-6 w-6" />
                Consultar por WhatsApp
              </button>
              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/5491112345678?text=Hola!%20Quiero%20consultar%20por%20envío%20a%20domicilio",
                    "_blank",
                  )
                }
                className="bg-[#FEA405] hover:bg-[#e59404] text-white font-bold text-lg px-8 py-4 rounded-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Truck className="h-6 w-6" />
                Envíos a Domicilio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
