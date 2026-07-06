"use client";

import { Article } from "@/lib/articles";
import { ArticleCard } from "./ArticleCard";

interface RelatedArticlesProps {
  articles: Article[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <div className="mt-16 pt-12 border-t border-slate-100 text-left">
      <h3 className="text-2xl font-heading font-bold text-[#081321] mb-8">
        Related Articles
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.slice(0, 3).map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
