"use client";

import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { useSearchParams } from "next/navigation";
import { featuredUniversities } from "../data";
import { MapPin, BookOpen, Banknote, Trophy } from "lucide-react";

export function FeaturedUniversities() {
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get("category");

  const filteredUniversities = categoryFilter
    ? featuredUniversities.filter((uni) =>
        uni.popularCourses.some((course) =>
          course.toLowerCase().includes(categoryFilter.toLowerCase())
        )
      )
    : featuredUniversities;

  return (
    <section id="featured-universities" className="py-24 bg-white relative scroll-mt-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="tag-secondary mb-4">
            <Trophy className="h-4 w-4" />
            Top Ranked
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Featured <span className="text-gradient-teal">Universities</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore world-renowned institutions that provide exceptional academic environments, cutting-edge facilities, and vibrant global communities.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredUniversities.length > 0 ? (
            filteredUniversities.map((uni) => (
              <div 
                key={uni.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-card border border-border/60 shadow-sm card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
              >
              {/* Image & Logo */}
              <div className="relative h-56 w-full overflow-hidden bg-muted">
                <ImageWithFallback
                  src={uni.image}
                  alt={`${uni.name} campus`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Ranking Badge */}
                <div className="absolute top-4 left-4 bg-accent/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center shadow-sm">
                  <Trophy className="w-4 h-4 mr-1.5" />
                  QS {uni.qsRanking}
                </div>

                {/* Country Badge */}
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium flex items-center border border-white/20">
                  <MapPin className="w-3 h-3 mr-1" />
                  {uni.country}
                </div>

                {/* Logo inside card overlapping image */}
                <div className="absolute -bottom-6 left-6 h-16 w-16 bg-white rounded-xl p-2 shadow-lg border border-border/50 z-20">
                  <div className="relative w-full h-full">
                    <ImageWithFallback 
                      src={uni.logo} 
                      alt={`${uni.name} logo`} 
                      fill 
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 pt-10 flex flex-col flex-grow">
                <h3 className="font-heading text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors line-clamp-2">
                  {uni.name}
                </h3>
                
                <div className="space-y-3 mb-8 flex-grow">
                  <div className="flex items-start text-sm">
                    <BookOpen className="w-4 h-4 mr-3 mt-0.5 text-muted-foreground shrink-0" />
                    <span className="text-muted-foreground leading-relaxed">
                      <span className="font-medium text-foreground">Popular Courses:</span> {uni.popularCourses.join(", ")}
                    </span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Banknote className="w-4 h-4 mr-3 text-muted-foreground shrink-0" />
                    <span className="text-muted-foreground">
                      <span className="font-medium text-foreground">Starting Fee:</span> {uni.startingFee}
                    </span>
                  </div>
                </div>
                
                
              </div>
            </div>
          ))
          ) : (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No universities found for this category.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
