import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Clock, MessageSquare, Calendar } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <section className="py-20 bg-background relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-20 w-40 h-40 bg-primary transform rotate-12"></div>
            <div className="absolute bottom-32 right-32 w-32 h-32 bg-foreground transform -rotate-45"></div>
            <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-primary"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="space-y-8">
              <div className="relative inline-block">
                <h1 className="text-6xl lg:text-8xl xl:text-9xl font-black text-foreground leading-none tracking-tighter uppercase">
                  GET IN
                  <span className="block text-primary relative">
                    TOUCH
                    <div className="absolute -bottom-3 left-0 w-full h-4 bg-foreground"></div>
                  </span>
                </h1>
                <div className="absolute -top-8 -right-8 w-16 h-16 bg-primary border-4 border-foreground transform rotate-12"></div>
              </div>

              <div className="bg-card border-4 border-foreground p-8 max-w-4xl mx-auto transform -rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                <p className="text-2xl text-card-foreground font-black uppercase tracking-wide leading-tight">
                  QUESTIONS × CUSTOM ORDERS × JUST SAY HELLO
                </p>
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
            <div className="grid lg:grid-cols-12 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-7">
                <Card className="bg-background border-4 border-foreground shadow-[12px_12px_0_0_theme(colors.foreground)] transform rotate-1">
                  <CardHeader className="border-b-4 border-foreground">
                    <CardTitle className="text-3xl text-foreground font-black uppercase tracking-wide flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary border-2 border-foreground flex items-center justify-center transform rotate-12">
                        <MessageSquare className="h-6 w-6 text-primary-foreground" />
                      </div>
                      SEND MESSAGE
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 space-y-8">
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label
                            htmlFor="firstName"
                            className="text-foreground font-black uppercase tracking-wide text-sm"
                          >
                            FIRST NAME
                          </Label>
                          <Input
                            id="firstName"
                            placeholder="ENTER FIRST NAME"
                            className="bg-input border-4 border-foreground font-bold uppercase tracking-wide placeholder:text-muted-foreground h-12"
                          />
                        </div>
                        <div className="space-y-3">
                          <Label
                            htmlFor="lastName"
                            className="text-foreground font-black uppercase tracking-wide text-sm"
                          >
                            LAST NAME
                          </Label>
                          <Input
                            id="lastName"
                            placeholder="ENTER LAST NAME"
                            className="bg-input border-4 border-foreground font-bold uppercase tracking-wide placeholder:text-muted-foreground h-12"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="email" className="text-foreground font-black uppercase tracking-wide text-sm">
                          EMAIL ADDRESS
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="ENTER EMAIL ADDRESS"
                          className="bg-input border-4 border-foreground font-bold uppercase tracking-wide placeholder:text-muted-foreground h-12"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="phone" className="text-foreground font-black uppercase tracking-wide text-sm">
                          PHONE NUMBER
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="ENTER PHONE NUMBER"
                          className="bg-input border-4 border-foreground font-bold uppercase tracking-wide placeholder:text-muted-foreground h-12"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="subject" className="text-foreground font-black uppercase tracking-wide text-sm">
                          SUBJECT
                        </Label>
                        <Input
                          id="subject"
                          placeholder="WHAT IS THIS REGARDING?"
                          className="bg-input border-4 border-foreground font-bold uppercase tracking-wide placeholder:text-muted-foreground h-12"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="message" className="text-foreground font-black uppercase tracking-wide text-sm">
                          MESSAGE
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="TELL US MORE ABOUT YOUR INQUIRY..."
                          rows={6}
                          className="bg-input border-4 border-foreground resize-none font-bold uppercase tracking-wide placeholder:text-muted-foreground"
                        />
                      </div>
                      <Button className="w-full bg-primary hover:bg-foreground text-primary-foreground hover:text-background font-black uppercase tracking-wide border-4 border-foreground transform hover:scale-105 transition-all py-6 text-xl shadow-[4px_4px_0_0_theme(colors.foreground)]">
                        SEND MESSAGE
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="lg:col-span-5 space-y-8">
                <Card className="bg-background border-4 border-foreground shadow-[8px_8px_0_0_theme(colors.foreground)] transform -rotate-1">
                  <CardHeader className="border-b-4 border-foreground">
                    <CardTitle className="text-2xl text-foreground font-black uppercase tracking-wide flex items-center gap-4">
                      <div className="w-10 h-10 bg-foreground border-2 border-primary flex items-center justify-center transform -rotate-12">
                        <Phone className="h-5 w-5 text-background" />
                      </div>
                      CONTACT INFO
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="space-y-6">
                      <div className="bg-card border-2 border-foreground p-4 transform rotate-1">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-primary border-2 border-foreground flex items-center justify-center flex-shrink-0 transform rotate-12">
                            <Phone className="h-6 w-6 text-primary-foreground" />
                          </div>
                          <div>
                            <h3 className="font-black text-foreground uppercase tracking-wide">PHONE</h3>
                            <p className="text-muted-foreground font-bold">+234 801 234 5678</p>
                            <p className="text-muted-foreground font-bold">+234 802 345 6789</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-primary border-2 border-foreground p-4 transform -rotate-1">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-foreground border-2 border-background flex items-center justify-center flex-shrink-0 transform -rotate-12">
                            <Mail className="h-6 w-6 text-background" />
                          </div>
                          <div>
                            <h3 className="font-black text-primary-foreground uppercase tracking-wide">EMAIL</h3>
                            <p className="text-primary-foreground/80 font-bold">info@adedayobakery.com</p>
                            <p className="text-primary-foreground/80 font-bold">orders@adedayobakery.com</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-foreground border-2 border-primary p-4 transform rotate-1">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-primary border-2 border-background flex items-center justify-center flex-shrink-0 transform rotate-12">
                            <MapPin className="h-6 w-6 text-primary-foreground" />
                          </div>
                          <div>
                            <h3 className="font-black text-background uppercase tracking-wide">ADDRESS</h3>
                            <p className="text-background/80 font-bold">123 Victoria Island</p>
                            <p className="text-background/80 font-bold">Lagos, Nigeria</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-background border-4 border-foreground shadow-[8px_8px_0_0_theme(colors.foreground)] transform rotate-1">
                  <CardHeader className="border-b-4 border-foreground">
                    <CardTitle className="text-2xl text-foreground font-black uppercase tracking-wide flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary border-2 border-foreground flex items-center justify-center transform rotate-12">
                        <Clock className="h-5 w-5 text-primary-foreground" />
                      </div>
                      HOURS
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-b-2 border-foreground pb-2">
                        <span className="text-foreground font-black uppercase tracking-wide">MON - FRI</span>
                        <span className="text-muted-foreground font-bold">6:00 AM - 8:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center border-b-2 border-foreground pb-2">
                        <span className="text-foreground font-black uppercase tracking-wide">SATURDAY</span>
                        <span className="text-muted-foreground font-bold">6:00 AM - 9:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-foreground font-black uppercase tracking-wide">SUNDAY</span>
                        <span className="text-muted-foreground font-bold">7:00 AM - 7:00 PM</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background border-t-8 border-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-8 mb-16">
              <div className="relative inline-block">
                <h2 className="text-5xl lg:text-7xl font-black text-foreground uppercase tracking-tighter leading-none">
                  VISIT OUR
                  <span className="block text-primary relative">
                    BAKERY
                    <div className="absolute -bottom-2 left-0 w-full h-3 bg-foreground"></div>
                  </span>
                </h2>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-8">
                <Card className="bg-card border-4 border-foreground shadow-[8px_8px_0_0_theme(colors.foreground)] transform rotate-2">
                  <CardContent className="p-8">
                    <div className="aspect-video bg-background border-4 border-foreground flex items-center justify-center relative">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-primary border-4 border-foreground flex items-center justify-center mx-auto transform rotate-12">
                          <MapPin className="h-8 w-8 text-primary-foreground" />
                        </div>
                        <div className="bg-foreground text-background px-6 py-3 font-black uppercase tracking-wide border-2 border-primary inline-block">
                          INTERACTIVE MAP
                        </div>
                        <p className="text-foreground font-bold uppercase tracking-wide text-sm">
                          123 VICTORIA ISLAND, LAGOS
                        </p>
                      </div>
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary border-2 border-foreground"></div>
                      <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-foreground border-2 border-primary"></div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-6 space-y-8">
                <div className="bg-card border-4 border-foreground p-8 transform -rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                  <h3 className="text-3xl font-black text-card-foreground uppercase tracking-wide mb-4">
                    EASY TO FIND
                  </h3>
                  <p className="text-muted-foreground font-bold uppercase tracking-wide leading-relaxed text-sm">
                    BUSTLING VICTORIA ISLAND × PUBLIC TRANSPORT × AMPLE PARKING × DISTINCTIVE SIGNAGE
                  </p>
                </div>

                <div className="bg-primary border-4 border-foreground p-8 transform rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                  <h4 className="text-2xl font-black text-primary-foreground uppercase tracking-wide mb-6">
                    GETTING HERE
                  </h4>
                  <ul className="space-y-4 text-primary-foreground">
                    <li className="flex items-start space-x-4">
                      <div className="w-4 h-4 bg-background border-2 border-foreground mt-1 flex-shrink-0 transform rotate-45"></div>
                      <span className="font-bold uppercase tracking-wide text-sm">5 MIN WALK FROM BUS STOP</span>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="w-4 h-4 bg-background border-2 border-foreground mt-1 flex-shrink-0 transform rotate-45"></div>
                      <span className="font-bold uppercase tracking-wide text-sm">FREE PARKING AVAILABLE</span>
                    </li>
                    <li className="flex items-start space-x-4">
                      <div className="w-4 h-4 bg-background border-2 border-foreground mt-1 flex-shrink-0 transform rotate-45"></div>
                      <span className="font-bold uppercase tracking-wide text-sm">WHEELCHAIR ACCESSIBLE</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-card border-t-8 border-foreground relative">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 right-20 w-40 h-40 bg-primary transform rotate-45"></div>
            <div className="absolute bottom-20 left-20 w-32 h-32 bg-foreground transform -rotate-12"></div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="space-y-12">
              <div className="w-20 h-20 bg-primary border-4 border-foreground flex items-center justify-center mx-auto transform rotate-12">
                <Calendar className="h-10 w-10 text-primary-foreground" />
              </div>

              <div className="relative inline-block">
                <h2 className="text-4xl lg:text-6xl font-black text-card-foreground uppercase tracking-tighter leading-none">
                  CUSTOM ORDERS
                  <span className="block text-primary relative">
                    & CATERING
                    <div className="absolute -bottom-2 left-0 w-full h-3 bg-foreground"></div>
                  </span>
                </h2>
              </div>

              <div className="bg-background border-4 border-foreground p-8 max-w-4xl mx-auto transform -rotate-1 shadow-[8px_8px_0_0_theme(colors.foreground)]">
                <p className="text-xl text-foreground font-bold uppercase tracking-wide leading-tight">
                  WEDDINGS × BIRTHDAYS × CORPORATE EVENTS × 48 HOURS ADVANCE NOTICE
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 justify-center">
                <div className="bg-primary border-4 border-foreground p-6 transform rotate-1 shadow-[6px_6px_0_0_theme(colors.foreground)]">
                  <Button
                    size="lg"
                    className="bg-foreground hover:bg-background text-background hover:text-foreground font-black uppercase tracking-wide px-12 py-6 text-xl border-4 border-background transform hover:scale-105 transition-all"
                  >
                    REQUEST QUOTE
                  </Button>
                </div>
                <div className="bg-foreground border-4 border-primary p-6 transform -rotate-1 shadow-[6px_6px_0_0_theme(colors.primary)]">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-background text-primary-foreground hover:text-foreground font-black uppercase tracking-wide px-12 py-6 text-xl border-4 border-background transform hover:scale-105 transition-all"
                  >
                    CATERING MENU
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
