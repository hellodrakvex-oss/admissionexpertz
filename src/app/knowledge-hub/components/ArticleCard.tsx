"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Article, formatDate } from "@/lib/articles";

interface ArticleCardProps {
  article: Article;
}


export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/knowledge-hub/${article.slug}`}
      className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] rounded-[24px] overflow-hidden text-left"
    >
      <div className="relative h-44 rounded-[24px] overflow-hidden mb-4 border border-slate-100 shadow-sm">
        <Image
          src={article.featuredImage}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute top-4 left-4 px-2.5 py-1 bg-white/92 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-[#081321] z-10 shadow-sm">
          {article.category}
        </div>
      </div>
      <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium mb-2">
        <span>{formatDate(article.publishedDate)}</span>
        <span className="w-1 h-1 rounded-full bg-slate-300" />
        <span>{article.readingTime} read</span>
      </div>
      <h4 className="text-base font-heading font-bold text-[#081321] group-hover:text-[#C89B3C] group-focus:text-[#C89B3C] transition-colors leading-snug line-clamp-2">
        {article.title}
      </h4>
      <p className="text-slate-500 text-sm leading-relaxed mt-2.5 line-clamp-2">
        {article.description}
      </p>
      <div className="flex items-center gap-1.5 text-[#C89B3C] font-semibold text-sm mt-4 group-hover:text-[#b08530] transition-colors">
        Read More
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
