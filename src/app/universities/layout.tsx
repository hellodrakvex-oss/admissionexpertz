import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Top Universities for Study Abroad",
  description: "Explore world-class universities and top study destinations with Admission Expertz. Find the right institution for your career goals.",
};

export default function UniversitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
