"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

const stats = [
  { value: 13, suffix: "+", label: "Years Experience" },
  { value: 1000, suffix: "+", label: "Successful Admissions" },
  { value: 10, suffix: "+", label: "Countries" },
  { value: 100, suffix: "+", label: "Partner Universities" },
  { value: 98, suffix: "%", label: "Student Satisfaction" },
];

export function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #EEF6FF 0%, #F3F8FF 50%, #FAFCFF 100%)",
        padding: "5rem 0",
      }}
    >
      {/* Subtle radial glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(13,148,136,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        {/* Desktop: single row with vertical dividers */}
        <div className="hidden lg:flex items-center justify-between max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-stretch">

              {/* Stat item */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center px-10"
              >
                {/* Number */}
                <span
                  className="font-heading font-bold leading-none mb-3 block"
                  style={{
                    fontSize: "3.25rem",
                    letterSpacing: "-0.03em",
                    color: "#0F172A",
                    lineHeight: 1,
                  }}
                >
                  {isInView ? (
                    <CountUp end={stat.value} duration={2.8} separator="," delay={index * 0.1} />
                  ) : (
                    "0"
                  )}
                  <span style={{ color: "#0D9488" }}>{stat.suffix}</span>
                </span>

                {/* Label */}
                <span
                  className="font-medium block"
                  style={{
                    fontSize: "0.8rem",
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    color: "#94A3B8",
                    lineHeight: 1.4,
                  }}
                >
                  {stat.label}
                </span>
              </motion.div>

              {/* Vertical divider between items */}
              {index < stats.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={isInView ? { opacity: 1, scaleY: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
                  className="self-center"
                  style={{
                    width: "1px",
                    height: "52px",
                    background: "linear-gradient(180deg, transparent, rgba(148,163,184,0.25) 30%, rgba(148,163,184,0.25) 70%, transparent)",
                    transformOrigin: "top",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Tablet: 2-3 columns */}
        <div className="hidden sm:grid lg:hidden grid-cols-3 gap-x-4 gap-y-10 max-w-2xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className={`flex flex-col items-center text-center ${
                index === 4 ? "col-start-2" : ""
              }`}
            >
              <span
                className="font-heading font-bold leading-none mb-2.5 block"
                style={{ fontSize: "2.75rem", letterSpacing: "-0.03em", color: "#0F172A" }}
              >
                {isInView ? (
                  <CountUp end={stat.value} duration={2.8} separator="," delay={index * 0.09} />
                ) : "0"}
                <span style={{ color: "#0D9488" }}>{stat.suffix}</span>
              </span>
              <span
                className="font-medium block"
                style={{ fontSize: "0.75rem", letterSpacing: "0.07em", textTransform: "uppercase", color: "#94A3B8" }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Mobile: single column */}
        <div className="flex flex-col sm:hidden items-center gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center"
            >
              <span
                className="font-heading font-bold leading-none mb-2 block"
                style={{ fontSize: "3rem", letterSpacing: "-0.03em", color: "#0F172A" }}
              >
                {isInView ? (
                  <CountUp end={stat.value} duration={2.8} separator="," delay={index * 0.08} />
                ) : "0"}
                <span style={{ color: "#0D9488" }}>{stat.suffix}</span>
              </span>
              <span
                className="font-medium block"
                style={{ fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#94A3B8" }}
              >
                {stat.label}
              </span>
              {index < stats.length - 1 && (
                <div
                  className="mt-10"
                  style={{ width: "40px", height: "1px", background: "rgba(148,163,184,0.25)" }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
