import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export function ProductsSection() {
  const products = [
    {
      image: "/verdura.jpg",
      title: "Verduras y Frutas",
      description: "Frescas y de temporada. Seleccionamos lo mejor para tu mesa todos los días.",
    },
    {
      image: "/carne.jpg",
      title: "Carnes",
      description: "Vaca, pollo y cerdo de primera calidad. Cortes frescos realizados en el momento.",
    },
    {
      image: "/almacen.jpg",
      title: "Almacén",
      description: "Artículos esenciales para tu hogar. Todo lo que necesitás en un solo lugar.",
    },
  ]

  return (
    <section id="productos" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Nuestros Productos</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Todo lo que necesitás para tu hogar, con la calidad y frescura de siempre
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <CardContent className="p-0">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 right-4 text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
                    {product.title}
                  </h3>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground text-base leading-relaxed">{product.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
