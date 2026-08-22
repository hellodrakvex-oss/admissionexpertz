"use client";

import { motion } from "framer-motion";
import { 
  ArrowRight, Brain, Compass, Target, GraduationCap, CheckCircle2, ChevronDown,
  FileCheck, Award
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";

// --- DATA ---

const journeySteps = [
  { step: "01", title: "Career Assessment", desc: "Scientific evaluation of your aptitude and personality." },
  { step: "02", title: "Understand Your Interests", desc: "Deep dive into what drives and motivates your career choices." },
  { step: "03", title: "Choose the Right Course", desc: "Select academic programs that offer the best future prospects." },
  { step: "04", title: "Select Best College", desc: "Shortlist institutions based on curriculum, ROI, and location." },
  { step: "05", title: "Admission Guidance", desc: "Crafting winning applications, SOPs, and securing scholarships." },
  { step: "06", title: "Career Success", desc: "Step into the professional world with confidence and clarity." },
];

const careerOptions = [
  { title: "Engineering", image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800" },
  { title: "Medical", image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" },
  { title: "Management", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" },
  { title: "MBA", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" },
  { title: "Arts", image: "https://images.unsplash.com/photo-1460518451285-97b6aa326961?auto=format&fit=crop&q=80&w=800" },
  { title: "Science", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800" },
  { title: "Law", image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800" },
  { title: "Computer Science", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800" },
  { title: "Design", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800" },
  { title: "Nursing", image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=800" },
];

const whyFeatures = [
  { title: "Expert Counsellors", desc: "Work with industry veterans who have guided thousands of successful students globally." },
  { title: "Data-Driven Insights", desc: "We use advanced psychometric tools to map your innate strengths to real-world careers." },
  { title: "End-to-End Support", desc: "From your first assessment to your final visa approval, we are with you at every step." },
  { title: "Unbiased Recommendations", desc: "100% transparent advice focused entirely on your career growth and personal success." },
];

const processSteps = [
  { step: "01", title: "Register", icon: FileCheck },
  { step: "02", title: "Counselling", icon: Brain },
  { step: "03", title: "Career Analysis", icon: Compass },
  { step: "04", title: "Course Selection", icon: Target },
  { step: "05", title: "Admission", icon: GraduationCap },
  { step: "06", title: "Success", icon: Award },
];

const successStories = [
  {
    name: "Arjun Mehta",
    course: "MSc Artificial Intelligence",
    college: "Technical University of Munich",
    country: "Germany",
    story: "Admission Expertz completely changed my perspective. Their career mapping aligned my passion for coding with AI, and their admission guidance helped me secure a spot in one of Europe's top universities.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Sneha Patel",
    course: "MBA in International Business",
    college: "University of Melbourne",
    country: "Australia",
    story: "I was confused about my MBA specialization. The counselling sessions provided immense clarity, and the end-to-end support made my transition to Australia completely seamless.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
  },
];

const faqs = [
  { q: "What is psychometric career assessment?", a: "It is a scientific tool used to evaluate your personality, aptitude, and interests to suggest the most suitable career paths." },
  { q: "How long does the counselling process take?", a: "The initial assessment and counselling session takes about 2-3 hours, followed by continuous guidance throughout your admission journey." },
  { q: "Do you guarantee admission to top universities?", a: "While we have a near 100% success rate, admission depends on your academic profile. We guarantee the highest quality of application support to maximize your chances." },
  { q: "Can I change my stream after 12th?", a: "Absolutely. Our experts analyze your aptitude to safely guide you through stream changes without compromising your future prospects." },
];

// --- COMPONENT ---

export default function CareerGuidanceClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col bg-white">

        {/* =========================================
            SECTION 1: PREMIUM FULL-SCREEN HERO
        ========================================= */}
        <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0 scale-105 transform motion-safe:animate-slow-pan">
            <Image 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2500"
              alt="Career Guidance Hero"
              fill
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
              priority={true}
              quality={80}
            />
          </div>
          {/* Premium Gradient Overlay */}
          <div 
            className="absolute inset-0 z-0"
            style={{
              background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(15,23,42,0.9) 100%)",
            }}
          />
          
          <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center pt-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-8">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white text-xs font-semibold tracking-widest uppercase">Expert Career Consulting</span>
              </div>
              
              <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] mb-8">
                Design Your <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
                  Global Future.
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
                Transform confusion into absolute clarity. Partner with world-class career counsellors to map your journey to top international universities.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href="/book-counselling" className="w-full sm:w-auto h-16 px-10 rounded-full bg-white text-slate-900 font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                  Book Free Career Guidance
                </Link>
                <Link href="/contact" className="w-full sm:w-auto h-16 px-10 rounded-full bg-transparent border-2 border-white/30 text-white font-bold text-lg flex items-center justify-center hover:bg-white/10 hover:border-white/60 transition-all duration-300 backdrop-blur-sm">
                  Talk to an Expert
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =========================================
            SECTION 2: INTERACTIVE CAREER JOURNEY
        ========================================= */}
        <section className="py-32 bg-slate-50 relative">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-24">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
                The Career Journey
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                A proven, step-by-step methodology to unlock your potential and secure your dream career.
              </p>
            </div>

            <div className="relative max-w-4xl mx-auto">
              {/* Central Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-slate-200 -translate-x-1/2 rounded-full" />

              <div className="space-y-12 md:space-y-24">
                {journeySteps.map((step, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                  >
                    {/* Center Node */}
                    <div className="absolute left-4 md:left-1/2 w-12 h-12 bg-white rounded-full border-4 border-slate-50 shadow-xl flex items-center justify-center -translate-x-1/2 z-10 mt-1 md:mt-0">
                      <div className="w-4 h-4 rounded-full bg-slate-900" />
                    </div>

                    {/* Content Card */}
                    <div className={`ml-16 md:ml-0 w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                      <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500">
                        <span className="text-5xl font-heading font-black text-slate-100 block mb-4 leading-none">
                          {step.step}
                        </span>
                        <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                        <p className="text-slate-600 text-lg leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            SECTION 3: CAREER OPTIONS
        ========================================= */}
        <section className="py-32 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
                  Explore Career Options
                </h2>
                <p className="text-lg text-slate-600">
                  Discover diverse academic pathways tailored to modern industry demands.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {careerOptions.map((cat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group relative h-[320px] rounded-3xl overflow-hidden cursor-pointer"
                >
                  <Image 
                    src={cat.image} 
                    alt={cat.title} 
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <h3 className="text-2xl font-bold text-white mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                      {cat.title}
                    </h3>
                    <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 flex items-center gap-2 text-emerald-300 font-semibold">
                      Learn More <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================
            SECTION 4: WHY CHOOSE US (SPLIT LAYOUT)
        ========================================= */}
        <section className="py-32 bg-slate-900 text-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Side: Large Image */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative h-[600px] rounded-[2.5rem] overflow-hidden"
              >
                <Image 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200" 
                  alt="Career Counselling Session" 
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/20" />
              </motion.div>

              {/* Right Side: Features */}
              <div className="space-y-12">
                <div>
                  <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-white">
                    Why Admission Expertz
                  </h2>
                  <p className="text-lg text-slate-400">
                    We don&apos;t just process applications; we engineer successful careers.
                  </p>
                </div>

                <div className="space-y-10">
                  {whyFeatures.map((feature, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="flex gap-6"
                    >
                      <div className="shrink-0 w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                        <p className="text-slate-400 text-lg leading-relaxed">{feature.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            SECTION 5: HORIZONTAL TIMELINE
        ========================================= */}
        <section className="py-32 bg-slate-50 overflow-hidden">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-24">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
                Career Assessment Process
              </h2>
            </div>

            <div className="relative">
              {/* Horizontal Line (Desktop) */}
              <div className="hidden lg:block absolute top-12 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-6 relative z-10">
                {processSteps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="w-24 h-24 rounded-full bg-white shadow-xl border-4 border-slate-50 flex flex-col items-center justify-center mb-6 text-slate-900">
                      <span className="text-sm font-bold text-slate-400 mb-1">Step {step.step}</span>
                      <step.icon className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            SECTION 6: STUDENT SUCCESS STORIES
        ========================================= */}
        <section className="py-32 bg-white">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
                Student Success Stories
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              {successStories.map((story, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="bg-slate-50 rounded-[2.5rem] p-10 flex flex-col gap-8 border border-slate-100"
                >
                  <div className="flex items-center gap-6">
                    <Image 
                      src={story.image} 
                      alt={story.name} 
                      width={96}
                      height={96}
                      className="rounded-full object-cover shadow-lg border-4 border-white"
                    />
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{story.name}</h3>
                      <p className="text-emerald-600 font-semibold">{story.course}</p>
                      <p className="text-slate-500">{story.college}, {story.country}</p>
                    </div>
                  </div>
                  <p className="text-xl text-slate-700 leading-relaxed italic">
                    &ldquo;{story.story}&rdquo;
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================
            SECTION 7: FAQ
        ========================================= */}
        <section className="py-32 bg-slate-50">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-8 text-left focus:outline-none"
                  >
                    <span className="text-xl font-bold text-slate-900 pr-8">{faq.q}</span>
                    <div className={`w-10 h-10 shrink-0 rounded-full bg-slate-50 flex items-center justify-center transition-transform duration-300 ${openFaq === idx ? 'rotate-180 bg-emerald-50 text-emerald-600' : ''}`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="p-8 pt-0 text-lg text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================
            FINAL CTA
        ========================================= */}
        <section className="relative py-40 overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 z-0 scale-105">
            <Image 
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2500"
              alt="Career Guidance CTA"
              fill
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center" }}
              quality={80}
            />
          </div>
          <div 
            className="absolute inset-0 z-0 bg-slate-900/80 backdrop-blur-sm"
          />
          
          <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-7xl font-heading font-bold text-white mb-10 leading-tight">
                Ready to accelerate <br className="hidden md:block" />
                your career?
              </h2>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href="/book-counselling" className="w-full sm:w-auto h-16 px-12 rounded-full bg-white text-slate-900 font-bold text-lg flex items-center justify-center hover:scale-105 transition-transform duration-300">
                  Book Free Career Guidance
                </Link>
                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto h-16 px-12 rounded-full bg-[#25D366] text-white font-bold text-lg flex items-center justify-center gap-3 hover:scale-105 transition-transform duration-300 shadow-xl shadow-[#25D366]/20">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
