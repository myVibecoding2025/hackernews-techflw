"use client";

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-14 md:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} HN 中文版 - 基于 Hacker News API 的中文内容聚合平台
        </p>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/about" className="text-muted-foreground hover:text-foreground">
            关于
          </Link>
          <Link href="https://github.com/HackerNews/API" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
            Hacker News API
          </Link>
        </div>
      </div>
    </footer>
  );
}
