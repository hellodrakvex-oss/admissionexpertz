import { Metadata } from "next";
import CareerGuidanceClient from "./CareerGuidanceClient";

export const metadata: Metadata = {
  title: "Career Guidance & Counselling | Admission Expertz",
  description:
    "Find your perfect career path with certified career counsellors at Admission Expertz. Scientific psychometric assessments, personalized roadmaps, and expert guidance for students across all streams.",
  keywords: [
    "career guidance",
    "career counselling",
    "psychometric assessment",
    "career counsellor India",
    "study abroad career",
    "career roadmap",
  ],
  openGraph: {
    title: "Expert Career Guidance & Counselling | Admission Expertz",
    description:
      "Stop guessing. Our certified career counsellors use scientific assessments to help you discover the right career path and create a clear roadmap to success.",
    type: "website",
  },
};

export default function CareerGuidancePage() {
  return <CareerGuidanceClient />;
}
