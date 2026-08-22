import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import dynamic from "next/dynamic";

const AboutSection = dynamic(() => import("@/components/sections/AboutSection").then(mod => mod.AboutSection));
const ServicesBento = dynamic(() => import("@/components/sections/ServicesBento").then(mod => mod.ServicesBento));
const DomesticAdmissionsSection = dynamic(() => import("@/components/sections/DomesticAdmissionsSection").then(mod => mod.DomesticAdmissionsSection));
const UniversitiesSlider = dynamic(() => import("@/components/sections/UniversitiesSlider").then(mod => mod.UniversitiesSlider));
const CoursesGrid = dynamic(() => import("@/components/sections/CoursesGrid").then(mod => mod.CoursesGrid));
const ScholarshipsTimeline = dynamic(() => import("@/components/sections/ScholarshipsTimeline").then(mod => mod.ScholarshipsTimeline));
const CareerRoadmap = dynamic(() => import("@/components/sections/CareerRoadmap").then(mod => mod.CareerRoadmap));
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs").then(mod => mod.WhyChooseUs));
const ProcessTimeline = dynamic(() => import("@/components/sections/ProcessTimeline").then(mod => mod.ProcessTimeline));
const TestimonialsSlider = dynamic(() => import("@/components/sections/TestimonialsSlider").then(mod => mod.TestimonialsSlider));
const FAQSection = dynamic(() => import("@/components/sections/FAQSection").then(mod => mod.FAQSection));
const BookCounselling = dynamic(() => import("@/components/sections/BookCounselling").then(mod => mod.BookCounselling));

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <ServicesBento />
        <DomesticAdmissionsSection />

        <UniversitiesSlider />
        <CoursesGrid />
        <ScholarshipsTimeline />
        <CareerRoadmap />
        <WhyChooseUs />
        <ProcessTimeline />
        <TestimonialsSlider />
        <FAQSection />
        <BookCounselling />
      </main>
      <Footer />
    </>
  );
}
