import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const menuCategories = [
  {
    name: "Fresh Breads",
    items: [
      {
        name: "Artisan Sourdough",
        description: "Traditional sourdough with perfect crust and tangy flavor",
        price: "₦2,500",
        image: "/artisan-sourdough-bread-golden-crust.jpg",
        popular: true,
      },
      {
        name: "Whole Wheat Bread",
        description: "Nutritious whole grain bread, perfect for daily meals",
        price: "₦1,800",
        image: "/whole-wheat-bread-sliced.jpg",
      },
      {
        name: "Coconut Bread",
        description: "Sweet coconut-flavored bread, a Nigerian favorite",
        price: "₦2,200",
        image: "/coconut-bread-nigerian-style.jpg",
      },
      {
        name: "Agege Bread",
        description: "Soft, fluffy white bread perfect for sandwiches",
        price: "₦1,500",
        image: "/agege-bread-soft-white.jpg",
      },
    ],
  },
  {
    name: "Pastries & Croissants",
    items: [
      {
        name: "Chocolate Croissants",
        description: "Buttery, flaky pastries filled with rich Belgian chocolate",
        price: "₦800",
        image: "/chocolate-croissants-pastry-golden-brown.jpg",
        popular: true,
      },
      {
        name: "Almond Croissants",
        description: "Classic French croissants with sweet almond filling",
        price: "₦900",
        image: "/almond-croissants-french-style.jpg",
      },
      {
        name: "Chin Chin",
        description: "Crispy Nigerian snack, perfectly sweetened",
        price: "₦600",
        image: "/chin-chin-nigerian-snack.jpg",
      },
      {
        name: "Puff Puff",
        description: "Soft, round Nigerian doughnuts, lightly sweetened",
        price: "₦400",
        image: "/puff-puff-nigerian-doughnuts.jpg",
      },
    ],
  },
  {
    name: "Celebration Cakes",
    items: [
      {
        name: "Red Velvet Cake",
        description: "Moist red velvet with cream cheese frosting",
        price: "₦15,000",
        image: "/red-velvet-cake-slice-cream-cheese-frosting.jpg",
        popular: true,
      },
      {
        name: "Chocolate Fudge Cake",
        description: "Rich chocolate cake with decadent fudge layers",
        price: "₦18,000",
        image: "/chocolate-fudge-cake-layers.jpg",
      },
      {
        name: "Vanilla Sponge Cake",
        description: "Light, airy sponge cake with vanilla buttercream",
        price: "₦12,000",
        image: "/vanilla-sponge-cake-buttercream.jpg",
      },
      {
        name: "Fruit Cake",
        description: "Traditional fruit cake with mixed dried fruits and nuts",
        price: "₦20,000",
        image: "/fruit-cake-traditional-nigerian.jpg",
      },
    ],
  },
  {
    name: "Savory Items",
    items: [
      {
        name: "Meat Pies",
        description: "Flaky pastry filled with seasoned beef and vegetables",
        price: "₦500",
        image: "/nigerian-meat-pies-golden-pastry.jpg",
        popular: true,
      },
      {
        name: "Chicken Pies",
        description: "Tender chicken and vegetables in golden pastry",
        price: "₦600",
        image: "/chicken-pies-golden-crust.jpg",
      },
      {
        name: "Fish Rolls",
        description: "Spiced fish filling wrapped in soft dough",
        price: "₦450",
        image: "/fish-rolls-nigerian-snack.jpg",
      },
      {
        name: "Sausage Rolls",
        description: "Juicy sausage wrapped in flaky puff pastry",
        price: "₦550",
        image: "/sausage-rolls-puff-pastry.jpg",
      },
    ],
  },
]

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <section className="py-20 bg-background relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-20 w-32 h-32 bg-primary transform rotate-45"></div>
            <div className="absolute top-40 right-32 w-24 h-24 bg-foreground transform -rotate-12"></div>
            <div className="absolute bottom-32 left-1/3 w-20 h-20 bg-primary"></div>
            <div className="absolute bottom-20 right-1/4 w-28 h-28 bg-foreground transform rotate-30"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="space-y-8">
              <div className="relative inline-block">
                <h1 className="text-6xl lg:text-8xl xl:text-9xl font-black text-foreground leading-none tracking-tighter uppercase">
                  OUR
                  <span className="block text-primary relative">
                    MENU
                    <div className="absolute -bottom-3 left-0 w-full h-4 bg-foreground"></div>
                  </span>
                </h1>
                <div className="absolute -top-8 -right-8 w-16 h-16 bg-primary border-4 border-foreground transform rotate-12"></div>
              </div>

              <div className="bg-card border-4 border-foreground p-8 max-w-4xl mx-auto transform -rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                <p className="text-2xl text-card-foreground font-black uppercase tracking-wide leading-tight">
                  FRESH BAKED DAILY × TRADITIONAL RECIPES × PREMIUM INGREDIENTS
                </p>
              </div>
            </div>
          </div>
        </section>

        {menuCategories.map((category, categoryIndex) => (
          <section
            key={categoryIndex}
            className={`py-20 border-t-8 border-foreground relative ${
              categoryIndex % 2 === 0 ? "bg-background" : "bg-card"
            }`}
          >
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-10 gap-2 h-full">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div key={i} className="bg-foreground"></div>
                ))}
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center space-y-8 mb-16">
                <div className="relative inline-block">
                  <h2 className="text-5xl lg:text-7xl font-black text-foreground uppercase tracking-tighter leading-none">
                    {category.name.split(" ").map((word, i) => (
                      <span key={i} className={`block ${i % 2 === 1 ? "text-primary" : ""}`}>
                        {word}
                        {i % 2 === 1 && <div className="absolute -bottom-2 left-0 w-full h-3 bg-foreground"></div>}
                      </span>
                    ))}
                  </h2>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {category.items.map((item, itemIndex) => (
                  <Card
                    key={itemIndex}
                    className={`bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform hover:scale-105 ${
                      itemIndex % 2 === 0 ? "rotate-1" : "-rotate-1"
                    }`}
                  >
                    <CardContent className="p-0">
                      <div className="relative aspect-square overflow-hidden border-b-4 border-foreground">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        {item.popular && (
                          <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground font-black uppercase tracking-wide border-2 border-foreground px-3 py-1">
                            POPULAR
                          </Badge>
                        )}
                        <div className="absolute bottom-4 right-4 bg-foreground text-background px-4 py-2 font-black text-xl border-2 border-primary">
                          {item.price}
                        </div>
                      </div>
                      <div className="p-6 space-y-4">
                        <div className="space-y-3">
                          <h3 className="font-black text-xl text-foreground uppercase tracking-wide leading-tight">
                            {item.name}
                          </h3>
                          <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          className="w-full bg-primary hover:bg-foreground text-primary-foreground hover:text-background font-black uppercase tracking-wide border-2 border-foreground transform hover:scale-105 transition-all py-3"
                        >
                          ADD TO CART
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="py-20 bg-primary border-t-8 border-foreground relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-40 h-40 bg-foreground transform rotate-45"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-background transform -rotate-12"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-foreground"></div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="space-y-12">
              <div className="relative inline-block">
                <h2 className="text-5xl lg:text-7xl font-black text-primary-foreground uppercase tracking-tighter leading-none">
                  READY TO
                  <span className="block relative">
                    ORDER?
                    <div className="absolute -bottom-3 left-0 w-full h-4 bg-background"></div>
                  </span>
                </h2>
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-background border-4 border-foreground"></div>
              </div>

              <div className="bg-background border-4 border-foreground p-8 max-w-4xl mx-auto transform rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                <p className="text-xl text-foreground font-bold uppercase tracking-wide leading-tight">
                  CONTACT US × VISIT OUR BAKERY × CUSTOM ORDERS AVAILABLE
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 justify-center">
                <div className="bg-foreground border-4 border-background p-6 transform -rotate-1 shadow-[6px_6px_0_0_theme(colors.background)]">
                  <Button
                    size="lg"
                    className="bg-background text-foreground hover:bg-primary hover:text-primary-foreground font-black uppercase tracking-wide px-12 py-6 text-xl border-4 border-primary transform hover:scale-105 transition-all"
                  >
                    PLACE ORDER NOW
                  </Button>
                </div>
                <div className="bg-background border-4 border-foreground p-6 transform rotate-1 shadow-[6px_6px_0_0_theme(colors.foreground)]">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-foreground text-primary-foreground hover:text-background font-black uppercase tracking-wide px-12 py-6 text-xl border-4 border-foreground transform hover:scale-105 transition-all"
                  >
                    CUSTOM ORDERS
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
