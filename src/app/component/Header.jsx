"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Home, Users, Briefcase, Building2, Phone } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleRouteChange = () => {
      setIsOpen(false);
      document.body.classList.remove('overflow-hidden');
    };

    // Next.js App Router's `useRouter` doesn't expose `router.events`.
    // Instead watch `pathname` (below) — keep this effect as a safety
    // cleanup if the component unmounts while menu is open.
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, []);

  // Close the mobile menu when the route (pathname) changes.
  useEffect(() => {
    if (isOpen) {
      setIsOpen(false);
      document.body.classList.remove('overflow-hidden');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const toggleMenu = () => {
    const newOpen = !isOpen;
    setIsOpen(newOpen);
    if (newOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
  };

  // Ensure body scroll-lock is removed if `isOpen` becomes false
  // from other interactions (links, outside effects, etc.).
  useEffect(() => {
    if (!isOpen) document.body.classList.remove('overflow-hidden');
  }, [isOpen]);

  const navItems = [
    { href: "/", label: "Home", icon: <Home className="w-5 h-5" /> },
    { href: "/aboutus", label: "About Us", icon: <Users className="w-5 h-5" /> },
    { href: "/service", label: "Services", icon: <Briefcase className="w-5 h-5" /> },
    { href: "/employers", label: "For Employers", icon: <Building2 className="w-5 h-5" /> },
    { href: "/jobseekers", label: "Job Seekers", icon: <Briefcase className="w-5 h-5" /> },
    { href: "/contactus", label: "Contact", icon: <Phone className="w-5 h-5" /> },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F7F8FA]/95 backdrop-blur-md shadow-lg border-b border-[#E0E2E8]"
          : "bg-[#F7F8FA]"
      } font-[Open Sans]`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center py-4 px-6 lg:py-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-40 h-10 overflow-hidden flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Proferge Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  pathname === item.href
                    ? "bg-[#00A7A7]/10 text-[#00A7A7]"
                    : "text-[#0A2540] hover:text-[#00A7A7] hover:bg-[#00A7A7]/10"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}

            {/* CTA Button */}
            <Link
              href="/getstarted"
              className="ml-4 px-6 py-2 rounded-xl bg-[#00A7A7] text-white font-semibold hover:bg-[#008080] transition-all duration-300"
            >
              Get Started
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex flex-col space-y-1.5 p-2 rounded-lg"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 rounded-full bg-[#0A2540] transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 rounded-full bg-[#0A2540] transition-all duration-300 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`block w-6 h-0.5 rounded-full bg-[#0A2540] transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>

        {/* ===== Mobile Navigation (FULLSCREEN OVERLAY) ===== */}
        {isOpen && (
          <div className={`fixed inset-0 z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            {/* Solid background so underlying content doesn't show */}
            <div className="absolute inset-0 bg-[#F7F8FA]" />

            {/* Menu container - flex column so button can stick to bottom */}
            <div className="relative flex flex-col h-full">
              {/* Top bar inside overlay (logo + close) */}
              <div className="flex items-center justify-between px-6 py-4 border-b">
                <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center">
                  <div className="w-36 h-8 overflow-hidden">
                    <img src="/logo.png" alt="logo" className="w-full h-full object-contain" />
                  </div>
                </Link>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-md text-2xl"
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable links */}
              <nav className="px-6 py-6 space-y-3 overflow-y-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      pathname === item.href
                        ? "bg-[#00A7A7]/10 text-[#00A7A7]"
                        : "text-[#0A2540] hover:text-[#00A7A7] hover:bg-[#00A7A7]/10"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>

              {/* Sticky bottom CTA (safe area included) */}
              <div className="mt-auto px-6 pb-[env(safe-area-inset-bottom,1.25rem)] bg-transparent">
                <Link
                  href="/getstarted"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-3 rounded-xl bg-[#00A7A7] text-white font-semibold text-center hover:bg-[#008080] transition-all duration-300"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
