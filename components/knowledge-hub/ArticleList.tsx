"use client";

import { useMemo, useState } from "react";
import { Search, Pin } from "lucide-react";
import clsx from "clsx";
import { ArticleCategory, KnowledgeArticle } from "@/lib/types";

interface ArticleListProps {
  articles: KnowledgeArticle[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const categories: Array<{ id: "all" | ArticleCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "Playbook", label: "Playbooks" },
  { id: "Policy", label: "Policies" },
  { id: "Onboarding", label: "Onboarding" },
  { id: "Product", label: "Product" },
];

export default function ArticleList({ articles, selectedId, onSelect }: ArticleListProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | ArticleCategory>("all");

  const filtered = useMemo(() => {
    return articles
      .filter((a) => category === "all" || a.category === category)
      .filter((a) => !query.trim() || a.title.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [articles, query, category]);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-charcoal/40 shadow-glass">
      <div className="border-b border-white/[0.06] p-4">
        <div className="relative">
          <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ivory/30" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] py-2 pl-8 pr-3 text-[12.5px] text-ivory placeholder:text-ivory/30 outline-none transition-colors duration-200 focus:border-gold/30"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={clsx(
                "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors duration-200",
                category === c.id
                  ? "border-gold/40 bg-gold/10 text-gold"
                  : "border-white/[0.08] text-ivory/45 hover:text-ivory/70"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-3 py-6 text-center text-[12.5px] text-ivory/35">No articles match.</p>
        ) : (
          <div className="space-y-1">
            {filtered.map((a) => (
              <button
                key={a.id}
                onClick={() => onSelect(a.id)}
                className={clsx(
                  "w-full rounded-xl px-3.5 py-3 text-left transition-colors duration-200",
                  selectedId === a.id ? "border border-gold/25 bg-white/[0.06]" : "border border-transparent hover:bg-white/[0.03]"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="line-clamp-2 text-[12.5px] font-medium leading-snug text-ivory/90">{a.title}</p>
                  {a.pinned && <Pin size={11} className="mt-0.5 shrink-0 text-gold" />}
                </div>
                <p className="mt-1.5 text-[10.5px] text-ivory/40">
                  {a.category} · {a.readTime} min read
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
