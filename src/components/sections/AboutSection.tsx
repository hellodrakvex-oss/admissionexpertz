"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, Globe2, FileCheck, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

/* ─── tokens ─── */
const NAVY = "#081321";
const GOLD = "#C89B3C";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ─── animation helpers ─── */
// fadeUp: smooth ease-out, 0.8s, y: 40 → 0 as per spec
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 as const },
  transition: { duration: 0.8, delay, ease: EASE },
});

// fadeIn: opacity only, for badge + divider
const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.3 as const },
  transition: { duration: 0.8, delay, ease: EASE },
});

/* ─── feature data ─── */
const features = [
  {
    icon: Compass,
    title: "Personalized Guidance",
    desc: "Bespoke roadmaps crafted around every student's unique profile, interests, and long-term ambitions.",
  },
  {
    icon: Globe2,
    title: "Global University Network",
    desc: "Exclusive partnerships with premier institutions across the UK, USA, Canada, Europe and beyond.",
  },
  {
    icon: FileCheck,
    title: "End-to-End Support",
    desc: "From shortlisting to visa approvals — every milestone handled with absolute precision and care.",
  },
  {
    icon: Users,
    title: "Expert Counsellors",
    desc: "Seasoned advisors with deep international experience guiding every critical decision.",
  },
];

