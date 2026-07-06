"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Eye, FileText } from "lucide-react";
import Link from "next/link";

const policies = [
  {
    title: "1. Information We Collect",
    icon: FileText,
    content: (
      <div className="space-y-4">
        <p>We collect information that you provide directly to us when using our services. This includes:</p>
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          <li><strong>Personal Information:</strong> Name, email address, phone number, and physical address.</li>
          <li><strong>Academic Information:</strong> Educational background, transcripts, and test scores.</li>
          <li><strong>Financial Information:</strong> Payment details when processing application fees.</li>
        </ul>
      </div>
    )
  },
  {
    title: "2. How We Use Your Information",
    icon: Eye,
    content: (
      <div className="space-y-4">
        <p>We use the information we collect to provide, maintain, and improve our services, including:</p>
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          <li>Processing university applications and visa procedures.</li>
          <li>Communicating with you regarding your application status.</li>
          <li>Sending important updates, security alerts, and support messages.</li>
          <li>Personalising your experience and providing tailored recommendations.</li>
        </ul>
      </div>
    )
  },
  {
    title: "3. Information Sharing",
    icon: Shield,
    content: (
      <div className="space-y-4">
        <p>We do not sell or rent your personal information to third parties. We may share your information with:</p>
        <ul className="list-disc pl-5 space-y-2 text-slate-600">
          <li><strong>Universities & Institutions:</strong> To process your applications.</li>
          <li><strong>Service Providers:</strong> Third-party vendors who assist in our operations.</li>
          <li><strong>Legal Authorities:</strong> When required by law or to protect our rights.</li>
        </ul>
      </div>
    )
  },
  {
    title: "4. Data Security",
    icon: Lock,
    content: (
      <div className="space-y-4">
        <p>We implement appropriate technical and organisational measures to maintain the security of your personal information, including encryption and secure servers. However, no security system is impenetrable, and we cannot guarantee absolute security of your data.</p>
      </div>
    )
  }
];

export default function PrivacyPolicyClient() {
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
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Privacy Policy
              </h1>
              <p className="text-xl text-slate-600 mb-8">
                Your privacy is important to us. This policy outlines how we collect, use, and protect your information.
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
              {policies.map((policy, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-white shadow-xl shadow-slate-200/40 relative group overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                    <policy.icon className="w-32 h-32 text-primary" />
                  </div>
                  
                  <div className="relative z-10">
                    <h2 className="text-2xl font-heading font-bold text-slate-900 mb-6 flex items-center gap-3">
                      {policy.title}
                    </h2>
                    <div className="text-slate-600 leading-relaxed text-lg">
                      {policy.content}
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
                  5. Contact Us
                </h2>
                <div className="text-slate-600 leading-relaxed text-lg space-y-4">
                  <p>If you have any questions or concerns about our Privacy Policy, please contact us at:</p>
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
