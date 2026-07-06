"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Which countries do you provide admission guidance for?",
    answer: "We provide comprehensive admission guidance for top global destinations including the UK, Germany, Singapore, Malaysia, Dubai, Russia, Philippines, and various European countries. Our services cover both domestic and international universities."
  },
  {
    question: "Do you help with scholarships and financial aid?",
    answer: "Yes, absolutely. We evaluate your academic profile and help you identify and apply for merit-based, need-based, and country-specific scholarships to make your education more affordable."
  },
  {
    question: "What is included in your visa assistance program?",
    answer: "Our visa assistance covers everything from document compilation and financial proof checking to filling out application forms and conducting rigorous mock interviews to ensure a high success rate."
  },
  {
    question: "How long does the entire admission process take?",
    answer: "The timeline varies by country and university intake. Generally, we recommend starting the process 6-8 months before your intended intake to allow ample time for university shortlisting, application processing, and visa procedures."
  },
  {
    question: "Do you offer post-study work and PR guidance?",
    answer: "Yes, our career guidance extends beyond just college admission. We provide detailed information regarding post-study work rights, internship opportunities, and pathways to permanent residency in your chosen country."
  }
];

export function FAQSection() {
  return (
    <section className="py-24 bg-[#FCFCFD] relative overflow-hidden">
      <div className="absolute inset-0 bg-noise z-0" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          <div className="lg:col-span-5">
            <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm mb-4 uppercase tracking-wider">
              FAQ
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-6">
              Got Questions? <br /> We Have Answers.
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Find answers to the most common questions about our services, admission processes, and studying abroad.
            </p>
            <div className="p-8 bg-white/60 rounded-3xl border border-slate-100 backdrop-blur-sm shadow-sm">
              <h4 className="font-bold text-slate-900 mb-2">Still have questions?</h4>
              <p className="text-sm text-slate-500 mb-4">Can&apos;t find the answer you&apos;re looking for? Please chat to our friendly team.</p>
              <a href="mailto:collegeadmissionexpertz@gmail.com" className="text-primary font-semibold hover:underline flex items-center gap-2">Get in touch <ArrowRight className="w-4 h-4"/></a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Accordion className="w-full space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`} 
                    className="bg-white/80 border border-slate-200/60 rounded-2xl px-6 data-[state=open]:border-primary/30 data-[state=open]:shadow-md transition-all glass-card"
                  >
                    <AccordionTrigger className="text-left font-bold text-slate-900 hover:text-primary py-6 font-heading text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
