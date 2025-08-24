# HN 中文版 (中文 Hacker News)

中文版 Hacker News，将英文内容翻译成中文，为中文技术社区提供高质量的内容聚合平台。

## 项目概述

- **项目名称**: 中文 Hacker News (HN 中文版)
- **核心功能**: 从 Hacker News API 获取内容，使用 AI 翻译成中文，提供类似 HN 的简洁界面
- **目标用户**: 中文技术社区用户

## 技术栈

### 前端框架
- **Next.js 15** (使用 App Router)
- **TypeScript** 
- **Tailwind CSS**
- **shadcn/ui** 组件库
- **Lucide React** 图标库

### 后端/数据库
- **PostgreSQL** 数据库
- **Prisma ORM** 
- **Vercel Postgres** (推荐) 或 Supabase

### API 集成
- **Hacker News API**: https://github.com/HackerNews/API
- **OpenAI GPT-4o Mini** 用于内容翻译

### 部署平台
- **Vercel** 
- **Vercel Cron Jobs** 用于定时数据同步

## 功能特点

- 从 Hacker News API 获取并翻译多种类型的内容：
  - 热门故事 (Top Stories)
  - 最新故事 (New Stories)
  - 问答 (Ask HN)
  - 展示 (Show HN)
  - 招聘信息 (Jobs)
  - 评论 (Comments)
  - 用户信息 (User profiles)

- 自动翻译功能：
  - 使用 OpenAI GPT-4o Mini API
  - 翻译标题、正文内容、评论
  - 保持技术术语准确性
  - 批量处理以降低成本

- 定时更新策略：
  - 使用 Vercel Cron Jobs
  - 每10-15分钟同步一次新内容
  - 优先处理热门内容的翻译

## 开始使用

### 环境要求

- Node.js 18.0.0 或更高版本
- PostgreSQL 数据库

### 安装

1. 克隆仓库
```bash
git clone https://github.com/your-username/hackernews-techflw.git
cd hackernews-techflw
```

2. 安装依赖
```bash
npm install
```

3. 配置环境变量
复制 `.env.example` 文件为 `.env`，并填写相应的配置：
```bash
cp .env.example .env
```

必需的环境变量：
```
# 数据库
POSTGRES_URL=
POSTGRES_PRISMA_URL=
POSTGRES_URL_NON_POOLING=

# OpenAI
OPENAI_API_KEY=

# 应用配置
NEXT_PUBLIC_APP_URL=
CRON_SECRET=
```

4. 初始化数据库
```bash
npx prisma migrate dev
```

5. 启动开发服务器
```bash
npm run dev
```

现在，你可以在浏览器中访问 `http://localhost:3000` 查看应用。

### 数据同步

要手动触发数据同步，可以使用以下 API 端点：

```
POST /api/sync
```

请求体示例：
```json
{
  "type": "top", // top, new, ask, show, job, comments, user
  "limit": 30
}
```

## 部署

本项目设计为部署在 Vercel 上，并利用 Vercel Postgres 和 Vercel Cron Jobs。

1. 在 Vercel 上创建一个新项目并连接到你的 Git 仓库。
2. 配置环境变量。
3. 设置 Vercel Cron Jobs 以定期同步数据。

## 贡献

欢迎贡献代码、报告问题或提出改进建议！

## 许可证

MIT