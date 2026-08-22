"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const slides = [
  {
    id: "domestic",
    eyebrow: "Domestic Admissions",
    headline: (
      <>
        Build Your Future with <span className="text-[#FF1744]">Confidence</span>.<br /> From College Admissions to <span className="text-[#FF1744] relative inline-block">Your Dream Campus<svg className="absolute -bottom-2 left-0 w-full h-[8px] text-[#FF1744]/30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg></span>.
      </>
    ),
    supporting: "Your trusted admission and career guidance partner for colleges and universities across India.",
    description: "Get personalized guidance for college selection, course selection, eligibility, applications, and admissions across India.",
    primaryCta: "Book Free Counselling",
    primaryLink: "/book-counselling",
    secondaryCta: "Talk on WhatsApp",
    secondaryLink: "/contact",
    image: "/images/slide-domestic.jpg",
    cards: [
      { id: "d1", pos: "top-2 -right-1 md:-right-4 lg:-right-6 scale-[0.85] origin-bottom-left", value: "1000+", label: "Colleges Across India" },
      { id: "d2", pos: "bottom-1/4 -left-1 md:-left-4 lg:-left-6 scale-[0.85] origin-right", value: "40+", label: "Popular Courses" },
      { id: "d3", pos: "-bottom-2 right-4 md:right-8 scale-[0.85] origin-top-left", value: "Personalized", label: "Admission Guidance" },
    ]
  },
  {
    id: "global",
    eyebrow: "Global Admissions",
    headline: (
      <>
        Think Beyond <span className="text-[#FF1744]">Borders</span>.<br /> Study Without <span className="text-[#FF1744] relative inline-block">Limits<svg className="absolute -bottom-2 left-0 w-full h-[8px] text-[#FF1744]/30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg></span>.
      </>
    ),
    supporting: "Your trusted partner for international education and global university admissions.",
    description: "From university selection and applications to scholarships and visa assistance, we guide students throughout their overseas education journey.",
    primaryCta: "Explore Global Opportunities",
    primaryLink: "/countries",
    secondaryCta: "Talk on WhatsApp",
    secondaryLink: "/contact",
    image: "/images/slide-global.jpg",
    cards: [
      { id: "g1", pos: "top-8 -left-2 md:-left-6 lg:-left-8 scale-[0.85] origin-bottom-right", value: "10+", label: "Study Destinations" },
      { id: "g2", pos: "bottom-1/3 -right-2 md:-right-6 lg:-right-8 scale-[0.85] origin-left", value: "Scholarships", label: "Guidance Available" },
      { id: "g3", pos: "-bottom-4 left-6 md:left-10 scale-[0.85] origin-top-right", value: "Visa", label: "Assistance" },
    ]
  },
  {
    id: "career",
    eyebrow: "Career Guidance",
    headline: (
      <>
        Choose the Right <span className="text-[#FF1744]">Career</span>.<br /> Build the Right <span className="text-[#FF1744] relative inline-block">Future<svg className="absolute -bottom-2 left-0 w-full h-[8px] text-[#FF1744]/30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg></span>.
      </>
    ),
    supporting: "Personalized career guidance to help students make confident academic and professional decisions.",
    description: "Understand your strengths, explore the right courses, choose the right career path, and plan your next step with expert guidance.",
    primaryCta: "Book Career Counselling",
    primaryLink: "/book-counselling",
    secondaryCta: "Talk to an Expert",
    secondaryLink: "/contact",
    image: "/images/slide-career.jpg",
    cards: [
      { id: "c1", pos: "top-6 -right-2 md:-right-6 lg:-right-8 scale-[0.85] origin-bottom-left", value: "Career", label: "Planning" },
      { id: "c2", pos: "bottom-1/4 -left-2 md:-left-6 lg:-left-8 scale-[0.85] origin-right", value: "Course", label: "Selection" },
      { id: "c3", pos: "-bottom-4 right-8 md:right-12 scale-[0.85] origin-top-left", value: "Personalized", label: "Guidance" },
    ]
  }
];

