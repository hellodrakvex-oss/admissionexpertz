"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Countries", href: "/countries" },
  { name: "Universities", href: "/universities#featured-universities" },
  { name: "Blog", href: "/knowledge-hub" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    const cleanHref = href.split("#")[0];
    return cleanHref === "/" ? pathname === "/" : pathname.startsWith(cleanHref);
  };
  
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    if (link.name === "Universities" && pathname === "/universities") {
      e.preventDefault();
      setMobileMenuOpen(false);
      const element = document.getElementById("featured-universities");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      setMobileMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled 
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/images/logo.png"
              alt="Admission Expertz"
              width={140}
              height={45}
              priority
              className="h-10 md:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                <Link 
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-secondary ${
                    isActive(link.href)
                      ? "text-secondary font-semibold"
                      : isScrolled ? "text-slate-700" : "text-slate-800"
                  }`}
                >
                  {link.name}
                  {isActive(link.href) && (
                    <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-secondary inline-block" />
                  )}
                </Link>
              </div>
            ))}
          </nav>

          {/* CTAs */}

          <div className="hidden lg:flex items-center gap-4">
            <Link href="/book-counselling">
              <Button
                suppressHydrationWarning
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 shadow-[0_8px_30px_rgb(8,31,61,0.2)] hover:shadow-[0_8px_30px_rgb(8,31,61,0.3)] transition-all"
              >
                Book Counselling
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-slate-800 z-50 relative p-2"
            suppressHydrationWarning
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "100vh" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden fixed inset-0 bg-white z-40 pt-24 px-6 flex flex-col"
        >
          <div className="flex flex-col gap-6 overflow-y-auto pb-24">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link 
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`text-2xl font-heading font-semibold block transition-colors ${
                    isActive(link.href) ? "text-secondary" : "text-slate-900"
                  }`}
                >
                  {link.name}
                  {isActive(link.href) && (
                    <span className="ml-2 text-sm font-sans font-medium text-secondary/70 align-middle">← here</span>
                  )}
                </Link>
              </div>
            ))}
            <div className="mt-8 flex flex-col gap-4">
              <Link href="/book-counselling" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                <Button
                  suppressHydrationWarning
                  className="w-full bg-primary hover:bg-primary/90 py-6 text-lg rounded-xl"
                >
                  Book Counselling
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
