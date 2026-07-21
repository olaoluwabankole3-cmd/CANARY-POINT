"use client";

import { motion } from "framer-motion";
import { Pin, Clock } from "lucide-react";
import { KnowledgeArticle } from "@/lib/types";

interface ArticleDetailProps {
  article: KnowledgeArticle;
}

export default function ArticleDetail({ article }: ArticleDetailProps) {
  return (
    <motion.div
      key={article.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-6 shadow-glass lg:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-gold/25 bg-gold/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-gold">
          {article.category}
        </span>
        {article.pinned && (
          <span className="flex items-center gap-1 text-[11px] text-gold/70">
            <Pin size={11} />
            Pinned
          </span>
        )}
      </div>

      <h2 className="mt-3 font-display text-[22px] font-bold leading-snug text-ivory">{article.title}</h2>
      <p className="mt-2 text-[13.5px] text-ivory/50">{article.excerpt}</p>

      <div className="mt-4 flex items-center gap-4 border-y border-white/[0.06] py-3 text-[11.5px] text-ivory/40">
        <span>By {article.author}</span>
        <span>{article.date}</span>
        <span className="flex items-center gap-1.5">
          <Clock size={11} />
          {article.readTime} min read
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {article.content.map((paragraph, i) => (
          <p key={i} className="text-[13.5px] leading-relaxed text-ivory/70">
            {paragraph}
          </p>
        ))}
      </div>
    </motion.div>
  );
}
