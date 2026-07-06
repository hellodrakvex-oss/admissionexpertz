"use client";

import { motion } from "framer-motion";
import {
  Globe, Building2, Users, FileCheck, CreditCard, Briefcase,
  CheckCircle2, ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

const services = [
  {
    icon: Globe,
    title: "Study Abroad Consultancy",
    description: "Comprehensive end-to-end support for international education, from destination selection to post-arrival.",
    features: [
      "Destination & university matching",
      "Application documentation",
      "Visa processing & mock interviews",
    ],
    href: "/services/study-abroad",
    iconColor: "text-primary",
    iconBg: "bg-primary/5",
    hoverBorder: "group-hover:border-primary/40",
  },
  {
    icon: Building2,
    title: "College Admission",
    description: "Expert guidance for securing seats in top-tier domestic institutions through counselling and support.",
    features: [
      "NEET / JEE / TNEA counselling",
      "Management quota guidance",
      "Direct admission support",
    ],
    href: "/services/college-admission",
    iconColor: "text-secondary",
    iconBg: "bg-secondary/5",
    hoverBorder: "group-hover:border-secondary/40",
  },
  {
    icon: Users,
    title: "Career Counselling",
    description: "Scientific psychometric assessment combined with expert counselling to help you identify the right path.",
    features: [
      "Psychometric testing",
      "One-on-one career mapping",
      "Industry demand analysis",
    ],
    href: "/services/career-guidance",
    iconColor: "text-amber-500",
    iconBg: "bg-amber-500/5",
    hoverBorder: "group-hover:border-amber-500/40",
  },
  {
    icon: FileCheck,
    title: "Visa Assistance",
    description: "Certified visa counsellors handle documentation and prepare students for interviews to ensure high approval rates.",
    features: [
      "Student visa documentation",
      "Financial proof preparation",
      "Mock visa interview coaching",
    ],
    href: "/services/visa-assistance",
    iconColor: "text-primary",
    iconBg: "bg-primary/5",
    hoverBorder: "group-hover:border-primary/40",
  },
  {
    icon: CreditCard,
    title: "Scholarship Assistance",
    description: "Identify and apply for merit-based and need-based financial aid globally, reducing the burden of education.",
    features: [
      "Profile-based scholarship matching",
      "Essay & SOP writing assistance",
      "Financial aid negotiation",
    ],
    href: "/services/scholarships",
    iconColor: "text-secondary",
    iconBg: "bg-secondary/5",
    hoverBorder: "group-hover:border-secondary/40",
  },
  {
    icon: Briefcase,
    title: "Overseas Job Assistance",
    description: "Post-study work visa guidance and international career placement support to leverage your degree globally.",
    features: [
      "Post-study work visa guidance",
      "Resume & LinkedIn optimisation",
      "Interview preparation",
    ],
    href: "/services/jobs-abroad",
    iconColor: "text-amber-500",
    iconBg: "bg-amber-500/5",
    hoverBorder: "group-hover:border-amber-500/40",
  },
];

export default function ServicesPageClient() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        
        {/* Unified Hero + Services Section */}
        <section className="relative min-h-[90vh] pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden flex flex-col">
          
          {/* 1. Visible Premium Background Image */}
          <div 
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=85&w=2000')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          />
          
          {/* Subtle Overlay to ensure text readability without hiding the image */}
          <div 
            className="absolute inset-0 z-0 backdrop-blur-[6px]" 
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(248,250,252,0.92) 100%)",
            }}
          />

          <div className="container mx-auto px-6 md:px-8 relative z-10 flex-1 flex flex-col">
            
            {/* Page Header */}
            <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-sm mb-6 font-semibold text-xs text-slate-700 uppercase tracking-widest">
                  What We Do
                </span>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-slate-900 mb-6 leading-tight tracking-tight">
                  Comprehensive <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/90 to-secondary">
                    Education Services
                  </span>
                </h1>
                <p className="text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto font-medium">
                  From choosing the right career to stepping onto a global campus, we provide a complete ecosystem of premium education services.
                </p>
              </motion.div>
            </div>

            {/* 2 & 3. Services Grid with `auto-rows-fr` ensuring perfectly identical card heights across all rows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1200px] mx-auto w-full auto-rows-fr">
              {services.map((service, index) => (
                <Link key={index} href={service.href} className="flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[1.5rem] h-full">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className={`group flex flex-col w-full h-full bg-white/85 backdrop-blur-xl border border-white p-8 rounded-[1.75rem] transition-all duration-400 cursor-pointer overflow-hidden relative ${service.hoverBorder}`}
                    style={{
                      boxShadow: "0 8px 32px rgba(8,31,61,0.06), inset 0 1px 0 rgba(255,255,255,1)",
                    }}
                    whileHover={{
                      y: -6,
                      boxShadow: "0 24px 48px rgba(8,31,61,0.12), inset 0 1px 0 rgba(255,255,255,1)",
                      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                    }}
                  >
                    {/* Subtle internal glow on hover */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[1.75rem]" 
                      style={{ background: "radial-gradient(circle at top right, rgba(13,148,136,0.04), transparent 70%)" }}
                    />

                    {/* 4. Premium Card Content */}
                    <div className="flex items-center gap-4 mb-6 relative z-10">
                      <div className={`shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center border border-white shadow-sm transition-transform duration-500 group-hover:scale-110 ${service.iconBg}`}>
                        <service.icon className={`w-7 h-7 ${service.iconColor}`} strokeWidth={1.5} />
                      </div>
                      <h2 className="font-heading font-bold text-[1.35rem] text-slate-900 leading-tight group-hover:text-primary transition-colors duration-300">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-slate-600 text-[15px] leading-relaxed mb-6 relative z-10">
                      {service.description}
                    </p>

                    <ul className="space-y-3 mb-8 relative z-10">
                      {service.features.map((f, fi) => (
                        <li key={fi} className="flex items-start gap-3 text-[14px] font-medium text-slate-700">
                          <CheckCircle2 className="w-[18px] h-[18px] shrink-0 text-secondary mt-0.5" strokeWidth={2.5} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    {/* mt-auto guarantees this footer locks to the absolute bottom of the card universally */}
                    <div className="mt-auto pt-6 border-t border-slate-200/60 flex items-center justify-between relative z-10">
                      <span className="text-[15px] font-bold text-slate-900 group-hover:text-primary transition-colors duration-300">
                        Learn More
                      </span>
                      <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:border-primary shadow-sm group-hover:shadow-md">
                        <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors duration-300 -rotate-45 group-hover:rotate-0" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 relative overflow-hidden bg-slate-900">
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(circle at 50% 100%, rgba(13,148,136,0.15) 0%, transparent 60%)",
            }}
          />
          <div className="container mx-auto px-6 md:px-8 text-center max-w-2xl relative z-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-white tracking-tight">
              Not Sure Which Service is Right for You?
            </h2>
            <p className="text-slate-300 mb-10 text-lg leading-relaxed">
              Book a free consultation. Our expert advisors will evaluate your academic profile and recommend the perfect tailored plan for your success.
            </p>
            <Link 
              href="/book-counselling" 
              className="inline-flex items-center justify-center h-14 px-10 text-base font-semibold rounded-full bg-primary hover:bg-secondary text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              Book Free Counselling
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
