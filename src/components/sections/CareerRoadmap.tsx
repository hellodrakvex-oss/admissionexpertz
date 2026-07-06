"use client";

import { motion } from "framer-motion";
import { Compass, BookOpen, GraduationCap, Briefcase, Award, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const services = [
  { step: "02", title: "Course Selection", icon: Compass, desc: "Aligning your aptitude with future industry demands." },
  { step: "03", title: "University Selection", icon: BookOpen, desc: "Selecting institutions that offer the best global ROI." },
  { step: "04", title: "Admission Support", icon: GraduationCap, desc: "Securing your offer and navigating visa processing." },
  { step: "05", title: "Career Planning", icon: Briefcase, desc: "Guidance on internships and post-study opportunities." },
  { step: "06", title: "Career Success", icon: Award, desc: "Stepping into the global workforce with confidence." },
];

// Reusable animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export function CareerRoadmap() {
  return (
    <section className="py-16 lg:py-20 bg-[#FAF8F5] relative overflow-hidden">
      {/* Background Enhancements */}
      <div className="absolute inset-0 bg-noise opacity-30 z-0 mix-blend-overlay pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-slate-400/5 rounded-full blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/3" />
      
      <div className="container max-w-[1400px] mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 15, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div className="inline-block px-4 py-1 rounded-full bg-slate-900/5 border border-slate-900/10 text-slate-900 font-semibold text-xs mb-4 uppercase tracking-wider shadow-sm">
            Career Guidance
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-slate-900 mb-4 leading-tight">
            Design Your Career.<br />
            <span className="text-primary font-serif italic font-light">Build Your Future.</span>
          </h2>
        </motion.div>

        {/* The Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-12 items-start">
          
          {/* Left: Featured Editorial Card (Step 01) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="lg:col-span-5 xl:col-span-5 relative rounded-[28px] overflow-hidden group h-[280px] md:h-[320px] lg:h-[360px] shadow-2xl flex flex-col justify-end"
          >
            {/* Cinematic Background Image */}
            <div className="absolute inset-0 w-full h-full">
              <Image 
                src="/images/career-consultation-family.png" 
                alt="Career Consultation" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            
            {/* Dark Navy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-[#0A1128]/70 to-transparent transition-opacity duration-700 group-hover:via-[#0A1128]/80" />
            
            {/* Content */}
            <div className="relative z-10 p-6 md:p-8">
              <div className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] md:text-xs font-semibold uppercase tracking-widest mb-3 w-max">
                01 • Career Discovery
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2 leading-tight">
                Discover your true <br className="hidden sm:block"/> global potential.
              </h3>
              <p className="text-slate-300 mb-6 max-w-sm leading-snug text-xs md:text-sm line-clamp-2">
                Expert psychometric testing and one-on-one professional counseling to align your strengths with international opportunities.
              </p>
              <Button size="sm" className="w-max rounded-full group/btn bg-white text-[#0A1128] hover:bg-slate-50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.25)] h-9 px-5 text-sm">
                Learn More
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </Button>
            </div>
          </motion.div>

          {/* Right: Service Cards Grid */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="lg:col-span-7 xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 relative"
          >
            {/* Subtle connecting lines behind grid */}
            <div className="hidden sm:block absolute top-[50%] left-0 w-full h-[1px] bg-slate-900/5 z-0" />
            <div className="hidden sm:block absolute top-0 left-[50%] w-[1px] h-full bg-slate-900/5 z-0" />

            {services.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative bg-white/70 backdrop-blur-xl border border-white/40 rounded-[24px] p-5 md:p-6 group transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.06)] hover:border-[#D4AF37]/30 z-10 overflow-hidden h-[160px] md:h-[170px] flex flex-col justify-center"
                style={{ boxShadow: "inset 0 1px 1px rgba(255,255,255,1), 0 2px 4px -1px rgba(0,0,0,0.02)" }}
              >
                {/* Thin gold accent top bar */}
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/0 to-transparent group-hover:via-[#D4AF37]/40 transition-all duration-500" />
                
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-slate-100 bg-slate-50 flex items-center justify-center text-slate-700 group-hover:border-[#D4AF37]/20 group-hover:text-[#D4AF37] group-hover:bg-[#D4AF37]/5 transition-colors duration-500 shrink-0">
                    <item.icon className="w-5 h-5 md:w-5 md:h-5 stroke-[1.5]" />
                  </div>
                  <span className="text-slate-300 font-heading font-bold text-lg md:text-xl group-hover:text-slate-400 transition-colors duration-500">
                    {item.step}
                  </span>
                </div>
                
                <h4 className="text-lg font-heading font-bold text-slate-900 mb-1.5 group-hover:text-[#D4AF37] transition-colors duration-500 truncate">
                  {item.title}
                </h4>
                <div className="flex items-center justify-between">
                  <p className="text-slate-500 text-xs leading-relaxed truncate max-w-[85%]">
                    {item.desc}
                  </p>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 transition-all duration-500 group-hover:text-[#D4AF37] group-hover:translate-x-1 shrink-0" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Section 6: Premium CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="relative bg-[#0A1128] rounded-[28px] overflow-hidden px-8 py-8 md:py-10 md:px-12 flex flex-col md:flex-row items-center justify-between shadow-xl group max-w-5xl mx-auto"
        >
          {/* Subtle Internal Map/Texture */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <div className="relative z-10 text-center md:text-left mb-6 md:mb-0 max-w-lg">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
              Ready to Shape Your Global Career?
            </h3>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              Book your free one-to-one career counselling session today.
            </p>
          </div>
          
          <div className="relative z-10 shrink-0">
            {/* Soft gold glow behind button */}
            <div className="absolute inset-0 bg-[#D4AF37] blur-[24px] opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
            <Button size="default" className="relative h-12 px-8 rounded-full bg-[#D4AF37] hover:bg-[#C5A028] text-white font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 border-none text-sm">
              Book Free Counselling
            </Button>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
