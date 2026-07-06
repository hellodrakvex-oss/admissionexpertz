import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Link2, Share2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

// Data & Reusable Components
import { getArticles, getArticleBySlug, formatDate } from "@/lib/articles";
import { RelatedArticles } from "../components/RelatedArticles";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// ─── DYNAMIC SEO METADATA ───────────────────────────────────────────────────
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
      description: "The requested education guide could not be found.",
    };
  }

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `https://admissionexpertz.com/knowledge-hub/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://admissionexpertz.com/knowledge-hub/${article.slug}`,
      type: "article",
      publishedTime: article.publishedDate,
      modifiedTime: article.updatedDate,
      images: [
        {
          url: article.featuredImage,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.featuredImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

// ─── STATIC PARAMS FOR SSG ──────────────────────────────────────────────────
export async function generateStaticParams() {
  const articles = getArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// ─── PAGE COMPONENT ──────────────────────────────────────────────────────────
export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const allArticles = getArticles();

  // Retrieve related articles (same category, excluding current article)
  const related = allArticles
    .filter((art) => art.category === article.category && art.slug !== slug)
    .slice(0, 3);

  // Schema Markup (JSON-LD)
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.description,
    "image": article.featuredImage,
    "datePublished": article.publishedDate,
    "dateModified": article.updatedDate || article.publishedDate,
    "author": {
      "@type": "Person",
      "name": article.author.name,
      "jobTitle": article.author.title,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Admission Expertz",
      "logo": {
        "@type": "ImageObject",
        "url": "https://admissionexpertz.com/images/logo.png",
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://admissionexpertz.com/knowledge-hub/${article.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://admissionexpertz.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Knowledge Hub",
        "item": "https://admissionexpertz.com/knowledge-hub",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": article.title,
        "item": `https://admissionexpertz.com/knowledge-hub/${article.slug}`,
      },
    ],
  };

  const currentUrl = `https://admissionexpertz.com/knowledge-hub/${article.slug}`;

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${article.title} ${currentUrl}`)}`,
  };

  return (
    <>
      {/* Dynamic SEO Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />

      <main className="min-h-screen bg-[#FAF8F5] pt-32 pb-24 px-4 md:px-6">
        <div className="container max-w-4xl mx-auto">
          
          {/* Inline Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs md:text-sm text-slate-500 font-medium mb-8 text-left">
            <Link href="/" className="hover:text-[#C89B3C] transition-colors focus:outline-none">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <Link href="/knowledge-hub" className="hover:text-[#C89B3C] transition-colors focus:outline-none">
              Knowledge Hub
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-800 font-semibold truncate max-w-[200px] sm:max-w-xs md:max-w-md" aria-current="page">
              {article.title}
            </span>
          </nav>

          {/* Back to Blog button */}
          <div className="text-left">
            <Link
              href="/knowledge-hub"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#C89B3C] uppercase tracking-wider mb-8 hover:text-[#b08530] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] rounded-md px-2 py-1"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>

          {/* Article Header */}
          <article className="text-left">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#C89B3C]/10 border border-[#C89B3C]/20 text-[#C89B3C] font-semibold text-xs mb-6 uppercase tracking-wider">
              {article.category}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-[#081321] mb-6 leading-tight tracking-tight">
              {article.title}
            </h1>

            {/* Author Meta Row */}
            <div className="flex flex-wrap items-center gap-6 mb-10 pb-8 border-b border-slate-200/60">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 relative bg-slate-100 shrink-0">
                  <Image
                    src={article.author.avatar}
                    alt={article.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[#081321] font-semibold text-sm">{article.author.name}</p>
                  <p className="text-slate-400 text-xs">{article.author.title}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-medium md:border-l md:border-slate-200 md:pl-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Published: {formatDate(article.publishedDate)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readingTime} read
                </span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-[16/9] w-full rounded-[32px] overflow-hidden mb-12 shadow-lg border border-slate-100">
              <Image
                src={article.featuredImage}
                alt={article.title}
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Rich Content paragraphs */}
            <div className="space-y-6 mb-12 text-slate-700 text-lg leading-relaxed font-sans max-w-none">
              {article.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Inline Share Buttons (implemented directly, no external imports) */}
            <div className="flex flex-wrap items-center gap-3 py-6 my-6 border-y border-slate-100">
              <span className="text-slate-500 font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 mr-2">
                <Share2 className="w-3.5 h-3.5" /> Share Article:
              </span>

              {/* Facebook */}
              <a
                href={shareLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
              >
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={shareLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
              >
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={shareLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
              >
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>

              {/* Copy Link (Standard HTML Button with safe onclick script handler) */}
              <button
                type="button"
                id="copy-link-btn"
                aria-label="Copy article link"
                className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-[#081321] hover:border-[#081321] hover:text-white transition-all focus:outline-none relative group/copy"
              >
                <Link2 className="w-4 h-4" />
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-[10px] rounded font-sans opacity-0 pointer-events-none group-hover/copy:opacity-100 group-focus:opacity-100 transition-opacity duration-300 whitespace-nowrap z-20">
                  Copy Link
                </span>
              </button>
              <script
                dangerouslySetInnerHTML={{
                  __html: `
                    document.getElementById('copy-link-btn')?.addEventListener('click', () => {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Article link copied to clipboard!');
                    });
                  `
                }}
              />
            </div>

            {/* Book Free Counselling CTA Block */}
            <div className="mt-16 bg-[#081321] rounded-[32px] p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-2xl mx-auto">
                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                  Ready to Plan Your Study Abroad Journey?
                </h3>
                <p className="text-slate-300 text-sm md:text-base mb-8 leading-relaxed">
                  Get free 1-on-1 expert counselling to shortlist universities, prepare applications, and secure scholarships.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/book-counselling" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      suppressHydrationWarning
                      className="w-full sm:w-auto h-12 px-8 rounded-full bg-[#C89B3C] hover:bg-[#b08530] text-white font-semibold shadow-lg transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
                    >
                      Book Free Counselling
                    </Button>
                  </Link>
                  <a
                    href="https://wa.me/919894519385?text=Hello%2C%20I%20want%20to%20book%20a%20free%20counselling%20session"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      suppressHydrationWarning
                      className="w-full sm:w-auto h-12 px-8 rounded-full border-white/20 hover:border-white hover:bg-white/5 text-white font-semibold transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
                    >
                      WhatsApp Us
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            <RelatedArticles articles={related} />
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