export function HeroSection() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [isHovered, nextSlide]);

  const textVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (customDelay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: customDelay, ease: "easeOut" as const }
    })
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7, ease: "easeOut" as const }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: 0.5 + (i * 0.1), ease: "easeOut" as const }
    })
  };

  return (
    <>
      <section
        className="relative w-full bg-[#FFFFFF] pt-24 lg:pt-28 pb-10 lg:pb-16 overflow-hidden font-sans group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#F5F7FB] to-transparent rounded-full blur-3xl opacity-60 pointer-events-none -translate-y-1/4 translate-x-1/4" />

        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 w-full relative">
            {slides.map((slide, idx) => {
              const isActive = current === idx;

              return (
                <div
                  key={slide.id}
                  className="col-start-1 row-start-1 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 xl:gap-16 transition-opacity duration-700 ease-in-out"
                  style={{
                    opacity: isActive ? 1 : 0,
                    pointerEvents: isActive ? "auto" : "none",
                    zIndex: isActive ? 10 : 0,
                  }}
                  aria-hidden={!isActive}
                >
                  {/* ─── LEFT SIDE: Content ─── */}
                  <div className="w-full lg:w-[50%] xl:w-[48%] flex flex-col items-center lg:items-start text-center lg:text-left">
                    {/* Eyebrow */}
                    <motion.div
                      custom={0.1}
                      variants={textVariants}
                      initial="hidden"
                      animate={isActive ? "visible" : "hidden"}
                      className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#FF1744]/10 text-[#FF1744] font-semibold text-xs md:text-sm mb-4 uppercase tracking-wider"
                    >
                      {slide.eyebrow}
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                      custom={0.15}
                      variants={textVariants}
                      initial="hidden"
                      animate={isActive ? "visible" : "hidden"}
                      className="text-3xl md:text-4xl lg:text-[48px] leading-[1.15] font-bold text-[#111827] font-[family-name:var(--font-jakarta)] mb-4 tracking-tight"
                    >
                      {slide.headline}
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.h2
                      custom={0.2}
                      variants={textVariants}
                      initial="hidden"
                      animate={isActive ? "visible" : "hidden"}
                      className="text-base md:text-[17px] font-medium text-[#111827]/80 mb-3 font-[family-name:var(--font-jakarta)] leading-relaxed"
                    >
                      {slide.supporting}
                    </motion.h2>

                    {/* Body Text */}
                    <motion.p
                      custom={0.25}
                      variants={textVariants}
                      initial="hidden"
                      animate={isActive ? "visible" : "hidden"}
                      className="text-sm md:text-[15px] text-[#111827]/60 mb-6 max-w-lg leading-relaxed"
                    >
                      {slide.description}
                    </motion.p>

                    {/* Global Admissions Pills */}
                    {slide.id === "global" && (
                      <motion.div
                        custom={0.3}
                        variants={textVariants}
                        initial="hidden"
                        animate={isActive ? "visible" : "hidden"}
                        className="flex flex-wrap gap-2 mb-6 justify-center lg:justify-start"
                      >
                        {["UK", "Germany", "Europe", "Malaysia"].map(country => (
                          <span key={country} className="px-3 py-1 bg-[#F5F7FB] text-[#071B4A] rounded-full text-xs md:text-[13px] font-medium border border-gray-100">{country}</span>
                        ))}
                      </motion.div>
                    )}

                    {/* CTA Buttons */}
                    <motion.div
                      custom={0.35}
                      variants={textVariants}
                      initial="hidden"
                      animate={isActive ? "visible" : "hidden"}
                      className={`flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto ${slide.id === "global" ? "mb-4" : "mb-8"}`}
                    >
                      <Button
                        onClick={() => router.push(slide.primaryLink)}
                        className="w-full sm:w-auto h-[48px] px-6 rounded-xl bg-[#071B4A] hover:bg-[#051336] text-white font-semibold text-[15px] shadow-lg shadow-blue-900/20 transition-all duration-300 font-[family-name:var(--font-jakarta)] flex items-center justify-center gap-2"
                      >
                        {slide.primaryCta}
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => router.push(slide.secondaryLink)}
                        className="w-full sm:w-auto h-[48px] px-6 rounded-xl border-[1.5px] border-[#071B4A] bg-white text-[#071B4A] hover:bg-[#F5F7FB] font-semibold text-[15px] transition-all duration-300 font-[family-name:var(--font-jakarta)] flex items-center justify-center gap-2 shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {slide.secondaryCta}
                      </Button>
                    </motion.div>
                  </div>

                  {/* ─── RIGHT SIDE: Image & Cards ─── */}
                  <div className="w-full lg:w-[45%] xl:w-[48%] relative flex flex-col items-center justify-center">

                    {/* Background Layers */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,27,74,0.03)_0%,transparent_70%)] rounded-full -z-20 blur-3xl" />
                    <div className="absolute top-10 right-0 w-3/4 h-3/4 bg-gradient-to-bl from-[#F5F7FB] to-white rounded-full blur-2xl opacity-80 -z-20" />

                    {/* The Organic Arch Frame */}
                    <div className="relative w-full max-w-[280px] sm:max-w-[310px] md:max-w-[330px] lg:max-w-[360px] xl:max-w-[390px]">
                      <motion.div
                        variants={imageVariants}
                        initial="hidden"
                        animate={isActive ? "visible" : "hidden"}
                        className="relative z-10 w-full"
                      >
                        {/* Background Glow */}
                        <div className="absolute inset-0 bg-[#071B4A]/5 blur-2xl rounded-t-[200px] rounded-b-[40px] translate-y-4" />

                        {/* Frame */}
                        <div className="relative rounded-t-[200px] rounded-b-[40px] overflow-hidden border-[5px] md:border-[6px] border-white shadow-[0_20px_60px_rgba(7,27,74,0.08)] bg-[#F5F7FB] aspect-[3/4]">
                          <Image
                            src={slide.image}
                            alt={slide.eyebrow}
                            fill
                            priority={idx === 0}
                            className="object-cover hover:scale-105 transition-transform duration-700"
                            sizes="(max-width: 768px) 100vw, 420px"
                          />
                        </div>
                      </motion.div>

                      {/* Floating Cards (Desktop Absolute) */}
                      {slide.cards.map((card, i) => (
                        <motion.div
                          key={card.id}
                          custom={i}
                          variants={cardVariants}
                          initial="hidden"
                          animate={isActive ? "visible" : "hidden"}
                          className={`hidden md:flex absolute ${card.pos} flex-col items-center justify-center bg-white shadow-[0_8px_24px_rgba(7,27,74,0.06)] rounded-xl p-3 min-w-[120px] border border-gray-50 z-20 hover:-translate-y-1 transition-transform duration-300`}
                        >
                          <span className="font-bold text-[#071B4A] text-lg mb-0.5 leading-tight">{card.value}</span>
                          <span className="text-[10px] text-gray-500 font-medium text-center uppercase tracking-wider">{card.label}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Floating Cards (Mobile Inline) */}
                    <div className="w-full grid grid-cols-2 gap-2.5 mt-6 md:hidden px-2 relative z-20">
                      {slide.cards.map((card, i) => (
                        <motion.div
                          key={card.id}
                          custom={i}
                          variants={cardVariants}
                          initial="hidden"
                          animate={isActive ? "visible" : "hidden"}
                          className={`flex flex-col items-center justify-center bg-white shadow-[0_6px_20px_rgba(7,27,74,0.06)] rounded-xl p-3 border border-gray-50 ${i === 2 ? 'col-span-2 mx-auto w-2/3' : ''}`}
                        >
                          <span className="font-bold text-[#071B4A] text-[17px] leading-tight">{card.value}</span>
                          <span className="text-[10px] text-gray-500 font-medium text-center uppercase tracking-wider mt-0.5">{card.label}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ─── CAROUSEL CONTROLS ─── */}
          <div className="mt-10 lg:mt-8 flex justify-center items-center gap-4 md:gap-5 relative z-30">
            {/* Left Arrow */}
            <button
              onClick={prevSlide}
              className="w-9 h-9 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-[#071B4A] hover:border-[#071B4A]/30 hover:bg-[#F5F7FB] transition-all"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2.5">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${current === idx ? "w-7 bg-[#FF1744]" : "w-2.5 bg-gray-300 hover:bg-gray-400"}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Right Arrow */}
            <button
              onClick={nextSlide}
              className="w-9 h-9 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-[#071B4A] hover:border-[#071B4A]/30 hover:bg-[#F5F7FB] transition-all"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── BOTTOM TRUST STRIP ─── */}
      <div className="w-full bg-[#071B4A] border-t border-white/10 py-3.5 overflow-hidden relative z-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-center gap-x-4 md:gap-x-8 gap-y-2.5 text-[13px] md:text-[14px] font-medium text-white/90 font-[family-name:var(--font-jakarta)]">
            <span>Global Admissions</span>
            <span className="text-[#FF1744]">•</span>
            <span>Career Guidance</span>
            <span className="text-[#FF1744]">•</span>
            <span>Scholarships</span>
            <span className="text-[#FF1744]">•</span>
            <span>Visa Support</span>
            <span className="text-[#FF1744]">•</span>
            <span>Student Success</span>
          </div>
        </div>
      </div>
    </>
  );
}
