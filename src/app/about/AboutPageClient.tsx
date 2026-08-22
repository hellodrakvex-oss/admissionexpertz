"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  CheckCircle2,
  Award,
  Globe,
  Users,
  Heart,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";

const timeline = [
  {
    year: "2011",
    title: "The Beginning",
    desc: "Admission Expertz was founded in Coimbatore with a clear mission: to make quality higher education accessible and transparent for every aspiring student.",
  },
  {
    year: "2015",
    title: "Going Global",
    desc: "Expanded our network internationally with direct tie-ups with universities across the UK, Germany, Singapore, and Malaysia.",
  },
  {
    year: "2018",
    title: "500+ Students Placed",
    desc: "Crossed 500 successful university placements, earning the trust of parents and students across South India.",
  },
  {
    year: "2020",
    title: "1000+ Admissions Milestone",
    desc: "Achieved the landmark of 1000+ students successfully placed in global institutions despite a challenging year.",
  },
  {
    year: "Today",
    title: "Recognised Global Partner",
    desc: "Operating as a leading international education consultancy with partnerships spanning 10+ countries and 100+ universities.",
  },
];

const values = [
  {
    icon: Heart,
    title: "Student-First",
    desc: "Every decision we make is centered around the success and wellbeing of our students.",
  },
  {
    icon: Target,
    title: "Transparency",
    desc: "No hidden fees, no false promises. We believe honest guidance builds lasting trust.",
  },
  {
    icon: Globe,
    title: "Global Outlook",
    desc: "We bring world-class educational opportunities right to students in Coimbatore.",
  },
  {
    icon: Users,
    title: "Personalisation",
    desc: "Every student gets a bespoke, data-driven roadmap tailored to their unique profile.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "We hold ourselves to the highest standards of professionalism and academic guidance.",
  },
  {
    icon: CheckCircle2,
    title: "Accountability",
    desc: "We stand behind our guidance every step of the way — from application to arrival.",
  },
];

export default function AboutPageClient() {
  const router = useRouter();

  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 bg-primary overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10" />

          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />

          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white border border-white/20 text-sm font-semibold mb-6 uppercase tracking-wider">
                Our Story
              </span>

              <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6 max-w-3xl mx-auto leading-tight">
                13 Years of Shaping Global Careers
              </h1>

              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Founded in 2011, Admission Expertz has been guiding students
                and parents through the complex world of higher education with
                clarity, confidence, and care.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission + Image split */}
        <section className="py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">
                  Why We Exist
                </h2>

                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  When our founders saw families making life-changing education
                  decisions without reliable guidance, they knew something had
                  to change. Admission Expertz was born from a conviction that
                  every student, regardless of background, deserves access to
                  the best global education opportunities.
                </p>

                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Today, we are proud to be the most trusted name in education
                  consultancy in Coimbatore — with a team of certified experts,
                  direct university partnerships, and a track record that speaks
                  for itself.
                </p>

                <div className="grid grid-cols-3 gap-6">
                  {[
                    { val: "13+", label: "Years" },
                    { val: "1000+", label: "Students" },
                    { val: "98%", label: "Visa Success" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100"
                    >
                      <div className="text-3xl font-bold font-heading text-primary">
                        {s.val}
                      </div>

                      <div className="text-sm text-slate-500 mt-1">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="rounded-3xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80"
                  alt="Admission Expertz office and team"
                  width={800}
                  height={500}
                  className="w-full h-[500px] object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-4">
                What We Stand For
              </h2>

              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Our values aren&apos;t just words on a wall — they inform every
                conversation, every application, and every student journey.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((val, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-lg hover:border-primary/20 transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <val.icon className="w-7 h-7" />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">
                    {val.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-4">
                Our Journey
              </h2>
            </div>

            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200 md:left-1/2" />

              <div className="space-y-12">
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={`relative flex gap-8 md:gap-0 ${i % 2 === 0
                      ? "md:flex-row"
                      : "md:flex-row-reverse"
                      }`}
                  >
                    <div className="md:w-1/2 pl-20 md:pl-0 md:pr-12 md:text-right">
                      {i % 2 === 0 && (
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:ml-auto max-w-sm">
                          <div className="text-secondary font-bold text-sm uppercase tracking-wider mb-1">
                            {item.year}
                          </div>

                          <h3 className="font-heading font-bold text-xl text-slate-900 mb-2">
                            {item.title}
                          </h3>

                          <p className="text-slate-500 text-sm leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-8 md:left-1/2 top-6 w-4 h-4 bg-secondary rounded-full border-4 border-white shadow -translate-x-1/2" />

                    <div className="md:w-1/2 md:pl-12">
                      {i % 2 !== 0 && (
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 max-w-sm">
                          <div className="text-secondary font-bold text-sm uppercase tracking-wider mb-1">
                            {item.year}
                          </div>

                          <h3 className="font-heading font-bold text-xl text-slate-900 mb-2">
                            {item.title}
                          </h3>

                          <p className="text-slate-500 text-sm leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-5" />

          <div className="relative z-10 container mx-auto px-4 md:px-6 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              Ready to Start Your Journey?
            </h2>

            <p className="text-white/80 text-lg mb-8">
              Book a free consultation today and take the first step toward
              your dream university.
            </p>

            <Button
              size="lg"
              onClick={() => router.push("/book-counselling")}
              className="h-14 px-10 text-base font-semibold rounded-full bg-secondary hover:bg-secondary/90 text-white shadow-lg"
            >
              Book Free Counselling
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}