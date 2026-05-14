"use client";

import { useState, useMemo } from "react";
import { prompts, categories } from "@/lib/prompts";
import PromptCard from "@/components/PromptCard";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("全部");

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      const matchCat =
        activeCategory === "全部" || p.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.content.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  return (
    <main className="min-h-screen bg-[#0d0d0d] text-[#f0ead6]">
      {/* Header */}
      <header className="border-b border-white/[0.06] bg-[#0d0d0d]/80 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md bg-[#c8f04a] flex items-center justify-center">
              <span className="text-black text-sm font-bold">P</span>
            </div>
            <span className="font-semibold tracking-tight text-[#f0ead6]">
              PromptVault
            </span>
            <span className="text-xs text-[#666] border border-white/10 rounded px-2 py-0.5">
              {prompts.length} 个提示词
            </span>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            className="text-xs text-[#666] hover:text-[#c8f04a] transition-colors"
          >
            提交提示词 →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight leading-tight mb-4">
          AI 提示词库
          <br />
          <span className="text-[#c8f04a]">精选 · 实用 · 即用</span>
        </h1>
        <p className="text-[#888] text-lg max-w-xl">
          收录高质量 ChatGPT / Claude / Gemini 提示词，按场景分类，一键复制直接用。
        </p>
      </section>

      {/* Search + Filter */}
      <section className="max-w-6xl mx-auto px-6 mb-8 space-y-4">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onChange={setActiveCategory}
          counts={Object.fromEntries(
            categories.map((c) => [
              c,
              c === "全部"
                ? prompts.length
                : prompts.filter((p) => p.category === c).length,
            ])
          )}
        />
      </section>

      {/* Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-[#555]">
            <p className="text-4xl mb-3">🔍</p>
            <p>没有找到匹配的提示词</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-[#555] mb-4">
              找到 {filtered.length} 个结果
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((p) => (
                <PromptCard key={p.id} prompt={p} />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
