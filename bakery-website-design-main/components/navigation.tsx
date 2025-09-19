"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background border-b-4 border-foreground sticky top-0 z-50 shadow-[0_4px_0_0_theme(colors.foreground)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary border-2 border-foreground flex items-center justify-center transform rotate-3">
              <span className="text-primary-foreground font-black text-2xl">A</span>
            </div>
            <span className="font-black text-2xl text-foreground tracking-tight uppercase">ADEDAYO BAKERY</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-0">
            <Link
              href="/"
              className="px-6 py-3 text-foreground font-bold uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-all border-r-2 border-foreground"
            >
              HOME
            </Link>
            <Link
              href="/about"
              className="px-6 py-3 text-foreground font-bold uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-all border-r-2 border-foreground"
            >
              ABOUT
            </Link>
            <Link
              href="/menu"
              className="px-6 py-3 text-foreground font-bold uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-all border-r-2 border-foreground"
            >
              MENU
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 text-foreground font-bold uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-all border-r-2 border-foreground"
            >
              CONTACT
            </Link>
            <Button className="ml-4 bg-primary hover:bg-foreground text-primary-foreground hover:text-background font-black uppercase tracking-wide px-8 py-3 border-2 border-foreground transform hover:scale-105 transition-all">
              ORDER NOW
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground border-2 border-foreground hover:bg-primary hover:text-primary-foreground"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t-4 border-foreground">
            <div className="bg-card border-4 border-foreground">
              <Link
                href="/"
                className="block px-6 py-4 text-card-foreground font-bold uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-all border-b-2 border-foreground"
                onClick={() => setIsOpen(false)}
              >
                HOME
              </Link>
              <Link
                href="/about"
                className="block px-6 py-4 text-card-foreground font-bold uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-all border-b-2 border-foreground"
                onClick={() => setIsOpen(false)}
              >
                ABOUT
              </Link>
              <Link
                href="/menu"
                className="block px-6 py-4 text-card-foreground font-bold uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-all border-b-2 border-foreground"
                onClick={() => setIsOpen(false)}
              >
                MENU
              </Link>
              <Link
                href="/contact"
                className="block px-6 py-4 text-card-foreground font-bold uppercase tracking-wide hover:bg-primary hover:text-primary-foreground transition-all border-b-2 border-foreground"
                onClick={() => setIsOpen(false)}
              >
                CONTACT
              </Link>
              <div className="p-6">
                <Button className="w-full bg-primary hover:bg-foreground text-primary-foreground hover:text-background font-black uppercase tracking-wide py-4 border-2 border-foreground">
                  ORDER NOW
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
