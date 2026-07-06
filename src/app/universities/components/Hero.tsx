"use client";

import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="/images/hero-consultation.png"
          alt="Premium University Campus"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Dark Luxury Overlay */}
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        {/* Soft Gradient Mesh */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight">
            Explore World-Class <span className="text-accent">Universities</span>
          </h1>
          
          <p className="font-sans text-lg sm:text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto font-light">
            Find globally recognized universities that match your career goals, academic interests, and future aspirations.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="#destinations" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto h-14 px-8 text-base font-semibold rounded-full bg-accent hover:bg-accent-hover text-white shadow-lg hover:shadow-xl transition-all btn-premium"
                suppressHydrationWarning
              >
                Browse Universities
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            
            <Link href="/book-counselling" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 px-8 text-base font-semibold rounded-full bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md transition-all"
                suppressHydrationWarning
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Free Counselling
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
