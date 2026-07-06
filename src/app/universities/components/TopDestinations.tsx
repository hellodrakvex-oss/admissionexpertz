import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { destinations } from "../data";
import { GraduationCap } from "lucide-react";

export function TopDestinations() {
  return (
    <section id="destinations" className="py-24 bg-section-light relative bg-noise">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="tag-primary mb-4">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Global Reach
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Top Study <span className="text-gradient-primary">Destinations</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover opportunities in the world&apos;s leading educational hubs. Each destination offers unique academic excellence and cultural experiences.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest) => (
            <div 
              key={dest.id}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 card-hover block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <ImageWithFallback
                  src={dest.image}
                  alt={`${dest.name} campus view`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-80" />
                
                {/* Flag Badge */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-2xl border border-white/20 shadow-sm">
                  {dest.flag}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {dest.name}
                </h3>
                
                <div className="flex items-center text-sm text-muted-foreground mb-6">
                  <GraduationCap className="w-4 h-4 mr-2 text-secondary" />
                  {dest.universityCount}+ Top Universities
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
