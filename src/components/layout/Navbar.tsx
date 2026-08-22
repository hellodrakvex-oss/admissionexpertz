"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Countries", href: "/countries" },
  { name: "Universities", href: "/universities" },

  { name: "Contact Us", href: "/contact" },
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
    if (latest > 40) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col font-sans">
      {/* ── TOP BAR ── */}
      <div
        className={`bg-[#071B4A] text-white/90 text-xs py-2 transition-all duration-300 ${isScrolled ? 'hidden' : 'block'}`}
      >
        <div className="container mx-auto px-4 md:px-6 xl:px-12 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-1.5 text-[#F3E5AB]">
              <span className="font-semibold text-white/90">13+ Years of Excellence</span>
            </div>
          </div>
          <div className="flex items-center gap-5 sm:gap-6">
            <a href="tel:+919894519385" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-[14px] h-[14px]" />
              <span>9894519385</span>
            </a>
            <a href="mailto:collegeadmissionexpertz@gmail.com" className="hidden lg:flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-[14px] h-[14px]" />
              <span>collegeadmissionexpertz@gmail.com</span>
            </a>
            <div className="hidden sm:flex items-center gap-1.5">
              <MapPin className="w-[14px] h-[14px]" />
              <span>Coimbatore, Tamil Nadu</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN NAVBAR ── */}
      <motion.div
        className={`w-full transition-all duration-300 ${isScrolled
          ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] py-3"
          : "bg-white py-4 md:py-5 border-b border-gray-100"
          }`}
      >
        <div className="container mx-auto px-4 md:px-6 xl:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/images/logo.png"
                alt="Admission Expertz"
                width={180}
                height={55}
                priority
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-7">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`flex items-center text-[15px] font-medium transition-colors ${isActive(link.href)
                      ? "text-[#FF4D5A]"
                      : "text-[#111827] hover:text-[#FF4D5A]"
                      }`}
                  >
                    {link.name}
                  </Link>
                  {/* Subtle underline for active state */}
                  {isActive(link.href) && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#FF4D5A] rounded-full"
                    />
                  )}
                </div>
              ))}
            </nav>

            {/* CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/book-counselling"
                className="inline-flex items-center justify-center bg-[#071B4A] hover:bg-[#051336] text-white rounded-xl px-7 h-12 text-[15px] font-semibold shadow-md shadow-blue-900/10 transition-all"
              >
                Book Free Counselling
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="xl:hidden text-[#111827] z-50 relative p-2"
              suppressHydrationWarning
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden fixed inset-0 bg-white z-40 pt-24 px-6 flex flex-col"
          >
            <div className="flex flex-col gap-6 overflow-y-auto pb-24">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`text-2xl font-[family-name:var(--font-jakarta)] font-semibold block transition-colors ${isActive(link.href) ? "text-[#FF4D5A]" : "text-[#111827]"
                      }`}
                  >
                    {link.name}
                  </Link>
                </div>
              ))}
              <div className="mt-8 flex flex-col gap-4">
                <Link
                  href="/book-counselling"
                  className="inline-flex items-center justify-center w-full bg-[#071B4A] hover:bg-[#051336] py-6 text-lg rounded-xl font-semibold shadow-md shadow-blue-900/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book Free Counselling
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </header>
  );
}
