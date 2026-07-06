"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91 98945 19385",
    sub: "Mon – Sat, 9:30 AM – 6:30 PM",
    href: "tel:+919894519385",
    color: "bg-secondary/10 text-secondary",
  },
  {
    icon: Mail,
    label: "Email",
    value: "collegeadmissionexpertz@gmail.com",
    sub: "We respond within 24 hours",
    href: "mailto:collegeadmissionexpertz@gmail.com",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: MapPin,
    label: "Office Address",
    value: "3A/1, Indra Nagar, Opp Aloft Hotel",
    sub: "Coimbatore – 641015, Tamil Nadu",
    href: "https://maps.google.com/?q=Admission+Expertz+Coimbatore",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Monday – Saturday",
    sub: "9:30 AM – 6:30 PM IST",
    href: "#",
    color: "bg-slate-100 text-slate-600",
  },
];

export default function ContactPageClient() {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-32 pb-20 bg-primary relative overflow-hidden text-center">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')] bg-cover bg-center" />
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
          <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold mb-6 uppercase tracking-wider">
                Get In Touch
              </span>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-4">
                We&apos;d Love to Hear From You
              </h1>
              <p className="text-white/80 text-xl">
                Whether you&apos;re a student, parent, or school counsellor — our team is ready to help you chart the perfect educational path.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

              {/* Left: Contact Details */}
              <div>
                <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">
                  Contact Information
                </h2>
                <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                  Reach us by phone, WhatsApp, or email — or walk into our office anytime during business hours. Our counsellors are always happy to guide you.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {contactDetails.map((detail, i) => (
                    <motion.a
                      key={i}
                      href={detail.href}
                      target={detail.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-lg hover:border-primary/20 transition-all group block"
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${detail.color}`}>
                        <detail.icon className="w-6 h-6" />
                      </div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{detail.label}</div>
                      <div className="font-semibold text-slate-900 group-hover:text-primary transition-colors leading-relaxed break-all text-base lg:text-lg">{detail.value}</div>
                      <div className="text-xs text-slate-500 mt-1">{detail.sub}</div>
                    </motion.a>
                  ))}
                </div>

                <div className="mt-10 bg-primary rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <h3 className="font-heading font-bold text-2xl mb-2">Chat on WhatsApp</h3>
                  <p className="text-white/70 mb-6 text-sm leading-relaxed">
                    Get instant answers to all your study abroad queries directly on WhatsApp.
                  </p>
                  <a
                    href="https://wa.me/919894519385?text=Hello%2C%20I%20am%20interested%20in%20a%20free%20counselling%20session"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 font-semibold">
                      Open WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              {/* Right: Map */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100 h-[500px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.6506793543846!2d76.9779978!3d11.0033889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8591867f82b7d%3A0xd4edd8d26fe7f0c!2sAloft%20Coimbatore!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Admission Expertz Office Location"
                  />
                </div>
                <div className="mt-6 bg-slate-50 rounded-2xl border border-slate-100 p-5 flex items-center gap-4">
                  <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">3A/1, Indra Nagar, Opp Aloft Hotel</p>
                    <p className="text-sm text-slate-500">Coimbatore – 641015, Tamil Nadu, India</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
