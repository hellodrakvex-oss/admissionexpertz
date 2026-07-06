"use client";

import { useEffect } from "react";
import { Hero } from "./components/Hero";
import { TopDestinations } from "./components/TopDestinations";
import { Suspense } from "react";
import { FeaturedUniversities } from "./components/FeaturedUniversities";
import { UniversityCategories } from "./components/UniversityCategories";
import { ClosingCTA } from "./components/ClosingCTA";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function UniversitiesPage() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#featured-universities") {
      const element = document.getElementById("featured-universities");
      if (element) {
        // Wait for page layout/components to fully settle
        const timer = setTimeout(() => {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
          // Remove the hash fragment from the URL so page refreshes behave normally
          window.history.replaceState({}, "", "/universities");
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  return (
    <>
      <Navbar />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <TopDestinations />
        <Suspense fallback={<div className="py-24 text-center text-muted-foreground">Loading Universities...</div>}>
          <FeaturedUniversities />
        </Suspense>
        <UniversityCategories />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
