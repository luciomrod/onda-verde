"use client"

import { MessageCircle, MapPin, Clock, Truck } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Visitanos o Contactanos</h2>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Estamos para ayudarte. Consultá precios, disponibilidad o hacé tu pedido por WhatsApp
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-[#8AA624]/10 to-[#8AA624]/5 p-8 rounded-2xl border border-[#8AA624]/20">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#8AA624] rounded-xl" aria-hidden="true">
                  <MapPin className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-[#8AA624]">Ubicación</h3>
                  <address className="text-muted-foreground leading-relaxed not-italic">
                    Justo José de Urquiza 131
                    <br />
                    Barrio Centro
                    <br />
                    Córdoba, Argentina
                  </address>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#FEA405]/10 to-[#FEA405]/5 p-8 rounded-2xl border border-[#FEA405]/20">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#FEA405] rounded-xl" aria-hidden="true">
                  <Clock className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-[#FEA405]">Horarios</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <time>Lunes a Viernes: 8:00 - 22:00</time>
                    <br />
                    <time>Sábado: 9:00 - 22:00</time>
                    <br />
                    <time>Domingo: 9:00 - 14:00</time>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <div className="relative w-full h-0 pb-[56.25%] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11453.520520323702!2d-64.2007229490339!3d-31.409937320965188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432991841578229%3A0xd61925f05adae9c7!2sOnda%20Verde!5e0!3m2!1ses!2sar!4v1765951162304!5m2!1ses!2sar"
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Onda Verde en Google Maps - Justo José de Urquiza 131, Centro, Córdoba"
                aria-label="Mapa de ubicación de Onda Verde"
              />
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Justo José de Urquiza 131, Barrio Centro, Córdoba, Argentina
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-3xl border border-gray-200 shadow-lg">
            <div className="text-center mb-8">
              <div className="inline-block p-4 bg-[#8AA624]/10 rounded-2xl mb-4" aria-hidden="true">
                <MessageCircle className="w-14 h-14 text-[#8AA624]" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">¿Listo para hacer tu pedido?</h3>
              <p className="text-muted-foreground text-lg">Escribinos por WhatsApp y te respondemos al instante</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() =>
                  window.open("https://wa.me/5491112345678?text=Hola!%20Quiero%20hacer%20un%20pedido", "_blank")
                }
                className="bg-[#8AA624] hover:bg-[#7a951f] text-white font-bold text-lg px-10 py-5 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center gap-3"
                aria-label="Consultar por WhatsApp para hacer un pedido, abre en nueva pestaña"
              >
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
                Consultar por WhatsApp
              </button>

              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/5491112345678?text=Hola!%20Quiero%20consultar%20por%20envío%20a%20domicilio",
                    "_blank",
                  )
                }
                className="bg-[#FEA405] hover:bg-[#e59404] text-white font-bold text-lg px-10 py-5 rounded-xl transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center gap-3"
                aria-label="Solicitar envío a domicilio por WhatsApp, abre en nueva pestaña"
              >
                <Truck className="h-6 w-6" aria-hidden="true" />
                Solicitar Envío a Domicilio
              </button>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Realizamos envíos a domicilio en toda la zona de Córdoba
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
