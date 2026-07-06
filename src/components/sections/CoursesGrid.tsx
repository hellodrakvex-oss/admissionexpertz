"use client";

import { motion } from "framer-motion";
import { Code, Stethoscope, Briefcase, Landmark, Palette, Lightbulb, HeartPulse, Laptop, BarChart, Scale, PenTool, Home } from "lucide-react";
import Link from "next/link";

const courses = [
  { name: "Engineering", icon: Code, color: "text-blue-500", bg: "bg-blue-500/10" },
  { name: "Medicine", icon: Stethoscope, color: "text-red-500", bg: "bg-red-500/10" },
  { name: "MBA", icon: Briefcase, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { name: "Management", icon: Landmark, color: "text-violet-500", bg: "bg-violet-500/10" },
  { name: "Arts & Humanities", icon: Palette, color: "text-pink-500", bg: "bg-pink-500/10" },
  { name: "Science", icon: Lightbulb, color: "text-amber-500", bg: "bg-amber-500/10" },
  { name: "Nursing", icon: HeartPulse, color: "text-rose-500", bg: "bg-rose-500/10" },
  { name: "IT & Software", icon: Laptop, color: "text-cyan-500", bg: "bg-cyan-500/10" },
  { name: "Business", icon: BarChart, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { name: "Law", icon: Scale, color: "text-slate-700", bg: "bg-slate-700/10" },
  { name: "Design", icon: PenTool, color: "text-fuchsia-500", bg: "bg-fuchsia-500/10" },
  { name: "Architecture", icon: Home, color: "text-orange-500", bg: "bg-orange-500/10" },
];

export function CoursesGrid() {
  return (
    <section className="py-24 bg-[#FFFFFF] relative overflow-hidden">
      <div className="absolute inset-0 bg-noise z-0" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-semibold text-sm mb-4 uppercase tracking-wider">
            Explore Programs
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
            Trending Courses
          </h2>
          <p className="text-lg text-slate-600">
            Find the perfect degree that aligns with your passion and career goals. We guide you to the best programs worldwide.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {courses.map((course, index) => (
            <Link key={index} href={`/courses/${course.name.toLowerCase().replace(/ & | /g, "-")}`}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group flex flex-col items-center justify-center p-6 text-center border border-slate-100/50 rounded-3xl hover:border-primary/20 hover:shadow-[0_8px_30px_rgb(8,31,61,0.08)] transition-all duration-300 bg-white/80 glass-card hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-full ${course.bg} ${course.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <course.icon className="w-7 h-7" />
                </div>
                <h3 className="font-semibold text-slate-800 text-sm group-hover:text-primary transition-colors">
                  {course.name}
                </h3>
              </motion.div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
