import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "PromptVault · AI 提示词库",
  description: "精选高质量 ChatGPT / Claude / Gemini 提示词，按场景分类，一键复制直接用。",
  keywords: ["AI提示词", "ChatGPT提示词", "Claude提示词", "prompt", "提示词库"],
  openGraph: {
    title: "PromptVault · AI 提示词库",
    description: "精选高质量 AI 提示词，按场景分类，一键复制直接用。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
