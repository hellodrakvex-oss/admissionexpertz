"use client";

import { motion } from "framer-motion";
import { Globe, CreditCard, Building2, Briefcase, FileCheck, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Study Abroad",
    description: "End-to-end guidance for international education across top global destinations. From course selection to your first day on campus.",
    icon: Globe,
    accent: "group-hover:border-primary/30 group-hover:shadow-[0_20px_40px_rgba(13,148,136,0.12)]",
    iconColor: "text-primary",
    iconBg: "bg-primary/5",
    href: "/services/study-abroad"
  },
  {
    title: "College Admission",
    description: "Secure your seat in premium domestic and international institutions with our expert admission strategies and counselling.",
    icon: Building2,
    accent: "group-hover:border-secondary/30 group-hover:shadow-[0_20px_40px_rgba(8,31,61,0.12)]",
    iconColor: "text-secondary",
    iconBg: "bg-secondary/5",
    href: "/services/college-admission"
  },
  {
    title: "Career Guidance",
    description: "Scientific assessment and personalized counselling to choose the perfect career path tailored to your specific strengths.",
    icon: Users,
    accent: "group-hover:border-amber-500/40 group-hover:shadow-[0_20px_40px_rgba(245,158,11,0.12)]",
    iconColor: "text-amber-500",
    iconBg: "bg-amber-500/5",
    href: "/services/career-guidance"
  },
  {
    title: "Visa Assistance",
    description: "Seamless visa processing, strict documentation checks, and rigorous mock interview preparations for guaranteed success.",
    icon: FileCheck,
    accent: "group-hover:border-primary/30 group-hover:shadow-[0_20px_40px_rgba(13,148,136,0.12)]",
    iconColor: "text-primary",
    iconBg: "bg-primary/5",
    href: "/services/visa-assistance"
  },
  {
    title: "Scholarships",
    description: "Find and apply for merit-based and need-based financial aid globally to significantly fund your educational journey.",
    icon: CreditCard,
    accent: "group-hover:border-secondary/30 group-hover:shadow-[0_20px_40px_rgba(8,31,61,0.12)]",
    iconColor: "text-secondary",
    iconBg: "bg-secondary/5",
    href: "/services/scholarships"
  },
  {
    title: "Jobs Abroad",
    description: "Post-study work visa guidance, resume building, and international placement support to kickstart your global career.",
    icon: Briefcase,
    accent: "group-hover:border-amber-500/40 group-hover:shadow-[0_20px_40px_rgba(245,158,11,0.12)]",
    iconColor: "text-amber-500",
    iconBg: "bg-amber-500/5",
    href: "/services/jobs-abroad"
  },
];

export function ServicesBento() {
  return (
    <section className="relative bg-slate-50">
      {/* Upper Half: Premium Background Image with Overlay */}
      <div className="relative h-[600px] w-full overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=85&w=2000')",
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
          }}
        />
        {/* Elegant Dark/Teal Overlay (60%) for readability and luxury feel */}
        <div 
          className="absolute inset-0 z-0" 
          style={{
            background: "linear-gradient(to bottom, rgba(8,31,61,0.85) 0%, rgba(13,148,136,0.7) 100%)",
            backdropFilter: "blur(2px)",
          }}
        />

        {/* Text Content inside the Background */}
        <div className="relative z-10 container mx-auto px-6 md:px-8 pt-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-sm mb-8 font-semibold text-xs text-white uppercase tracking-widest">
              What We Do
            </span>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-[1.1] tracking-tight">
              Premium Education <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-emerald-200">
                Services & Solutions
              </span>
            </h2>
            
            <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed font-medium">
              From choosing the right course to settling in a new country, we provide a complete ecosystem of world-class services for your educational journey.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Lower Half: Floating Cards overlapping the background */}
      {/* -mt-48 pulls the grid up so it visibly floats over the background image */}
      <div className="relative z-20 container mx-auto px-6 md:px-8 -mt-32 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto auto-rows-fr">
          
          {services.map((service, index) => (
            <Link 
              key={index}
              href={service.href}
              className="flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[1.5rem]"
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col w-full h-full bg-white p-8 rounded-[1.5rem] border border-slate-200/60 overflow-hidden relative transition-all duration-500 cursor-pointer ${service.accent}`}
                style={{
                  boxShadow: "0 10px 30px rgba(8,31,61,0.06)",
                }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                }}
              >
                {/* Icon Container */}
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div 
                    className={`shrink-0 w-14 h-14 rounded-[1rem] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${service.iconBg}`}
                  >
                    <service.icon className={`w-7 h-7 ${service.iconColor}`} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-slate-900 tracking-tight group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-slate-500 text-[15px] leading-relaxed relative z-10 flex-1">
                  {service.description}
                </p>
                
                {/* Action Arrow (Locked to Bottom) */}
                <div className="mt-8 flex items-center gap-3 relative z-10">
                  <span className="text-[14px] font-bold text-slate-900 group-hover:text-primary transition-colors duration-300">
                    Learn More
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary transition-all duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
              </motion.div>
            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}
