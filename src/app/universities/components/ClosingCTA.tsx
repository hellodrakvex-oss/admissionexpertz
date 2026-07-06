import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calendar, Phone } from "lucide-react";

export function ClosingCTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative bg-primary rounded-[2.5rem] p-10 md:p-16 lg:p-20 overflow-hidden text-center glow-primary">
          
          {/* Subtle Background Mesh for CTA */}
          <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Need Help Choosing the Right University?
            </h2>
            
            <p className="font-sans text-lg md:text-xl text-primary-foreground/80 font-light">
              Our expert counsellors are here to guide you through every step of the admission process. Let&apos;s turn your study abroad dreams into reality.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/book-counselling" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 text-base font-semibold rounded-full bg-accent hover:bg-accent-hover text-white shadow-lg hover:shadow-xl transition-all btn-premium"
                  suppressHydrationWarning
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Free Counselling
                </Button>
              </Link>
              
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 text-base font-semibold rounded-full bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md transition-all"
                  suppressHydrationWarning
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
