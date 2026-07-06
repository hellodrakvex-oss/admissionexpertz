"use client";

import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const stories = [
  {
    name: "Arjun Mehta",
    course: "MSc Artificial Intelligence",
    university: "Imperial College London",
    country: "United Kingdom",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80",
    journey: "Arjun came to us with a dream of studying AI at a top UK institution but struggled with his SOP. Our experts helped him craft a compelling narrative that highlighted his unique projects, securing him an unconditional offer.",
  },
  {
    name: "Priya Sharma",
    course: "MBA in International Business",
    university: "EU Business School",
    country: "Germany",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80",
    journey: "Priya wanted an affordable yet high-quality MBA in Europe. We guided her through the application process for Germany, helping her secure a partial scholarship and successfully navigating the complex visa requirements.",
  }
];

export function SuccessStories() {
  return (
    <section className="py-24 bg-[#FFFFFF] relative overflow-hidden">
      <div className="absolute inset-0 bg-noise z-0" />
      <div className="absolute inset-0 bg-mesh-subtle z-0" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-semibold text-sm mb-4 uppercase tracking-wider">
              Student Journeys
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
              Turning Dreams <br /> Into Reality
            </h2>
            <p className="text-lg text-slate-600">
              Read how we helped students overcome challenges and secure their spots in some of the most competitive programs globally.
            </p>
          </div>
          <Button className="hidden md:flex rounded-full px-6 h-12 bg-slate-900 hover:bg-primary text-white transition-colors">
            View All Stories <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/80 rounded-[2.5rem] p-8 md:p-10 shadow-lg shadow-slate-200/40 border border-white flex flex-col md:flex-row gap-8 items-start group glass-card hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-full md:w-1/3 shrink-0">
                <div className="rounded-3xl overflow-hidden aspect-[4/5] relative">
                  <Image 
                    src={story.image} 
                    alt={story.name} 
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-white font-bold font-heading">{story.name}</h4>
                  </div>
                </div>
              </div>
              
              <div className="w-full md:w-2/3 flex flex-col h-full">
                <Quote className="w-10 h-10 text-slate-200 mb-4" />
                <p className="text-slate-600 leading-relaxed mb-6 italic text-sm md:text-base flex-grow">
                  &ldquo;{story.journey}&rdquo;
                </p>
                
                <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100 backdrop-blur-sm">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Admitted To</div>
                  <div className="font-heading font-bold text-slate-900 mb-1">{story.university}</div>
                  <div className="text-sm text-secondary font-medium">{story.course}</div>
                  <div className="text-xs text-slate-500 mt-2">{story.country}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 md:hidden flex justify-center">
          <Button className="rounded-full px-6 h-12 bg-slate-900 hover:bg-primary text-white w-full">
            View All Stories <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

      </div>
    </section>
  );
}
