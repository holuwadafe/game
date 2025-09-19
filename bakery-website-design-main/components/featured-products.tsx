import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const featuredProducts = [
  {
    name: "Artisan Sourdough",
    description: "Traditional sourdough bread with a perfect crust and tangy flavor",
    image: "/artisan-sourdough-bread-golden-crust.jpg",
    price: "₦2,500",
  },
  {
    name: "Chocolate Croissants",
    description: "Buttery, flaky pastries filled with rich Belgian chocolate",
    image: "/chocolate-croissants-pastry-golden-brown.jpg",
    price: "₦800",
  },
  {
    name: "Red Velvet Cake",
    description: "Moist red velvet cake with cream cheese frosting",
    image: "/red-velvet-cake-slice-cream-cheese-frosting.jpg",
    price: "₦15,000",
  },
  {
    name: "Fresh Meat Pies",
    description: "Savory meat pies with seasoned beef and vegetables",
    image: "/nigerian-meat-pies-golden-pastry.jpg",
    price: "₦500",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-20 bg-card border-t-8 border-foreground relative">
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-8 gap-4 h-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div key={i} className="bg-foreground"></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6 mb-16">
          <div className="relative inline-block">
            <h2 className="text-5xl lg:text-7xl font-black text-card-foreground uppercase tracking-tighter leading-none">
              FEATURED
              <span className="block text-primary">PRODUCTS</span>
            </h2>
            <div className="absolute -bottom-2 left-0 w-full h-3 bg-foreground"></div>
          </div>
          <div className="bg-background border-4 border-foreground p-6 max-w-3xl mx-auto transform rotate-1 shadow-[6px_6px_0_0_theme(colors.foreground)]">
            <p className="text-xl text-foreground font-bold uppercase tracking-wide">
              HANDCRAFTED DAILY × PREMIUM INGREDIENTS × UNMATCHED QUALITY
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <Card
              key={index}
              className={`bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform hover:scale-105 ${
                index % 2 === 0 ? "rotate-1" : "-rotate-1"
              }`}
            >
              <CardContent className="p-0">
                <div className="aspect-square overflow-hidden border-b-4 border-foreground relative">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 font-black uppercase text-sm border-2 border-foreground">
                    {product.price}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-3">
                    <h3 className="font-black text-xl text-foreground uppercase tracking-wide leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-wide leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    className="w-full bg-foreground hover:bg-primary text-background hover:text-primary-foreground font-black uppercase tracking-wide border-2 border-foreground transform hover:scale-105 transition-all"
                  >
                    ADD TO CART
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-primary border-4 border-foreground p-8 transform -rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)] inline-block">
            <Button
              size="lg"
              className="bg-foreground hover:bg-background text-background hover:text-foreground font-black uppercase tracking-wide px-12 py-6 text-xl border-4 border-background transform hover:scale-105 transition-all"
            >
              VIEW FULL MENU
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
