# PromptVault · AI 提示词库

一个收录高质量 AI 提示词的工具站，支持搜索、分类标签、一键复制。

## 功能

- 🔍 **实时搜索** — 按标题、描述、标签全文检索
- 🏷️ **分类筛选** — 写作 / 编程 / 营销 / 学习 / 商业 / 创意 / 生活
- 📋 **一键复制** — 点击复制按钮，提示词直接进剪贴板
- 📱 **移动端适配** — 响应式布局，手机端同样好用
- 🌙 **暗色主题** — 护眼设计

## 本地开发

```bash
npm install
npm run dev
# 打开 http://localhost:3000
```

## 部署到 Vercel（3分钟）

1. 将代码推送到 GitHub
2. 打开 [vercel.com](https://vercel.com) → New Project → 导入仓库
3. 无需任何配置，点击 Deploy
4. 完成 ✅

## 添加提示词

编辑 `lib/prompts.ts`，在 `prompts` 数组中按格式添加：

```ts
{
  id: "唯一ID",
  title: "提示词名称",
  description: "一句话介绍",
  content: `提示词正文内容`,
  category: "写作",          // 必须是 categories 中的一个
  tags: ["标签1", "标签2"],
  model: "通用",             // "通用" | "GPT-4" | "Claude"
  likes: 100,
}
```

## 变现路径

- **Day 3**：挂 Google AdSense（日均 UV 1000+ → 月入 200-500 元）
- **阶段二**：付费会员解锁高级提示词包
- **阶段三**：企业版 API 接入

## 技术栈

- **框架** — Next.js 14 (App Router)
- **样式** — Tailwind CSS
- **字体** — Playfair Display + DM Sans
- **部署** — Vercel（免费）
