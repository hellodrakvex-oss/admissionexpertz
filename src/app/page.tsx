import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { FeaturedDestinations } from "@/components/sections/FeaturedDestinations";
import { UniversitiesSlider } from "@/components/sections/UniversitiesSlider";
import { CoursesGrid } from "@/components/sections/CoursesGrid";
import { ScholarshipsTimeline } from "@/components/sections/ScholarshipsTimeline";
import { CareerRoadmap } from "@/components/sections/CareerRoadmap";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { SuccessStories } from "@/components/sections/SuccessStories";
import { TestimonialsSlider } from "@/components/sections/TestimonialsSlider";
import { FAQSection } from "@/components/sections/FAQSection";
import { BookCounselling } from "@/components/sections/BookCounselling";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <ServicesBento />
        <FeaturedDestinations />
        <UniversitiesSlider />
        <CoursesGrid />
        <ScholarshipsTimeline />
        <CareerRoadmap />
        <WhyChooseUs />
        <ProcessTimeline />
        <SuccessStories />
        <TestimonialsSlider />
        <FAQSection />
        <BookCounselling />
      </main>
      <Footer />
    </>
  );
}
