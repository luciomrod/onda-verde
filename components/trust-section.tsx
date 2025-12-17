import { Award, Heart, Users, Clock, Truck, ShieldCheck } from "lucide-react"

export function TrustSection() {
  const features = [
    {
      icon: Award,
      title: "Experiencia y Trayectoria",
      description: "Años brindando el mejor servicio y calidad a nuestros clientes del barrio",
    },
    {
      icon: Heart,
      title: "Calidad Garantizada",
      description: "Seleccionamos cuidadosamente cada producto pensando en vos",
    },
    {
      icon: Users,
      title: "Atención Personalizada",
      description: "Un trato cercano y familiar, como el de toda la vida",
    },
    {
      icon: Clock,
      title: "Horarios Extendidos",
      description: "Abierto todos los días para que no te falte nada",
    },
    {
      icon: Truck,
      title: "Envíos a Domicilio",
      description: "Llevamos tus compras a la puerta de tu casa",
    },
    {
      icon: ShieldCheck,
      title: "Productos Frescos",
      description: "Renovamos nuestro stock diariamente para garantizar frescura",
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Tu Comercio de Confianza</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            En Onda Verde nos enorgullece ser parte de tu día a día, ofreciendo productos frescos y un servicio que te
            hace sentir como en casa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-[#8AA624]/30 transition-all duration-300 hover:shadow-lg"
            >
              <div className="mb-5 inline-block p-4 bg-gradient-to-br from-[#8AA624]/10 to-[#FEA405]/10 rounded-xl group-hover:scale-110 transition-transform">
                <feature.icon className="w-10 h-10 text-[#8AA624]" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#8AA624]">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
