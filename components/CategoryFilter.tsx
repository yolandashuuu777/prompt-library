"use client";

export default function CategoryFilter({
  categories,
  active,
  onChange,
  counts,
}: {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
  counts: Record<string, number>;
}) {
  return (
    <div className="flex gap-2 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`flex items-center gap-1.5 text-xs px-3.5 py-2 rounded-lg border transition-all font-medium ${
            active === cat
              ? "bg-[#c8f04a] text-black border-[#c8f04a]"
              : "text-[#666] border-white/[0.07] bg-[#161616] hover:border-white/20 hover:text-[#aaa]"
          }`}
        >
          {cat}
          <span
            className={`text-[10px] ${
              active === cat ? "text-black/60" : "text-[#444]"
            }`}
          >
            {counts[cat] ?? 0}
          </span>
        </button>
      ))}
    </div>
  );
}
