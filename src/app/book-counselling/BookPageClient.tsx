"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookCounselling } from "@/components/sections/BookCounselling";
import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Mail } from "lucide-react";

export default function BookPageClient() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page Header */}
        <section className="pt-32 pb-0 bg-slate-50 border-b border-slate-100">
          <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/10 text-sm font-semibold mb-6 uppercase tracking-wider">
                Free Consultation
              </span>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                Book Your Counselling Session
              </h1>
              <p className="text-xl text-slate-600">
                Take the first step. Fill the form below and our expert
                counsellor will reach out to schedule your personalised session.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {[
                { icon: Clock, label: "Mon – Sat", sub: "9:30 AM – 6:30 PM" },
                { icon: MapPin, label: "Coimbatore", sub: "Indra Nagar Office" },
                { icon: Phone, label: "+91 98945 19385", sub: "Call or WhatsApp" },
                { icon: Mail, label: "Email Us", sub: "Immediate Response" },
              ].map((item, i) => (
                <div key={i} className="bg-white border border-slate-100 rounded-2xl p-4 text-center shadow-sm">
                  <div className="w-10 h-10 bg-primary/5 text-primary rounded-xl flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <p className="font-semibold text-slate-900 text-sm">{item.label}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reuse BookCounselling section but without the hero text */}
        <BookCounselling />
      </main>
      <Footer />
    </>
  );
}
