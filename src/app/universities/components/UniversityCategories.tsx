import { universityCategories } from "../data";
import { Sparkles } from "lucide-react";

export function UniversityCategories() {
  return (
    <section className="py-24 bg-section-cool relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="tag-accent mb-4">
            <Sparkles className="h-4 w-4" />
            Discover Programs
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            University <span className="text-gradient-primary">Categories</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Find the perfect field of study. We partner with leading institutions across every major discipline to help you build a successful career.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {universityCategories.map((cat) => {
            const Icon = cat.icon;
            
            return (
              <div 
                key={cat.id}
                className="group relative bg-card p-8 rounded-2xl border border-border/60 card-hover flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                </div>
                
                <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                  {cat.description}
                </p>
                
               
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
