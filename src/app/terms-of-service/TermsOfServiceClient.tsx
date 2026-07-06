"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Scale, CheckCircle2, AlertCircle, FileText } from "lucide-react";
import Link from "next/link";

const terms = [
  {
    title: "1. Acceptance of Terms",
    icon: CheckCircle2,
    content: (
      <div className="space-y-4">
        <p>By accessing and using the Admission Expertz website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
      </div>
    )
  },
  {
    title: "2. Description of Services",
    icon: FileText,
    content: (
      <div className="space-y-4">
        <p>Admission Expertz provides educational consultancy services, including but not limited to:</p>
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          <li>University and course shortlisting.</li>
          <li>Application assistance and document review.</li>
          <li>Visa processing guidance.</li>
          <li>Pre-departure briefings and career counselling.</li>
        </ul>
        <p>We act as an intermediary between students and educational institutions. Final admission and visa decisions are solely at the discretion of the respective universities and embassies.</p>
      </div>
    )
  },
  {
    title: "3. User Responsibilities",
    icon: AlertCircle,
    content: (
      <div className="space-y-4">
        <p>As a user of our services, you agree to:</p>
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          <li>Provide accurate, current, and complete information during the application process.</li>
          <li>Submit authentic documents (transcripts, certificates, test scores).</li>
          <li>Adhere to the deadlines set by universities and Admission Expertz.</li>
          <li>Pay all applicable fees required by universities and visa authorities.</li>
        </ul>
      </div>
    )
  },
  {
    title: "4. Limitation of Liability",
    icon: Scale,
    content: (
      <div className="space-y-4">
        <p>Admission Expertz shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. We do not guarantee admission to any specific institution or the approval of any visa application.</p>
      </div>
    )
  }
];

export default function TermsOfServiceClient() {
  return (
    <>
      <Navbar />
      <main className="bg-slate-50 min-h-screen relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-noise opacity-50 z-0 mix-blend-overlay pointer-events-none" />
        
        {/* Hero Section */}
        <section className="relative pt-40 pb-24 overflow-hidden z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FDFBF7] to-slate-50 opacity-90" />
          <div className="container mx-auto px-4 md:px-6 relative text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto"
            >
              <div className="w-16 h-16 bg-white shadow-xl rounded-2xl flex items-center justify-center mx-auto mb-8 border border-slate-100">
                <Scale className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Terms of Service
              </h1>
              <p className="text-xl text-slate-600 mb-8">
                Please read these terms carefully before using our educational consultancy services.
              </p>
              
              {/* Last Updated Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="text-sm font-medium text-slate-600">Last Updated: October 15, 2023</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 pb-24 z-10 relative">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="space-y-8">
              {terms.map((term, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-white shadow-xl shadow-slate-200/40 relative group overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                    <term.icon className="w-32 h-32 text-primary" />
                  </div>
                  
                  <div className="relative z-10">
                    <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6 flex items-center gap-3">
                      {term.title}
                    </h2>
                    <div className="text-slate-600 leading-relaxed text-lg">
                      {term.content}
                    </div>
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-white shadow-xl shadow-slate-200/40 relative"
              >
                <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6">
                  5. Contact Information
                </h2>
                <div className="text-slate-600 leading-relaxed text-lg space-y-4">
                  <p>If you have any queries regarding these terms, you can reach us at:</p>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <p className="font-medium text-slate-900">Admission Expertz</p>
                    <p>3A/1, Indra Nagar, Opp Aloft Hotel</p>
                    <p>Coimbatore – 641015</p>
                    <p className="mt-2 text-primary font-medium">collegeadmissionexpertz@gmail.com</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-primary text-white text-center relative overflow-hidden z-10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-5" />
          <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Book a free consultation today and take the first step toward your dream university.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="h-14 px-10 text-base font-semibold rounded-full bg-secondary hover:bg-secondary/90 text-white shadow-lg"
              >
                Book Free Counselling
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
