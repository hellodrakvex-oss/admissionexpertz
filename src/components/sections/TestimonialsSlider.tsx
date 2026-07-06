"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Aisha Rahman",
    university: "University of Manchester",
    country: "UK",
    course: "MSc International Business",
    text: "Admission Expertz made my dream of studying in the UK a reality. From course selection to visa processing, their support was incredibly professional and transparent. I couldn't have done it without them.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&q=85&w=200",
  },
  {
    name: "Rahul Verma",
    university: "Technical University of Munich",
    country: "Germany",
    course: "MSc Computer Science",
    text: "I was confused about the German education system, but the counsellors here gave me a clear roadmap. I am now pursuing my Masters completely tuition-free. The team handled everything seamlessly.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=85&w=200",
  },
  {
    name: "Priya Sharma",
    university: "National University of Singapore",
    country: "Singapore",
    course: "MBA Finance",
    text: "The personalized attention I received was unmatched. They helped me secure a scholarship that covered 50% of my tuition fees. I felt completely supported throughout the entire journey.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=85&w=200",
  },
  {
    name: "Omar Farooq",
    university: "University of Wollongong",
    country: "Dubai",
    course: "BBA Marketing",
    text: "Exceptional service! They handled my application, documentation, and visa perfectly. Everything was approved in record time. I highly recommend Admission Expertz to anyone planning to study abroad.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=85&w=200",
  },
];

export function TestimonialsSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    });
    const interval = setInterval(() => emblaApi.scrollNext(), 5500);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #F8FAFC 0%, #FFFFFF 50%, #F0F6FF 100%)",
      }}
    >
      {/* Background elements */}
      <div
        className="absolute top-0 left-1/4 w-[800px] h-[500px] rounded-full pointer-events-none blur-[150px]"
        style={{ background: "radial-gradient(ellipse, rgba(13,148,136,0.07) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[600px] h-[400px] rounded-full pointer-events-none blur-[130px]"
        style={{ background: "radial-gradient(ellipse, rgba(8,31,61,0.05) 0%, transparent 70%)" }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="tag-primary mb-6 inline-flex">Student Voices</span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Words From Our{" "}
              <span className="text-gradient-primary">Achievers</span>
            </h2>
          </motion.div>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              className="w-12 h-12 rounded-full border-2 border-slate-200 bg-white hover:border-primary hover:bg-primary hover:text-white text-slate-600 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              className="w-12 h-12 rounded-full border-2 border-slate-200 bg-white hover:border-primary hover:bg-primary hover:text-white text-slate-600 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-5 md:-ml-7 pb-4">
            {testimonials.map((t, index) => (
              <div key={index} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-5 md:pl-7 min-w-0">
                <div
                  className="group h-full p-8 rounded-[2rem] border border-slate-100 flex flex-col relative overflow-hidden transition-all duration-400 cursor-default"
                  style={{
                    background: "rgba(255,255,255,0.85)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "0 4px 20px rgba(8,31,61,0.05)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 48px rgba(8,31,61,0.10)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(13,148,136,0.2)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(8,31,61,0.05)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgb(241,245,249)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  }}
                >
                  {/* Subtle gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none rounded-[2rem]" />

                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-slate-600 leading-relaxed mb-8 flex-grow text-[15px] relative z-10">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 mt-auto pt-6 border-t border-slate-100/80 relative z-10">
                    <Image
                      src={t.image}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900 font-heading text-sm">{t.name}</h4>
                      <p className="text-xs text-secondary font-semibold mt-0.5">{t.course}</p>
                      <p className="text-xs text-slate-400 font-medium">{t.university}, {t.country}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`rounded-full transition-all duration-400 ${
                index === selectedIndex
                  ? "bg-primary w-8 h-2.5"
                  : "bg-slate-200 hover:bg-slate-300 w-2.5 h-2.5"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
