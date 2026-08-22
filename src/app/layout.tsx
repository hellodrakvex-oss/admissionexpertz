import type { Metadata } from "next";
import { Space_Grotesk, Poppins, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FloatingUX } from "@/components/layout/FloatingUX";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Admission Expertz",
    default: "Admission Expertz - Premium Education & Study Abroad Consultancy",
  },
  description:
    "Admission Expertz is a premium education consultancy in Coimbatore, helping students secure admissions in top global universities across the UK, Germany, Singapore, Malaysia & more since 2011.",
  keywords: [
    "study abroad consultancy",
    "education consultancy coimbatore",
    "UK university admission",
    "Germany study visa",
    "overseas education guidance",
  ],
  metadataBase: new URL("https://admissionexpertz.com"),
  openGraph: {
    type: "website",
    siteName: "Admission Expertz",
    locale: "en_IN",
    url: "https://admissionexpertz.com",
    images: [
      {
        url: "/images/hero-consultation.png",
        width: 1200,
        height: 630,
        alt: "Admission Expertz – Premium Education Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Admission Expertz – Premium Education Consultancy",
    description:
      "Expert guidance for admissions to top global universities. Study in the UK, Germany, Singapore, and more.",
    images: ["/images/hero-consultation.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://admissionexpertz.com" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${poppins.variable} ${inter.variable} ${plusJakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground" suppressHydrationWarning>
        <FloatingUX />
        {children}
      </body>
    </html>
  );
}
