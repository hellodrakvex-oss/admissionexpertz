"use client";

import { motion } from "framer-motion";
import { GraduationCap, FileText, CalendarCheck, CheckCircle2, ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    title: "Profile Evaluation",
    description: "We assess your academic records, test scores, and extracurriculars to identify suitable scholarships.",
    icon: FileText,
    step: "01",
  },
  {
    title: "Scholarship Shortlisting",
    description: "Match your profile with merit-based, need-based, and country-specific financial aid programs.",
    icon: GraduationCap,
    step: "02",
  },
  {
    title: "Application Preparation",
    description: "Expert assistance with scholarship essays, statements of purpose, and recommendation letters.",
    icon: CalendarCheck,
    step: "03",
  },
  {
    title: "Submission & Award",
    description: "Timely submission and continuous tracking until your final scholarship award is confirmed.",
    icon: CheckCircle2,
    step: "04",
  },
];

export function ScholarshipsTimeline() {
  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFFDF7 0%, #FEFCE8 30%, #F8FAFC 100%)",
      }}
    >
      {/* Warm background blobs */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(13,148,136,0.05) 0%, transparent 70%)" }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="tag-accent mb-8 inline-flex">Financial Aid</span>

            <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Making Global Education{" "}
              <span className="text-gradient-primary">Affordable for You</span>
            </h2>

            <p className="text-lg text-slate-500 mb-10 leading-relaxed">
              Don&apos;t let finances hold you back. Our scholarship specialists help you navigate the complex landscape of international financial aid, so you can focus on your future.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Button
                className="h-14 px-8 text-base font-semibold rounded-full bg-slate-900 hover:bg-primary text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Evaluate My Profile
                <ArrowRight className="ml-2.5 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="h-14 px-8 text-base font-semibold rounded-full border-2 border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300"
              >
                Browse Scholarships
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-slate-100/80">
              {[
                { value: "$5M+", label: "Scholarships Secured", icon: TrendingUp },
                { value: "500+", label: "Students Funded", icon: GraduationCap },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                    <stat.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900 font-heading leading-none mb-0.5">{stat.value}</div>
                    <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Premium Steps */}
          <div className="space-y-5">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex gap-5 p-6 rounded-[1.5rem] border border-white/80 bg-white/70 backdrop-blur-sm hover:border-amber-200/60 hover:shadow-[0_12px_36px_rgba(245,158,11,0.08)] transition-all duration-400 cursor-default"
                style={{ boxShadow: "0 4px 16px rgba(8,31,61,0.04)" }}
              >
                {/* Step Number */}
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center group-hover:bg-amber-400 group-hover:border-amber-400 transition-all duration-300">
                  <step.icon className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Step {step.step}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 font-heading group-hover:text-primary transition-colors duration-300">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Arrow */}
                <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-amber-50 mt-3">
                  <ArrowRight className="w-4 h-4 text-amber-600" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
