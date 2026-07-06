"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Data & Components
import { articles } from "@/lib/articles";
import { ArticleCard } from "./components/ArticleCard";

// Animation configuration
const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function BlogPage() {
  // Display exactly 6 premium blog cards
  const displayArticles = articles.slice(0, 6);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FAF8F5] overflow-x-hidden flex flex-col">
        
        {/* ── HERO SECTION ── */}
        <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 px-4 md:px-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-[#C89B3C]/6 rounded-full blur-[140px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-400/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#081321_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

          <div className="container max-w-[1400px] mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-slate-900/5 border border-slate-900/10 text-slate-700 font-semibold text-xs mb-7 uppercase tracking-widest shadow-sm">
                Education Knowledge Platform
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-heading font-bold text-[#081321] mb-5 leading-[1.06] tracking-tight">
                Education Insights
              </h1>
              <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Expert guidance on study abroad, admissions, scholarships, student visas, and career planning.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── LATEST BLOGS SECTION ── */}
        <section className="py-16 px-4 md:px-6">
          <div className="container max-w-[1400px] mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {displayArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── CLOSING CTA SECTION ── */}
        <section className="py-20 px-4 md:px-6 bg-[#FAF8F5]">
          <div className="container max-w-[1200px] mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative bg-[#081321] rounded-[32px] p-8 md:p-16 text-center text-white overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#C89B3C]/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/3 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-slate-400/5 rounded-full blur-[80px] pointer-events-none -translate-x-1/3 translate-y-1/3" />
              
              <div className="relative z-10 max-w-2xl mx-auto">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 font-semibold text-xs mb-6 uppercase tracking-widest">
                  Next Step
                </span>
                <h2 className="text-3xl md:text-5xl font-heading font-bold mb-5 leading-tight">
                  Ready to Begin Your Global Education Journey?
                </h2>
                <p className="text-slate-300 text-sm md:text-base mb-10 leading-relaxed">
                  Speak with our expert counsellors and receive personalized guidance for your academic future.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/book-counselling" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      suppressHydrationWarning
                      className="w-full sm:w-auto h-14 px-10 rounded-full bg-[#C89B3C] hover:bg-[#b08530] text-white font-semibold shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
                    >
                      Book Free Counselling
                    </Button>
                  </Link>
                  <Link href="/contact" className="w-full sm:w-auto">
                    <Button
  size="lg"
  variant="outline"
  suppressHydrationWarning
  className="w-full sm:w-auto h-14 px-10 rounded-full border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-semibold transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white/50"
>
  Contact Us
</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