export function AboutSection() {
  const router = useRouter();

  return (
    <>
      {/* Google Fonts */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
      ` }} />

      {/*
        ═══════════════════════════════════════════════════
        ONE SEAMLESS CINEMATIC SECTION
        Background image covers the ENTIRE section
        ═══════════════════════════════════════════════════
      */}
      {/*
        NOTE: overflow-hidden is intentionally removed so that
        background-attachment:fixed works correctly in all browsers.
        The fixed background creates the premium parallax effect where
        the image stays stationary while content scrolls over it.
      */}
      <section className="relative w-full overflow-hidden">
        {/* Base Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/graduation-hero.png"
            alt="Graduation Hero"
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
            quality={80}
          />
        </div>

        {/* ── OVERLAY LAYER 1: Dark navy gradient left → right ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            /* Left: 0.82 → Centre: 0.45 → Right: 0.15 per spec */
            background: `linear-gradient(
              100deg,
              rgba(8,19,33,0.82) 0%,
              rgba(8,19,33,0.82) 15%,
              rgba(8,19,33,0.60) 35%,
              rgba(8,19,33,0.45) 52%,
              rgba(8,19,33,0.25) 70%,
              rgba(8,19,33,0.15) 88%,
              rgba(8,19,33,0.08) 100%
            )`,

          }}
        />

        {/* ── OVERLAY LAYER 2: Soft global black tint ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "rgba(0,0,0,0.12)" }}
        />

        {/* ── OVERLAY LAYER 3: Noise texture ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.055,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.80' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* ── OVERLAY LAYER 4: World map watermark ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.04,
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='100' viewBox='0 0 200 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cellipse cx='50' cy='50' rx='44' ry='34' fill='none' stroke='%23C89B3C' stroke-width='0.8'/%3E%3Cellipse cx='140' cy='48' rx='36' ry='28' fill='none' stroke='%23C89B3C' stroke-width='0.8'/%3E%3Crect x='95' y='36' width='5' height='26' rx='2.5' fill='%23C89B3C' opacity='0.6'/%3E%3C/svg%3E")`,
            backgroundSize: "400px 200px",
          }}
        />

        {/* ═══════════ ALL CONTENT ═══════════ */}
        <div className="relative z-10 container mx-auto px-6 md:px-12 xl:px-20 max-w-[1400px]">

          {/* ─── HERO CONTENT (badge + heading + description) ─── */}
          <div
            className="flex items-center"
            style={{ paddingTop: "clamp(48px, 6vh, 80px)", paddingBottom: 32 }}
          >
            <div style={{ maxWidth: 560 }}>

              {/* Badge — delay 0s, fades in */}
              <motion.div {...fadeIn(0)} className="mb-4">
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "9px 18px",
                    borderRadius: 99,
                    border: `1px solid rgba(200,155,60,0.45)`,
                    background: "rgba(255,255,255,0.07)",
                    backdropFilter: "blur(10px)",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.75)",
                  }}
                >
                  <span
                    style={{ width: 6, height: 6, borderRadius: "50%", background: GOLD }}
                  />
                  About Admission Expertz
                </span>
              </motion.div>

              {/* Thin gold divider — delay 0.15s */}
              <motion.div
                {...fadeIn(0.15)}
                style={{
                  width: 56,
                  height: 1,
                  marginBottom: 18,
                  background: `linear-gradient(to right, ${GOLD}, rgba(200,155,60,0.3))`,
                }}
              />

              {/* Heading — delay 0.30s, y:40 fade up */}
              <motion.h2
                {...fadeUp(0.30)}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(2.8rem, 4.8vw, 4.6rem)",
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                  color: "#FFFFFF",
                  marginBottom: 18,
                }}
              >
                Building{" "}
                <em
                  className="not-italic"
                  style={{
                    backgroundImage: `linear-gradient(135deg, #F0D78A 0%, ${GOLD} 45%, #B8862C 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Future
                </em>{" "}
                Leaders
              </motion.h2>

              {/* Description — delay 0.45s, y:40 fade up */}
              <motion.p
                {...fadeUp(0.45)}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "clamp(0.875rem, 1.15vw, 1rem)",
                  fontWeight: 300,
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.62)",
                  maxWidth: 480,
                }}
              >
                Since 2011, Admission Expertz has guided thousands of ambitious students
                toward the world&apos;s most prestigious universities — with the precision,
                care, and expertise that exceptional futures deserve.
              </motion.p>

            </div>
          </div>

          {/* ─── GLASSMORPHISM FEATURE CARDS — stagger 0.12s, y:40 → 0 ─── */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-5"
          >
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: EASE },
                  },
                }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 32px 64px rgba(0,0,0,0.45)",
                  borderColor: "rgba(200,155,60,0.45)",
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 24,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
                  padding: "24px 22px 28px",
                  cursor: "default",
                  display: "flex",
                  flexDirection: "column",
                  willChange: "transform",
                }}
              >
                {/* Circular navy icon with gold outline */}
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "rgba(8,19,33,0.6)",
                    border: `1.5px solid rgba(200,155,60,0.55)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                    flexShrink: 0,
                    boxShadow: `0 4px 16px rgba(0,0,0,0.3)`,
                  }}
                >
                  <Icon style={{ width: 18, height: 18, color: GOLD, strokeWidth: 1.6 }} />
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "#FFFFFF",
                    marginBottom: 8,
                    lineHeight: 1.3,
                  }}
                >
                  {title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "0.8rem",
                    fontWeight: 300,
                    lineHeight: 1.65,
                    color: "rgba(255,255,255,0.60)",
                    flex: 1,
                  }}
                >
                  {desc}
                </p>

                {/* Small gold divider */}
                <div
                  style={{
                    marginTop: 18,
                    width: 32,
                    height: 1,
                    background: `linear-gradient(to right, ${GOLD}, rgba(200,155,60,0.2))`,
                  }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* ─── CTA — fade up + scale 0.95 → 1, appears after cards ─── */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
            style={{
              display: "flex",
              justifyContent: "center",
              paddingTop: 32,
              paddingBottom: 56,
            }}
          >
            <motion.button
              onClick={() => router.push("/contact")}
              whileHover={{
                y: -5,
                scale: 1.03,
                boxShadow: `0 28px 60px rgba(200,155,60,0.50)`,
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{
                willChange: "transform",
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "15px 36px",
                borderRadius: 18,
                background: `linear-gradient(135deg, #D4AA50 0%, ${GOLD} 40%, #A87828 100%)`,
                border: `1px solid rgba(255,255,255,0.25)`,
                boxShadow: `0 12px 40px rgba(200,155,60,0.35), 0 2px 8px rgba(0,0,0,0.2)`,
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.9rem",
                fontWeight: 700,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: NAVY,
                cursor: "pointer",
              }}
            >
              Book Free Counselling
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: "rgba(8,19,33,0.15)",
                  border: `1px solid rgba(8,19,33,0.2)`,
                }}
              >
                <ArrowRight style={{ width: 16, height: 16, color: NAVY, strokeWidth: 2.5 }} />
              </span>
            </motion.button>
          </motion.div>

        </div>
        {/* END .relative z-10 */}

      </section>
    </>
  );
}
