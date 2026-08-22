"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const features = [
  "13+ Years of Industry Experience",
  "Expert Career Counsellors",
  "100+ Partner Institutions",
  "Study in 10+ Countries",
  "End-to-End Admission Support",
  "Visa & Scholarship Guidance",
  "Personalized Career Planning",
  "Trusted by Thousands of Students"
];

export function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-[#FAFCFF]">
      {/* Static Premium Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=2500"
          alt="Why Choose Us Background"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
          quality={80}
        />
      </div>
      <div 
        className="absolute inset-0 z-0 bg-white/90 backdrop-blur-[2px]"
      />

      <div className="container mx-auto px-6 lg:px-8 relative z-10 max-w-[1300px]">
        <div className="flex flex-col lg:flex-row gap-16 xl:gap-24 items-center">
          
          {/* Left Side (45%) - Large Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[45%] relative"
          >
            <div 
              className="relative rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(8,31,61,0.15)] border border-white"
            >
              <div className="aspect-[4/5] relative">
                <Image 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=85&w=1200" 
                  alt="Professional Education Consulting" 
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* Right Side (55%) - Content */}
          <div className="w-full lg:w-[55%]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-slate-200/80 shadow-sm mb-6 font-semibold text-[11px] text-slate-700 uppercase tracking-widest">
                Why Admission Expertz
              </span>
              
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
                Your Success Starts With{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Trusted Guidance.
                </span>
              </h2>
              
              <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-xl">
                We don&apos;t just process applications; we engineer careers. Discover why thousands of families trust us with their most important educational decisions.
              </p>
            </motion.div>

            {/* Feature List - 2 Columns */}
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="shrink-0 w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 group-hover:text-white transition-colors duration-300" strokeWidth={2.5} />
                  </div>
                  <span className="font-semibold text-slate-700 text-[15px] group-hover:text-slate-900 transition-colors duration-300">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                href="/book-counselling"
                className="inline-flex items-center justify-center gap-3 h-14 px-10 rounded-full bg-slate-900 text-white font-bold text-[15px] shadow-[0_8px_20px_rgba(15,23,42,0.15)] hover:bg-primary hover:shadow-[0_12px_24px_rgba(13,148,136,0.25)] hover:-translate-y-1 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Talk to Our Experts
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
