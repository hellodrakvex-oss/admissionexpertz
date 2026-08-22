"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const processSteps = [
  { 
    step: "01", 
    title: "Career Counselling", 
    desc: "Professional one-to-one counselling to understand your goals, strengths, and aspirations." 
  },
  { 
    step: "02", 
    title: "Course Selection", 
    desc: "Identifying the perfect academic program aligned with your career trajectory." 
  },
  { 
    step: "03", 
    title: "University Shortlisting", 
    desc: "Curating a personalized list of world-class universities that fit your profile." 
  },
  { 
    step: "04", 
    title: "Application Support", 
    desc: "End-to-end assistance with SOPs, LORs, and crafting winning applications." 
  },
  { 
    step: "05", 
    title: "Visa & Finance", 
    desc: "Expert guidance for educational loans, scholarships, and visa mock interviews." 
  },
  { 
    step: "06", 
    title: "Pre-Departure", 
    desc: "Comprehensive briefing to ensure you are fully prepared for your new global journey." 
  }
];

export function ProcessTimeline() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden flex flex-col items-center">
      {/* Premium Full-Width Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2500"
          alt="Process Timeline Background"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
          quality={80}
        />
      </div>
      {/* Soft Overlay for readability (light theme) */}
      <div className="absolute inset-0 z-0 bg-white/75 backdrop-blur-[2px]" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10 max-w-[1400px]">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 border border-slate-200 shadow-sm mb-6 font-semibold text-[11px] text-slate-700 uppercase tracking-widest backdrop-blur-md">
              How It Works
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
              Your Journey to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Global Success
              </span>
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed font-medium">
              A transparent, proven 6-step process designed to take you from confusion to a confirmed seat at a top-tier international university.
            </p>
          </motion.div>
        </div>

        {/* Process Flow */}
        <div className="relative mb-24">
          
          {/* Animated Connecting Line (Hidden on Mobile/Tablet, visible on Desktop) */}
          <div className="hidden xl:block absolute top-[4.5rem] left-[8%] right-[8%] h-0.5 bg-slate-200/50 z-0 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
              className="h-full bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-400 shadow-[0_0_10px_rgba(20,184,166,0.6)]"
            />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 relative z-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col bg-white/90 backdrop-blur-xl rounded-3xl p-7 border border-white cursor-default transition-all duration-500"
                style={{
                  boxShadow: "0 12px 32px rgba(8,31,61,0.06), inset 0 1px 0 rgba(255,255,255,1)"
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-8px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 24px 48px rgba(8,31,61,0.12), 0 0 0 1px rgba(13,148,136,0.2), inset 0 1px 0 rgba(255,255,255,1)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(8,31,61,0.06), inset 0 1px 0 rgba(255,255,255,1)";
                }}
              >
                {/* Large Step Number */}
                <div className="mb-6 relative">
                  <span className="font-heading font-black text-6xl text-slate-100 group-hover:text-emerald-50 transition-colors duration-500 block leading-none">
                    {step.step}
                  </span>
                  <div className="absolute top-1/2 left-4 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100">
                    <ArrowRight className="w-4 h-4 text-emerald-600" strokeWidth={3} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                  <h3 className="font-heading font-bold text-slate-900 text-[17px] mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 text-[14px] leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
                
                {/* Small indicator at bottom */}
                <div className="mt-6 pt-5 border-t border-slate-100/80 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-emerald-500 transition-colors duration-300">
                    Step {step.step}
                  </span>
                  <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-emerald-500 transition-colors duration-300" strokeWidth={3} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h3 className="font-heading font-bold text-2xl text-slate-900 mb-8">
            Ready to Start Your Journey?
          </h3>
          <Link
            href="/book-counselling"
            className="inline-flex items-center justify-center gap-3 h-14 px-10 rounded-full bg-slate-900 text-white font-bold text-[15px] shadow-[0_8px_20px_rgba(15,23,42,0.15)] hover:bg-primary hover:shadow-[0_12px_24px_rgba(13,148,136,0.25)] hover:-translate-y-1 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Book Free Counselling
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
