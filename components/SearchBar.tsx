"use client";

export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#444]"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="搜索提示词标题、描述或标签..."
        className="w-full bg-[#161616] border border-white/[0.07] text-[#f0ead6] placeholder:text-[#444] rounded-xl py-3.5 pl-12 pr-4 text-sm outline-none focus:border-[#c8f04a]/40 focus:ring-1 focus:ring-[#c8f04a]/20 transition-all"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#444] hover:text-[#888] transition-colors"
        >
          ✕
        </button>
      )}
    </div>
  );
}
