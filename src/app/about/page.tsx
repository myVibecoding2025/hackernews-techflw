"use client";

export default function AboutPage() {
  return (
    <div className="prose prose-stone dark:prose-invert max-w-3xl mx-auto">
      <h1>关于 HN 中文版</h1>
      
      <p>
        HN 中文版是一个为中文技术社区提供的 Hacker News 内容聚合平台。我们通过 Hacker News API 获取原始内容，
        并使用 AI 技术将其翻译成中文，让中文读者能够更方便地获取高质量的技术资讯和讨论。
      </p>
      
      <h2>技术栈</h2>
      
      <ul>
        <li>前端框架：Next.js 15 (App Router)</li>
        <li>样式：Tailwind CSS 和 shadcn/ui 组件库</li>
        <li>数据库：PostgreSQL 和 Prisma ORM</li>
        <li>翻译：OpenAI GPT-4o Mini</li>
        <li>部署：Vercel</li>
      </ul>
      
      <h2>数据来源</h2>
      
      <p>
        所有内容均来自 <a href="https://news.ycombinator.com" target="_blank" rel="noopener noreferrer">Hacker News</a>，
        通过其官方 <a href="https://github.com/HackerNews/API" target="_blank" rel="noopener noreferrer">API</a> 获取。
        我们每 10-15 分钟同步一次新内容，优先处理热门内容的翻译。
      </p>
      
      <h2>翻译说明</h2>
      
      <p>
        翻译由 AI 自动完成，可能存在不准确的地方。我们尽量保持技术术语的英文原样，以确保专业性和准确性。
        如果您发现任何翻译问题，欢迎联系我们。
      </p>
      
      <h2>免责声明</h2>
      
      <p>
        本站仅作为技术学习和信息获取的工具，不对内容的准确性、合法性负责。所有内容的版权归原作者所有。
        如有侵权，请联系我们删除。
      </p>
    </div>
  );
}
