"use client";

import { useState } from "react";
import { knowledgeArticles as initialArticles } from "@/lib/mockData";
import { KnowledgeArticle, ArticleCategory } from "@/lib/types";
import { BookOpenText, PlusCircle, X, Check, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import KnowledgeHubHeader from "./KnowledgeHubHeader";
import ArticleList from "./ArticleList";
import ArticleDetail from "./ArticleDetail";

export default function KnowledgeHubWorkspace() {
  const [articles, setArticles] = useState<KnowledgeArticle[]>(initialArticles);
  const [selectedId, setSelectedId] = useState(initialArticles[0]?.id || "");
  const [showForm, setShowForm] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [contentBody, setContentBody] = useState("");
  const [category, setCategory] = useState<ArticleCategory>("Playbook");
  const [pinned, setPinned] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);

  const article = articles.find((a) => a.id === selectedId) ?? articles[0];

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !excerpt.trim() || !contentBody.trim()) return;

    const newArticle: KnowledgeArticle = {
      id: `custom-article-${Date.now()}`,
      title,
      category,
      excerpt,
      content: contentBody.split("\n\n").filter((p) => p.trim()),
      author: "Ola Adekunle",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      readTime: Math.max(1, Math.ceil(contentBody.split(/\s+/).length / 200)),
      pinned,
    };

    setArticles((prev) => [newArticle, ...prev]);
    setSelectedId(newArticle.id);
    setPublishSuccess(true);
    
    // Reset Form
    setTitle("");
    setExcerpt("");
    setContentBody("");
    setCategory("Playbook");
    setPinned(false);

    setTimeout(() => {
      setPublishSuccess(false);
      setShowForm(false);
    }, 2000);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <KnowledgeHubHeader />
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-gold/10 border border-gold/20 px-3 py-2 text-[12px] font-semibold text-gold hover:bg-gold/15 transition-colors self-start sm:self-auto"
        >
          <PlusCircle size={14} />
          Publish Playbook
        </button>
      </div>

      {/* Publish Playbook Form Drawer/Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-[550px] rounded-2xl border border-white/[0.08] bg-charcoal p-6 shadow-glass"
            >
              <button
                onClick={() => setShowForm(false)}
                className="absolute right-4 top-4 text-ivory/30 hover:text-ivory/85"
              >
                <X size={15} />
              </button>

              <div className="flex items-center gap-2 mb-4 border-b border-white/[0.05] pb-2">
                <BookOpenText size={16} className="text-gold" />
                <h3 className="font-display text-[15px] font-bold text-ivory">Publish Knowledge Resource</h3>
              </div>

              {publishSuccess ? (
                <div className="py-12 text-center space-y-3">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald/10 text-emerald">
                    <Check size={20} />
                  </span>
                  <p className="text-[14px] font-semibold text-emerald">Resource Published Successfully!</p>
                  <p className="text-[12px] text-ivory/45">Added to the repository. Opening now...</p>
                </div>
              ) : (
                <form onSubmit={handlePublish} className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Resource Title</label>
                    <input
                      required
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="E.g. Nova Insurance Claim Handling Protocol"
                      className="mt-1 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[12.5px] text-ivory outline-none focus:border-gold/30"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Category</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ArticleCategory)}
                        className="mt-1 w-full rounded-lg border border-white/[0.08] bg-charcoal px-2.5 py-1.5 text-[12.5px] text-ivory outline-none"
                      >
                        <option value="Playbook">Playbook</option>
                        <option value="Policy">Policy</option>
                        <option value="Onboarding">Onboarding</option>
                        <option value="Product">Product</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2 mt-4 sm:mt-5 px-1">
                      <input
                        type="checkbox"
                        id="pinned"
                        checked={pinned}
                        onChange={(e) => setPinned(e.target.checked)}
                        className="rounded border-white/[0.08] bg-white/[0.03] text-gold focus:ring-0"
                      />
                      <label htmlFor="pinned" className="text-[11.5px] text-ivory/70 cursor-pointer">
                        Pin to top of list
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Summary / Excerpt</label>
                    <input
                      required
                      type="text"
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      placeholder="E.g. Guidelines for handling claims over $50k with 24-hour SLA."
                      className="mt-1 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[12.5px] text-ivory outline-none focus:border-gold/30"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-[0.06em] text-ivory/40">Article Content (Use double newlines to separate paragraphs)</label>
                    <textarea
                      required
                      value={contentBody}
                      onChange={(e) => setContentBody(e.target.value)}
                      placeholder="Write your guide content here..."
                      rows={5}
                      className="mt-1 w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-ivory outline-none focus:border-gold/30 resize-none"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.05]">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="rounded-lg px-3.5 py-1.5 text-[11.5px] text-ivory/45 hover:bg-white/[0.03]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-gold px-5 py-1.5 text-[11.5px] font-bold text-matte transition-colors hover:bg-gold/90"
                    >
                      Publish Resource
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[320px_1fr]">
        <div className="lg:h-[calc(100vh-160px)] lg:min-h-[560px]">
          <ArticleList articles={articles} selectedId={selectedId} onSelect={setSelectedId} />
        </div>
        {article ? (
          <ArticleDetail article={article} />
        ) : (
          <div className="rounded-2xl border border-white/[0.07] bg-charcoal/40 p-12 text-center shadow-glass flex flex-col items-center justify-center">
            <Eye size={24} className="text-gold/40 mb-3" />
            <p className="text-[13.5px] text-ivory/50 font-medium">Select an article to view details</p>
          </div>
        )}
      </div>
    </div>
  );
}
