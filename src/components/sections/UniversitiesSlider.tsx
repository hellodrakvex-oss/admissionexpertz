"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const universities = [
  {
    name: "University of Oxford",
    country: "United Kingdom",
    ranking: "Top 5 Global",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=85&w=1200",
    courses: ["Business", "Medicine", "Engineering"],
    flag: "🇬🇧",
  },
  {
    name: "Technical University of Munich",
    country: "Germany",
    ranking: "Top Engineering",
    image: "https://images.unsplash.com/photo-1592289146199-52e0beccb795?auto=format&fit=crop&q=85&w=1200",
    courses: ["IT", "Engineering", "Science"],
    flag: "🇩🇪",
  },
  {
    name: "National University of Singapore",
    country: "Singapore",
    ranking: "Top in Asia",
    image: "https://images.unsplash.com/photo-1558021211-6d1403321394?auto=format&fit=crop&q=85&w=1200",
    courses: ["MBA", "Computer Science", "Arts"],
    flag: "🇸🇬",
  },
  {
    name: "University of Melbourne",
    country: "Australia",
    ranking: "Top 20 Global",
    image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&q=85&w=1200",
    courses: ["Management", "Law", "Medicine"],
    flag: "🇦🇺",
  },
  {
    name: "University of Toronto",
    country: "Canada",
    ranking: "Top Research Hub",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=85&w=1200",
    courses: ["Finance", "Data Science", "Arts"],
    flag: "🇨🇦",
  },
];

export function UniversitiesSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start" });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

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
    <section className="py-24 lg:py-28 relative overflow-hidden">
      {/* Premium Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&q=85&w=2000')",
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Soft Overlay — visible image with light blend */}
      <div
        className="absolute inset-0 z-0 backdrop-blur-[4px]"
        style={{
          background: "linear-gradient(160deg, rgba(8,31,61,0.88) 0%, rgba(8,31,61,0.75) 50%, rgba(13,148,136,0.65) 100%)",
        }}
      />

      <div className="container mx-auto px-6 md:px-8 relative z-10 max-w-[1300px]">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-14">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 font-semibold text-[11px] text-white uppercase tracking-widest">
              Premium Institutions
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-4">
              Our Partner{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-200">
                Universities
              </span>
            </h2>
            <p className="text-white/75 text-lg leading-relaxed font-medium max-w-xl">
              Get direct admission to some of the world&apos;s most prestigious universities through our strategic academic partnerships.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex items-center gap-3 flex-shrink-0"
          >
            <Link
              href="/universities"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-white text-slate-900 font-bold shadow-lg hover:bg-primary hover:text-white hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              All Universities
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Carousel with Side Arrows */}
        <div className="relative group/carousel">

          {/* Left Arrow */}
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 -left-6 lg:-left-8 z-20 w-14 h-14 rounded-full bg-white/15 backdrop-blur-xl border border-white/25 items-center justify-center text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:bg-white hover:text-slate-900 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white hover:scale-110 disabled:opacity-0 disabled:pointer-events-none"
            aria-label="Previous university"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
          </button>

          {/* Carousel */}
          <div className="overflow-hidden py-4 -my-4" ref={emblaRef}>
            <div className="flex -ml-6">
              {universities.map((uni, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-[0_0_100%] sm:flex-[0_0_52%] lg:flex-[0_0_35%] pl-6 min-w-0"
                >
                  <div
                    className="group relative flex flex-col w-full overflow-hidden cursor-pointer transition-all duration-500"
                    style={{
                      borderRadius: "22px",
                      background: "linear-gradient(160deg, #0F172A 0%, #1E293B 100%)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      boxShadow: "0 4px 6px rgba(0,0,0,0.2), 0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = "translateY(-10px) scale(1.01)";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 6px rgba(0,0,0,0.3), 0 32px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(13,148,136,0.4), inset 0 1px 0 rgba(255,255,255,0.1)";
                      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(13,148,136,0.5)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = "translateY(0) scale(1)";
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 6px rgba(0,0,0,0.2), 0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)";
                      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
                    }}
                  >
                    {/* Image Area */}
                    <div
                      className="relative h-[240px] overflow-hidden flex-shrink-0"
                      style={{ borderRadius: "20px 20px 0 0", background: "#0F172A" }}
                    >
                      <Image
                        src={uni.image}
                        alt={uni.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover opacity-90 transition-transform duration-[1.4s] ease-[0.22,1,0.36,1] group-hover:scale-[1.07] group-hover:opacity-100"
                      />

                      {/* Deep bottom gradient fading INTO the dark card */}
                      <div
                        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
                        style={{ background: "linear-gradient(to top, #0F172A 0%, rgba(15,23,42,0.8) 40%, transparent 100%)" }}
                      />

                      {/* Ranking Badge */}
                      <div
                        className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-lg"
                        style={{ background: "rgba(15,23,42,0.85)", backdropFilter: "blur(12px)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.25)" }}
                      >
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {uni.ranking}
                      </div>

                      {/* Country Badge */}
                      <div
                        className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold shadow-lg"
                        style={{ background: "rgba(15,23,42,0.85)", backdropFilter: "blur(12px)", color: "rgba(255,255,255,0.85)", border: "1px solid rgba(255,255,255,0.12)" }}
                      >
                        {uni.flag}&nbsp;{uni.country}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-col px-7 pt-5 pb-7">

                      {/* University Name */}
                      <h3
                        className="font-heading font-bold text-white mb-3 leading-tight tracking-tight transition-colors duration-300 group-hover:text-teal-300"
                        style={{ fontSize: "1.2rem" }}
                      >
                        {uni.name}
                      </h3>

                      {/* Course Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {uni.courses.map((course, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-semibold px-3 py-1 rounded-full transition-all duration-300"
                            style={{
                              background: "rgba(255,255,255,0.06)",
                              color: "rgba(255,255,255,0.55)",
                              border: "1px solid rgba(255,255,255,0.08)",
                            }}
                          >
                            {course}
                          </span>
                        ))}
                      </div>

                      {/* Card Footer CTA */}
                      <div
                        className="flex items-center justify-between pt-5"
                        style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
                      >
                        <span
                          className="text-[13px] font-bold uppercase tracking-widest transition-colors duration-300 group-hover:text-teal-300"
                          style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em" }}
                        >
                          Explore University
                        </span>
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-400 group-hover:bg-primary group-hover:shadow-[0_0_20px_rgba(13,148,136,0.5)]"
                          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                        >
                          <ArrowRight
                            className="w-4 h-4 text-white/40 group-hover:text-white transition-all duration-300 -rotate-45 group-hover:rotate-0"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 -right-6 lg:-right-8 z-20 w-14 h-14 rounded-full bg-white/15 backdrop-blur-xl border border-white/25 items-center justify-center text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:bg-white hover:text-slate-900 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white hover:scale-110 disabled:opacity-0 disabled:pointer-events-none"
            aria-label="Next university"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
          </button>
        </div>

        {/* Mobile Arrows */}
        <div className="flex md:hidden justify-center gap-4 mt-8">
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-md shadow-sm flex items-center justify-center text-white hover:bg-white hover:text-slate-900 transition-all duration-300 disabled:opacity-40"
            aria-label="Previous university"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-md shadow-sm flex items-center justify-center text-white hover:bg-white hover:text-slate-900 transition-all duration-300 disabled:opacity-40"
            aria-label="Next university"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
