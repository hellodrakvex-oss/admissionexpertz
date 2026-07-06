"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

type Country = {
  name: string;
  flag: string;
  image: string;
  tagline: string;
  popular: boolean;
};

const countries: Country[] = [
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    image: "/images/destinations/uk.jpg",
    tagline: "World-class universities, post-study work rights, and a multicultural experience.",
    popular: true,
  },
  {
    name: "United States",
    flag: "🇺🇸",
    image: "/images/destinations/us.jpg",
    tagline: "Global leader in education with prestigious institutions and diverse career paths.",
    popular: true,
  },
  {
    name: "Canada",
    flag: "🇨🇦",
    image: "/images/destinations/canada.jpg",
    tagline: "High-quality education, friendly environment, and excellent post-study pathways.",
    popular: true,
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    image: "/images/destinations/australia.jpg",
    tagline: "World-renowned research facilities, vibrant cities, and dynamic learning environments.",
    popular: true,
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    image: "/images/destinations/germany.jpg",
    tagline: "Tuition-free public universities offering world-class engineering, technology, and research.",
    popular: false,
  },
  {
    name: "Singapore",
    flag: "🇸🇬",
    image: "/images/destinations/singapore.jpg",
    tagline: "Asia's leading education hub with globally respected degrees and exceptional safety.",
    popular: false,
  },
  {
    name: "Malaysia",
    flag: "🇲🇾",
    image: "/images/destinations/malaysia.jpg",
    tagline: "Affordable quality education with international twinning programs and rich culture.",
    popular: false,
  },
  {
    name: "UAE",
    flag: "🇦🇪",
    image: "/images/destinations/uae.jpg",
    tagline: "World-class campuses of prestigious international universities in a modern, dynamic hub.",
    popular: false,
  },
];

export default function CountriesPageClient() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-slate-50 border-b border-slate-100 text-center">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 text-sm font-semibold mb-6 uppercase tracking-wider">
                Global Destinations
              </span>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                Where Will Your Future Take You?
              </h1>
              <p className="text-xl text-slate-600">
                We provide expert admission guidance for top study destinations worldwide.
                Explore our premium global options and partner programs.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Country Cards */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {countries.map((country, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="group cursor-pointer relative h-[380px] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500"
                >
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={country.image}
                      alt={country.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      priority={index < 4}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10" />

                  {country.popular && (
                    <div className="absolute top-4 left-4 bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full z-20">
                      Most Popular
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 z-20">
                    <div className="text-4xl mb-2">{country.flag}</div>
                    <h3 className="font-heading font-bold text-2xl text-white mb-2">{country.name}</h3>
                    <p className="text-white/70 text-xs leading-relaxed mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {country.tagline}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
