"use client";

import { useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroSection() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const yBg = useTransform(scrollYProgress, [0, 1], ["0px", "-40px"]);

  const handleBookCounselling = useCallback(() => {
    const section = document.getElementById("book-counselling");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push("/book-counselling");
    }
  }, [router]);

  const handleExploreUniversities = useCallback(() => {
    router.push("/universities");
  }, [router]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[100vh] flex flex-col justify-center pt-28 pb-40 lg:pb-5 overflow-hidden bg-[#081321]"
      aria-label="Hero section"
    >
      {/* ── 1. Parallax Background Image ── */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y: yBg }}
      >
        <Image
          src="/images/herobg.png"
          alt="Premium Consultation"
          fill
          priority
          className="object-cover object-center"
        />
      </motion.div>

      {/* ── 2. Animated Background Overlay ── */}
      <motion.div
        initial={{ opacity: 0.95 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-[1]"
        style={{
          background: "linear-gradient(to right, rgba(8,19,33,0.95) 0%, rgba(8,19,33,0.7) 50%, rgba(8,19,33,0.3) 100%)"
        }}
      />

      {/* ── 3. Main Content Container ── */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="max-w-[650px]">
          
          {/* Premium Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#081321]/60 backdrop-blur-md border border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.2)] mb-8 md:mb-10 text-sm font-medium text-white/90 select-none tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C89B3C] shadow-[0_0_8px_rgba(200,155,60,0.8)]" />
              Trusted Education Consultancy Since 2011
            </span>
          </motion.div>

          {/* Headline - Line 1 */}
          <div className="overflow-hidden mb-2">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-5xl md:text-6xl lg:text-[76px] font-bold leading-[1.05] tracking-tight text-white"
            >
              Shape Your Future with
            </motion.h1>
          </div>
          
          {/* Headline - Line 2 */}
          <div className="overflow-hidden mb-8">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-5xl md:text-6xl lg:text-[76px] font-bold leading-[1.05] tracking-tight"
            >
              <span
                style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #C89B3C 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Global Education
              </span>
            </motion.h1>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-[#CBD5E1] mb-12 leading-relaxed font-light max-w-[550px]"
          >
            With over a decade of trusted expertise, we guide ambitious
            students toward admission at the world&apos;s most prestigious
            universities — from application to arrival.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-5 mb-16"
          >
            <motion.div whileHover={{ scale: 1.04, y: -4 }} transition={{ duration: 0.35, ease: "easeOut" }} className="w-full sm:w-auto">
              <Button
                size="lg"
                onClick={handleBookCounselling}
                className="h-[64px] px-10 text-[1.1rem] font-semibold rounded-[20px] border-none text-[#081321] transition-shadow duration-300 shadow-[0_10px_30px_rgba(200,155,60,0.25)] hover:shadow-[0_20px_40px_rgba(200,155,60,0.45)] w-full"
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #C89B3C)",
                }}
              >
                <span className="flex items-center">
                  Book Free Counselling
                  <ArrowRight className="ml-3 w-5 h-5" aria-hidden="true" />
                </span>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04, y: -4 }} transition={{ duration: 0.35, ease: "easeOut" }} className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                onClick={handleExploreUniversities}
                className="h-[64px] px-10 text-[1.1rem] font-semibold rounded-[20px] border-2 border-white/20 bg-transparent text-white hover:border-white hover:bg-white hover:text-[#081321] transition-colors duration-300 w-full shadow-none hover:shadow-[0_15px_35px_rgba(255,255,255,0.15)]"
              >
                <span>
                  Explore Universities
                </span>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* ── 4. Scroll Indicator ── */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
