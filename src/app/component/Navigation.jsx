"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/jobs", label: "Job Openings" },
    { href: "/employers", label: "For Employers" },
    { href: "/job-seekers", label: "For Job Seekers" },
    { href: "/contact", label: "Contact" }
  ]

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-3">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-teal" />
              <div className="ml-3">
                <div
                  className="text-navy font-bold text-xl"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  PROFERGE
                </div>
                <div
                  className="text-orange text-sm font-semibold"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  TALENT PARTNERS
                </div>
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-teal transition-colors font-medium text-sm"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="bg-teal hover:bg-teal/90">
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-gray-700 hover:text-teal transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full mt-4 bg-teal hover:bg-teal/90">
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
