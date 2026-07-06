"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

const destinations = [
  {
    name: "United Kingdom",
    tag: "Most Popular",
    image: "https://images.unsplash.com/photo-1513635269975-5969336ac1fc?auto=format&fit=crop&q=85&w=1200",
    universities: "150+",
    highlight: "Top 5 World-Class Universities",
    popular: true,
  },
  {
    name: "Germany",
    tag: "Free Education",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=85&w=1200",
    universities: "400+",
    highlight: "Tuition-Free Programs Available",
    popular: true,
  },
  {
    name: "Singapore",
    tag: "Asia's Best",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=85&w=1200",
    universities: "30+",
    highlight: "Top Ranked Asian Institutions",
    popular: false,
  },
  {
    name: "Dubai",
    tag: "Tax-Free Hub",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=85&w=1200",
    universities: "60+",
    highlight: "World-Class Business Schools",
    popular: false,
  },
  {
    name: "Malaysia",
    tag: "Affordable",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=85&w=1200",
    universities: "100+",
    highlight: "Quality Education, Affordable Cost",
    popular: false,
  },
  {
    name: "Russia",
    tag: "Medical Hub",
    image: "https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&q=85&w=1200",
    universities: "800+",
    highlight: "World-Renowned Medical Programs",
    popular: false,
  },
];

export function FeaturedDestinations() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: false, 
    align: "start",
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    const timer = setTimeout(() => {
      onSelect();
    }, 0);

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      clearTimeout(timer);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="py-20 lg:py-24 relative overflow-hidden flex flex-col">
      {/* 1. Visible Premium Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=85&w=2000')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      
      {/* 2. Soft Overlay to blend with Light Theme but KEEP image highly visible */}
      <div className="absolute inset-0 z-0 bg-white/70 backdrop-blur-[6px]" />

      <div className="container mx-auto px-6 md:px-8 relative z-10 flex-1 w-full max-w-[1300px]">

        {/* Compact Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          
          <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 leading-tight tracking-tight mb-4">
              Top Global{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/90 to-secondary">
                Destinations
              </span>
            </h2>
            <p className="text-slate-700 text-[17px] leading-relaxed font-medium">
              Explore world-class education systems, diverse cultures, and outstanding career opportunities tailored for your success.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex-shrink-0"
          >
            <Link
              href="/countries"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-slate-900 text-white font-semibold shadow-lg hover:bg-primary hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              View All Countries
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Carousel Area with Side Navigation */}
        <div className="relative group/carousel">
          
          {/* Navigation Arrow Left */}
          <button 
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className={`hidden md:flex absolute top-1/2 -translate-y-1/2 -left-6 lg:-left-8 z-20 w-14 h-14 rounded-full bg-white/90 backdrop-blur-xl border border-white items-center justify-center text-slate-700 shadow-[0_8px_24px_rgba(8,31,61,0.12)] hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:scale-110 disabled:opacity-0 disabled:pointer-events-none`}
            aria-label="Previous destination"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
          </button>

          {/* Carousel Container */}
          <div className="overflow-hidden py-4 -my-4" ref={emblaRef}>
            <div className="flex -ml-5">
              {destinations.map((dest, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333333%] pl-5 min-w-0"
                >
                  <Link href={`/countries/${dest.name.toLowerCase().replace(" ", "-")}`} className="block w-full h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary rounded-[2rem]">
                    <div 
                      className="group relative w-full h-[400px] rounded-[2rem] overflow-hidden cursor-pointer border border-white/80 transition-all duration-500 bg-white"
                      style={{ boxShadow: "0 8px 24px rgba(8,31,61,0.06)" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 24px 48px rgba(8,31,61,0.15), inset 0 1px 0 rgba(255,255,255,1)";
                        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(13,148,136,0.3)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(8,31,61,0.06)";
                        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.8)";
                      }}
                    >
                      {/* High-Res Image covering 100% of the card with dramatic zoom */}
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-[1.2s] ease-[0.22,1,0.36,1] group-hover:scale-[1.08]"
                        style={{ transformOrigin: "center" }}
                      />

                      {/* Dark Premium Gradient Overlay for Text Readability - Higher opacity for better contrast */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent transition-opacity duration-500 opacity-80 group-hover:opacity-95" />
                      
                      {/* Glassmorphic border glow inside */}
                      <div className="absolute inset-0 border-[2px] border-white/10 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                      {/* Top Tags */}
                      {dest.popular ? (
                        <div className="absolute top-5 left-5 px-3.5 py-1 bg-amber-400 text-slate-900 text-[10px] font-bold uppercase tracking-widest rounded-full shadow-md">
                          {dest.tag}
                        </div>
                      ) : (
                        <div className="absolute top-5 left-5 px-3.5 py-1 bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest rounded-full backdrop-blur-md border border-white/30 shadow-md">
                          {dest.tag}
                        </div>
                      )}

                      {/* Content (Locked to bottom with precise padding) */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end">
                        
                        <div className="flex items-center gap-2 text-white/80 text-[11px] mb-2 font-bold uppercase tracking-wider">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          {dest.universities} Partner Universities
                        </div>
                        
                        <h3 className="text-[1.75rem] font-bold text-white mb-1.5 font-heading tracking-tight leading-none group-hover:text-teal-200 transition-colors duration-300">
                          {dest.name}
                        </h3>
                        
                        <p className="text-white/70 text-[14px] font-medium leading-relaxed mb-5 group-hover:text-white/90 transition-colors duration-300 line-clamp-2">
                          {dest.highlight}
                        </p>

                        {/* Animated Explore Button inside the card */}
                        <div className="flex items-center justify-between border-t border-white/10 pt-4">
                          <span className="text-white text-[13px] font-bold tracking-wide uppercase group-hover:text-primary transition-colors duration-300">
                            Explore Programs
                          </span>
                          <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:shadow-[0_0_20px_rgba(13,148,136,0.4)]">
                            <ArrowRight className="w-4 h-4 text-white transition-transform duration-300 -rotate-45 group-hover:rotate-0" />
                          </div>
                        </div>
                        
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation Arrow Right */}
          <button 
            onClick={scrollNext}
            disabled={!canScrollNext}
            className={`hidden md:flex absolute top-1/2 -translate-y-1/2 -right-6 lg:-right-8 z-20 w-14 h-14 rounded-full bg-white/90 backdrop-blur-xl border border-white items-center justify-center text-slate-700 shadow-[0_8px_24px_rgba(8,31,61,0.12)] hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:scale-110 disabled:opacity-0 disabled:pointer-events-none`}
            aria-label="Next destination"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
          </button>

        </div>

        {/* Mobile Navigation Arrows (Visible only on small screens below the carousel) */}
        <div className="flex md:hidden justify-center gap-4 mt-8">
          <button 
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="w-12 h-12 rounded-full border border-slate-200 bg-white shadow-sm flex items-center justify-center text-slate-600 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 disabled:opacity-50"
            aria-label="Previous destination"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="w-12 h-12 rounded-full border border-slate-200 bg-white shadow-sm flex items-center justify-center text-slate-600 hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 disabled:opacity-50"
            aria-label="Next destination"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
