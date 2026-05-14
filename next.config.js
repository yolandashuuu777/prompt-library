/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export', // 核心配置：告诉 Next.js 生成静态导出
    images: {
      unoptimized: true, // 静态导出模式下，必须禁用默认的图片优化
    },
  };
  
  export default nextConfig;