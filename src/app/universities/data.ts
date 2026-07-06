import {
  GraduationCap,
  Briefcase,
  Stethoscope,
  Code,
  Palette,
  Calculator,
  Microscope,
  Scale
} from "lucide-react";
import { type LucideIcon } from "lucide-react";

export interface Destination {
  id: string;
  name: string;
  slug: string;
  image: string;
  flag: string;
  universityCount: number;
}

export interface University {
  id: string;
  name: string;
  slug: string;
  country: string;
  countryCode: string;
  image: string;
  logo: string;
  qsRanking: string;
  popularCourses: string[];
  startingFee: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
}

export const destinations: Destination[] = [
  {
    id: "uk",
    name: "United Kingdom",
    slug: "uk",
    image: "/images/destinations/uk.jpg",
    flag: "🇬🇧",
    universityCount: 130,
  },
  {
    id: "us",
    name: "United States",
    slug: "us",
    image: "/images/destinations/us.jpg",
    flag: "🇺🇸",
    universityCount: 4000,
  },
  {
    id: "canada",
    name: "Canada",
    slug: "canada",
    image: "/images/destinations/canada.jpg",
    flag: "🇨🇦",
    universityCount: 97,
  },
  {
    id: "australia",
    name: "Australia",
    slug: "australia",
    image: "/images/destinations/australia.jpg",
    flag: "🇦🇺",
    universityCount: 43,
  },
  {
    id: "germany",
    name: "Germany",
    slug: "germany",
    image: "/images/destinations/germany.jpg",
    flag: "🇩🇪",
    universityCount: 380,
  },
  {
    id: "singapore",
    name: "Singapore",
    slug: "singapore",
    image: "/images/destinations/singapore.jpg",
    flag: "🇸🇬",
    universityCount: 6,
  },
  {
    id: "malaysia",
    name: "Malaysia",
    slug: "malaysia",
    image: "/images/destinations/malaysia.jpg",
    flag: "🇲🇾",
    universityCount: 20,
  },
  {
    id: "uae",
    name: "UAE",
    slug: "uae",
    image: "/images/destinations/uae.jpg",
    flag: "🇦🇪",
    universityCount: 15,
  }
];

export const featuredUniversities: University[] = [
  {
    id: "ucl",
    name: "University College London",
    slug: "university-college-london",
    country: "United Kingdom",
    countryCode: "GB",
    image: "/images/universities/ucl-campus.jpg",
    logo: "/images/universities/ucl-logo.svg",
    qsRanking: "#9",
    popularCourses: ["Engineering", "Medicine", "Law"],
    startingFee: "£24,000 / year",
  },
  {
    id: "mit",
    name: "Massachusetts Institute of Technology",
    slug: "mit",
    country: "United States",
    countryCode: "US",
    image: "/images/universities/mit-campus.jpg",
    logo: "/images/universities/mit-logo.svg",
    qsRanking: "#1",
    popularCourses: ["Computer Science", "Engineering", "Physics"],
    startingFee: "$57,590 / year",
  },
  {
    id: "toronto",
    name: "University of Toronto",
    slug: "university-of-toronto",
    country: "Canada",
    countryCode: "CA",
    image: "/images/universities/toronto-campus.jpg",
    logo: "/images/universities/toronto-logo.svg",
    qsRanking: "#21",
    popularCourses: ["Business", "Computer Science", "Arts"],
    startingFee: "$45,000 CAD / year",
  },
  {
    id: "melbourne",
    name: "University of Melbourne",
    slug: "university-of-melbourne",
    country: "Australia",
    countryCode: "AU",
    image: "/images/universities/melbourne-campus.jpg",
    logo: "/images/universities/melbourne-logo.svg",
    qsRanking: "#14",
    popularCourses: ["Business", "Engineering", "Law"],
    startingFee: "$39,000 AUD / year",
  },
  {
    id: "tum",
    name: "Technical University of Munich",
    slug: "technical-university-of-munich",
    country: "Germany",
    countryCode: "DE",
    image: "/images/universities/tum-campus.jpg",
    logo: "/images/universities/tum-logo.svg",
    qsRanking: "#37",
    popularCourses: ["Engineering", "Computer Science", "Data Science"],
    startingFee: "€1,500 / sem (approx)",
  },
  {
    id: "nus",
    name: "National University of Singapore",
    slug: "national-university-of-singapore",
    country: "Singapore",
    countryCode: "SG",
    image: "/images/universities/nus-campus.jpg",
    logo: "/images/universities/nus-logo.svg",
    qsRanking: "#8",
    popularCourses: ["Engineering", "Business", "Medicine"],
    startingFee: "$30,000 SGD / year",
  }
];

export const universityCategories: Category[] = [
  {
    id: "engineering",
    name: "Engineering & Technology",
    slug: "engineering",
    description: "Build the future with degrees in Computer Science, Mechanical, and Civil Engineering.",
    icon: Code,
  },
  {
    id: "business",
    name: "Business & Management",
    slug: "business",
    description: "Develop leadership skills with MBA, Finance, and Marketing programs.",
    icon: Briefcase,
  },
  {
    id: "medicine",
    name: "Medicine & Health Sciences",
    slug: "medicine",
    description: "Pursue a career in Healthcare, Nursing, or Biomedical Sciences.",
    icon: Stethoscope,
  },
  {
    id: "arts",
    name: "Arts & Humanities",
    slug: "arts",
    description: "Explore History, Literature, and Cultural Studies.",
    icon: Palette,
  },
  {
    id: "science",
    name: "Natural Sciences",
    slug: "science",
    description: "Dive deep into Physics, Chemistry, and Biological research.",
    icon: Microscope,
  },
  {
    id: "finance",
    name: "Accounting & Finance",
    slug: "finance",
    description: "Master financial analysis, accounting principles, and economics.",
    icon: Calculator,
  },
  {
    id: "law",
    name: "Law & Legal Studies",
    slug: "law",
    description: "Prepare for a successful career in corporate or international law.",
    icon: Scale,
  },
  {
    id: "education",
    name: "Education & Teaching",
    slug: "education",
    description: "Shape minds with specialized programs in Education and Pedagogy.",
    icon: GraduationCap,
  }
];
