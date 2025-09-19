import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Award, Users, Clock } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-40 h-40 bg-primary transform rotate-12"></div>
            <div className="absolute bottom-32 right-20 w-32 h-32 bg-foreground transform -rotate-45"></div>
            <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-primary"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-8">
                <div className="relative">
                  <h1 className="text-6xl lg:text-8xl font-black text-foreground leading-none tracking-tighter uppercase">
                    OUR
                    <span className="block text-primary relative">
                      STORY
                      <div className="absolute -bottom-2 left-0 w-full h-3 bg-foreground"></div>
                    </span>
                  </h1>
                  <div className="absolute -top-6 -right-6 w-12 h-12 bg-primary border-4 border-foreground"></div>
                </div>

                <div className="bg-card border-4 border-foreground p-8 transform rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                  <p className="text-2xl text-card-foreground font-black uppercase tracking-wide leading-tight">
                    PASSION × TRADITION × EXCELLENCE
                  </p>
                  <p className="text-lg text-muted-foreground mt-4 font-bold uppercase tracking-wide">
                    FROM GRANDMOTHER'S KITCHEN TO LAGOS'S FAVORITE BAKERY
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="relative transform -rotate-2">
                  <div className="aspect-[4/3] border-8 border-foreground overflow-hidden bg-card shadow-[12px_12px_0_0_theme(colors.foreground)]">
                    <img
                      src="/bakery-owner-adedayo-kitchen-portrait.jpg"
                      alt="Adedayo Ogundimu, founder of ADEDAYO BAKERY"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-6 left-6 bg-primary text-primary-foreground px-4 py-2 font-black uppercase tracking-wide border-2 border-foreground">
                      FOUNDER
                    </div>
                  </div>
                  <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-foreground border-4 border-primary"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-card border-t-8 border-foreground relative">
          <div className="absolute inset-0 opacity-5">
            <div className="grid grid-cols-12 gap-2 h-full">
              {Array.from({ length: 144 }).map((_, i) => (
                <div key={i} className="bg-foreground"></div>
              ))}
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center space-y-8 mb-16">
              <div className="relative inline-block">
                <h2 className="text-5xl lg:text-7xl font-black text-card-foreground uppercase tracking-tighter leading-none">
                  OUR
                  <span className="block text-primary">MISSION</span>
                </h2>
                <div className="absolute -bottom-2 left-0 w-full h-3 bg-foreground"></div>
              </div>
              <div className="bg-background border-4 border-foreground p-8 max-w-4xl mx-auto transform -rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                <p className="text-xl text-foreground font-bold uppercase tracking-wide leading-tight">
                  EXCEPTIONAL BAKED GOODS × FAMILY TRADITIONS × COMMUNITY CELEBRATION
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card
                className={`bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform rotate-1`}
              >
                <CardContent className="p-8 space-y-6 text-center">
                  <div className="w-16 h-16 bg-primary border-4 border-foreground flex items-center justify-center mx-auto transform rotate-12">
                    <Heart className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-black text-xl text-foreground uppercase tracking-wide">MADE WITH LOVE</h3>
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide leading-relaxed">
                    CRAFTED WITH CARE × ATTENTION TO DETAIL × QUALITY IN EVERY BITE
                  </p>
                </CardContent>
              </Card>

              <Card
                className={`bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform -rotate-1`}
              >
                <CardContent className="p-8 space-y-6 text-center">
                  <div className="w-16 h-16 bg-foreground border-4 border-primary flex items-center justify-center mx-auto transform -rotate-12">
                    <Award className="h-8 w-8 text-background" />
                  </div>
                  <h3 className="font-black text-xl text-foreground uppercase tracking-wide">PREMIUM QUALITY</h3>
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide leading-relaxed">
                    FINEST INGREDIENTS × TRUSTED SUPPLIERS × NIGERIAN EXCELLENCE
                  </p>
                </CardContent>
              </Card>

              <Card
                className={`bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform rotate-1`}
              >
                <CardContent className="p-8 space-y-6 text-center">
                  <div className="w-16 h-16 bg-primary border-4 border-foreground flex items-center justify-center mx-auto transform rotate-12">
                    <Users className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-black text-xl text-foreground uppercase tracking-wide">COMMUNITY FIRST</h3>
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide leading-relaxed">
                    LOCAL COMMUNITY × SUPPORTING FARMERS × NEIGHBORHOOD PRIDE
                  </p>
                </CardContent>
              </Card>

              <Card
                className={`bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform -rotate-1`}
              >
                <CardContent className="p-8 space-y-6 text-center">
                  <div className="w-16 h-16 bg-foreground border-4 border-primary flex items-center justify-center mx-auto transform -rotate-12">
                    <Clock className="h-8 w-8 text-background" />
                  </div>
                  <h3 className="font-black text-xl text-foreground uppercase tracking-wide">FRESH DAILY</h3>
                  <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide leading-relaxed">
                    BAKED EVERY MORNING × MAXIMUM FLAVOR × GUARANTEED QUALITY
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background border-t-8 border-foreground relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-8">
                <div className="relative">
                  <h2 className="text-4xl lg:text-6xl font-black text-foreground uppercase tracking-tighter leading-none">
                    FROM FAMILY
                    <span className="block text-primary relative">
                      RECIPE TO
                      <div className="absolute -bottom-2 left-0 w-full h-2 bg-foreground"></div>
                    </span>
                    <span className="block text-foreground">COMMUNITY</span>
                    <span className="block text-primary">FAVORITE</span>
                  </h2>
                </div>

                <div className="space-y-6">
                  <div className="bg-card border-4 border-foreground p-6 transform rotate-1 shadow-[6px_6px_0_0_theme(colors.foreground)]">
                    <p className="text-lg text-card-foreground font-bold uppercase tracking-wide leading-tight">
                      GRANDMOTHER'S RECIPES × CULINARY ARTS × TRADITIONAL TECHNIQUES
                    </p>
                  </div>

                  <div className="bg-primary border-4 border-foreground p-6 transform -rotate-1 shadow-[6px_6px_0_0_theme(colors.foreground)]">
                    <p className="text-lg text-primary-foreground font-bold uppercase tracking-wide leading-tight">
                      NIGERIAN FLAVORS × EUROPEAN METHODS × COMMUNITY PASSION
                    </p>
                  </div>

                  <div className="bg-foreground border-4 border-primary p-6 transform rotate-1 shadow-[6px_6px_0_0_theme(colors.primary)]">
                    <p className="text-lg text-background font-bold uppercase tracking-wide leading-tight">
                      500+ FAMILIES WEEKLY × DAILY BREAD × CELEBRATION CAKES
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="relative transform rotate-2">
                  <div className="aspect-[4/3] border-8 border-foreground overflow-hidden bg-card shadow-[12px_12px_0_0_theme(colors.foreground)]">
                    <img
                      src="/traditional-nigerian-bakery-kitchen-baking-process.jpg"
                      alt="Traditional baking process at ADEDAYO BAKERY"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-6 right-6 bg-foreground text-background px-4 py-2 font-black uppercase tracking-wide border-2 border-primary">
                      TRADITION
                    </div>
                  </div>
                  <div className="absolute -top-8 -right-8 w-16 h-16 bg-primary border-4 border-foreground"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-card border-t-8 border-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-8 mb-16">
              <div className="relative inline-block">
                <h2 className="text-5xl lg:text-7xl font-black text-card-foreground uppercase tracking-tighter leading-none">
                  MEET OUR
                  <span className="block text-primary">TEAM</span>
                </h2>
                <div className="absolute -bottom-2 left-0 w-full h-3 bg-foreground"></div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <Card className="bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform rotate-1">
                <CardContent className="p-8 space-y-6 text-center">
                  <div className="w-32 h-32 border-4 border-foreground overflow-hidden mx-auto bg-muted transform -rotate-3">
                    <img
                      src="/adedayo-ogundimu-founder-portrait.jpg"
                      alt="Adedayo Ogundimu"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-black text-2xl text-foreground uppercase tracking-wide">ADEDAYO OGUNDIMU</h3>
                    <div className="bg-primary text-primary-foreground px-4 py-2 font-black uppercase tracking-wide border-2 border-foreground inline-block">
                      FOUNDER & HEAD BAKER
                    </div>
                    <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide leading-relaxed">
                      15 YEARS EXPERIENCE × TRADITIONAL RECIPES × CREATIVE LEADERSHIP
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform -rotate-1">
                <CardContent className="p-8 space-y-6 text-center">
                  <div className="w-32 h-32 border-4 border-foreground overflow-hidden mx-auto bg-muted transform rotate-3">
                    <img
                      src="/folake-assistant-baker-portrait.jpg"
                      alt="Folake Adebayo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-black text-2xl text-foreground uppercase tracking-wide">FOLAKE ADEBAYO</h3>
                    <div className="bg-foreground text-background px-4 py-2 font-black uppercase tracking-wide border-2 border-primary inline-block">
                      ASSISTANT BAKER
                    </div>
                    <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide leading-relaxed">
                      PASTRY SPECIALIST × ARTISTIC FLAIR × PRECISION CRAFTING
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-background border-4 border-foreground hover:shadow-[8px_8px_0_0_theme(colors.foreground)] transition-all transform rotate-1">
                <CardContent className="p-8 space-y-6 text-center">
                  <div className="w-32 h-32 border-4 border-foreground overflow-hidden mx-auto bg-muted transform -rotate-3">
                    <img
                      src="/tunde-customer-service-manager-portrait.jpg"
                      alt="Tunde Olawale"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-black text-2xl text-foreground uppercase tracking-wide">TUNDE OLAWALE</h3>
                    <div className="bg-primary text-primary-foreground px-4 py-2 font-black uppercase tracking-wide border-2 border-foreground inline-block">
                      SERVICE MANAGER
                    </div>
                    <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide leading-relaxed">
                      CUSTOMER EXCELLENCE × WARM HOSPITALITY × OPERATIONAL EFFICIENCY
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background border-t-8 border-foreground relative">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 right-20 w-40 h-40 bg-primary transform rotate-45"></div>
            <div className="absolute bottom-20 left-20 w-32 h-32 bg-foreground transform -rotate-12"></div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="space-y-12">
              <div className="relative inline-block">
                <h2 className="text-5xl lg:text-7xl font-black text-foreground uppercase tracking-tighter leading-none">
                  QUALITY
                  <span className="block text-primary relative">
                    PROMISE
                    <div className="absolute -bottom-2 left-0 w-full h-3 bg-foreground"></div>
                  </span>
                </h2>
              </div>

              <div className="bg-card border-8 border-foreground p-12 transform rotate-1 shadow-[12px_12px_0_0_theme(colors.foreground)] relative">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary border-2 border-foreground"></div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-foreground border-2 border-primary"></div>
                <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-foreground border-2 border-primary"></div>
                <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-primary border-2 border-foreground"></div>

                <blockquote className="text-3xl lg:text-4xl font-black text-card-foreground uppercase tracking-wide leading-tight">
                  "EVERY LOAF, EVERY PASTRY, EVERY CAKE IS MADE WITH THE SAME CARE I WOULD GIVE TO MY OWN FAMILY."
                </blockquote>

                <div className="mt-8 bg-primary text-primary-foreground px-8 py-4 font-black uppercase tracking-wide border-4 border-foreground inline-block transform -rotate-1">
                  - ADEDAYO OGUNDIMU, FOUNDER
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
