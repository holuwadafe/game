import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-background min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary transform rotate-12"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-foreground transform -rotate-45"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-primary"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 bg-foreground transform rotate-45"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6">
              <div className="relative">
                <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black text-foreground leading-none tracking-tighter uppercase">
                  FRESH
                  <span className="block text-primary relative">
                    BAKED
                    <div className="absolute -bottom-2 left-0 w-full h-2 bg-foreground"></div>
                  </span>
                  <span className="block text-foreground">DAILY</span>
                </h1>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary border-2 border-foreground"></div>
              </div>

              <div className="bg-card border-4 border-foreground p-6 transform -rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                <p className="text-xl lg:text-2xl text-card-foreground font-bold leading-tight uppercase tracking-wide">
                  TRADITIONAL RECIPES × MODERN FLAVORS
                </p>
                <p className="text-lg text-muted-foreground mt-4 font-medium">
                  Premium ingredients. Artisan techniques. Uncompromising quality.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-foreground text-primary-foreground hover:text-background font-black uppercase tracking-wide px-12 py-6 text-xl border-4 border-foreground transform hover:scale-105 transition-all shadow-[4px_4px_0_0_theme(colors.foreground)] hover:shadow-[6px_6px_0_0_theme(colors.primary)]"
              >
                <Link href="/menu">VIEW MENU</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-4 border-foreground text-foreground hover:bg-foreground hover:text-background font-black uppercase tracking-wide px-12 py-6 text-xl bg-transparent transform hover:scale-105 transition-all shadow-[4px_4px_0_0_theme(colors.foreground)]"
              >
                <Link href="/about">OUR STORY</Link>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative transform rotate-2">
              <div className="aspect-square border-8 border-foreground overflow-hidden bg-card shadow-[12px_12px_0_0_theme(colors.foreground)]">
                <img
                  src="/artisan-bakery-fresh-bread-pastries-display-case-w.jpg"
                  alt="Fresh baked goods at ADEDAYO BAKERY"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 font-black uppercase tracking-wide border-2 border-foreground">
                  FRESH
                </div>
              </div>
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-foreground border-4 border-primary"></div>
              <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-primary border-4 border-foreground"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
