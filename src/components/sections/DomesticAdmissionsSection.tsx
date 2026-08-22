"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function DomesticAdmissionsSection() {
  const points = [
    "College & Course Selection",
    "Admission Eligibility Guidance",
    "Application & Admission Support",
    "Career-Oriented Recommendations",
  ];

  const easeCurve = [0.21, 0.47, 0.32, 0.98] as const;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const eyebrowVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easeCurve }
    },
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easeCurve }
    },
  };

  const buttonVariants: Variants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: easeCurve }
    },
  };

  return (
    <section className="relative w-full bg-[#0a1128] text-white overflow-hidden flex flex-col">
      {/* DESKTOP FULL-BLEED RIGHT IMAGE */}
      <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[55%] xl:w-[55%] z-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: easeCurve }}
          viewport={{ once: true, amount: 0.25 }}
          className="absolute inset-0"
        >
          <Image 
            src="/images/domestic-admissions-bg.jpg"
            alt="Domestic Admissions"
            fill
            sizes="55vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
            quality={85}
          />
        </motion.div>
        {/* Sophisticated Dark Navy Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1128] via-[#0a1128]/80 to-transparent mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1128] via-[#0a1128]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-transparent to-[#0a1128]/20" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex w-full flex-grow">
        {/* CONTENT - LEFT SIDE */}
        <div className="w-full lg:w-[45%] xl:w-[45%] py-16 md:py-20 lg:py-28 pr-0 lg:pr-8 xl:pr-12 flex flex-col justify-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={containerVariants}
            className="max-w-xl mx-auto lg:mx-0 w-full"
          >
            <motion.p
              variants={eyebrowVariants}
              className="text-xs md:text-sm font-semibold tracking-widest text-white/70 uppercase mb-4"
            >
              Domestic Admissions
            </motion.p>

            <motion.h2
              className="text-4xl md:text-5xl lg:text-[54px] font-bold leading-[1.15] mb-6 text-white tracking-tight flex flex-col gap-1 sm:gap-0"
            >
              <motion.span variants={textVariants}>
                Find the <span className="text-[#f25c54]">Right College</span><br className="hidden sm:block" />
              </motion.span>
              <motion.span variants={textVariants}>
                for Your Future.
              </motion.span>
            </motion.h2>

            <motion.p
              variants={textVariants}
              className="text-base md:text-lg text-white/80 mb-10 max-w-[500px] leading-relaxed"
            >
              Get personalized guidance to choose the right course and college across India based on your academic background, interests, and career goals.
            </motion.p>

            <motion.div variants={textVariants} className="mb-10">
              <ul className="space-y-4">
                {points.map((point, index) => (
                  <motion.li
                    key={index}
                    variants={textVariants}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex items-center gap-3 cursor-default"
                  >
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#f25c54]/10 flex items-center justify-center border border-[#f25c54]/20">
                      <Check className="w-3.5 h-3.5 text-[#f25c54]" strokeWidth={3} />
                    </div>
                    <span className="text-white/90 font-medium text-[15px] md:text-base">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 mt-4">
              <motion.div variants={buttonVariants}>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center px-8 py-4 bg-[#f25c54] hover:bg-[#e04840] text-white font-semibold rounded-md transition-all duration-300 shadow-md hover:shadow-[0_8px_20px_-6px_rgba(242,92,84,0.4)] hover:-translate-y-[2px] text-center"
                >
                  Talk to a Counsellor
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* MOBILE/TABLET FULL-BLEED IMAGE */}
      <div className="block lg:hidden relative w-full h-[400px] sm:h-[500px] z-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: easeCurve }}
          viewport={{ once: true, amount: 0.25 }}
          className="absolute inset-0"
        >
          <Image 
            src="/images/domestic-admissions-bg.jpg"
            alt="Domestic Admissions"
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "top center" }}
            quality={80}
          />
        </motion.div>
        {/* Gradients blending from top (navy background) and bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1128] via-transparent to-[#0a1128]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128] via-[#0a1128]/20 to-transparent" />
      </div>
    </section>
  );
}
