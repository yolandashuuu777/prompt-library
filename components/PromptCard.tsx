"use client";

import { useState } from "react";
import type { Prompt } from "@/lib/prompts";

const modelColors: Record<string, string> = {
  "GPT-4": "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  Claude: "text-violet-400 border-violet-400/30 bg-violet-400/10",
  通用: "text-[#888] border-white/10 bg-white/5",
};

export default function PromptCard({ prompt }: { prompt: Prompt }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="prompt-card bg-[#161616] border border-white/[0.07] rounded-xl p-5 flex flex-col gap-3 cursor-pointer group"
      onClick={() => setExpanded(!expanded)}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-[#f0ead6] text-sm leading-snug">
          {prompt.title}
        </h3>
        <div className="flex items-center gap-2 shrink-0">
          {prompt.model && (
            <span
              className={`text-[10px] border rounded px-1.5 py-0.5 ${
                modelColors[prompt.model] ?? modelColors["通用"]
              }`}
            >
              {prompt.model}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-[#777] leading-relaxed">{prompt.description}</p>

      {/* Preview / Expanded */}
      <div
        className={`text-xs text-[#555] bg-[#0d0d0d] rounded-lg p-3 font-mono leading-relaxed overflow-hidden transition-all duration-200 ${
          expanded ? "max-h-[400px] overflow-y-auto" : "max-h-16"
        }`}
        style={{ whiteSpace: "pre-wrap" }}
      >
        {prompt.content}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {prompt.tags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] text-[#555] bg-white/[0.04] border border-white/[0.06] rounded px-2 py-0.5"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-1">
        <button
          onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
          className="text-[11px] text-[#555] hover:text-[#888] transition-colors"
        >
          {expanded ? "收起 ↑" : "展开查看 ↓"}
        </button>
        <button
          onClick={handleCopy}
          className={`copy-btn flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-md border transition-all ${
            copied
              ? "bg-[#c8f04a] text-black border-[#c8f04a]"
              : "text-[#888] border-white/10 hover:border-[#c8f04a]/50 hover:text-[#c8f04a]"
          }`}
        >
          {copied ? (
            <>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              </svg>
              已复制
            </>
          ) : (
            <>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="4" y="4" width="7" height="7" rx="1" />
                <path d="M8 4V2a1 1 0 00-1-1H2a1 1 0 00-1 1v5a1 1 0 001 1h2" />
              </svg>
              复制
            </>
          )}
        </button>
      </div>
    </div>
  );
}
