"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';

export function Header() {
  const { theme, setTheme } = useTheme();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-14 items-center">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl">HN 中文版</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-4 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-foreground/80" prefetch={false}>
              热门
            </Link>
            <Link href="/new" className="transition-colors hover:text-foreground/80" prefetch={false}>
              最新
            </Link>
            <Link href="/ask" className="transition-colors hover:text-foreground/80" prefetch={false}>
              问答
            </Link>
            <Link href="/show" className="transition-colors hover:text-foreground/80" prefetch={false}>
              展示
            </Link>
            <Link href="/jobs" className="transition-colors hover:text-foreground/80" prefetch={false}>
              招聘
            </Link>
          </nav>
        </div>
        <div className="flex-1 flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="mr-2"
          >
            {theme === 'dark' ? (
              <SunIcon className="h-5 w-5" />
            ) : (
              <MoonIcon className="h-5 w-5" />
            )}
            <span className="sr-only">切换主题</span>
          </Button>
        </div>
      </div>
      <div className="md:hidden container overflow-x-auto py-2">
        <nav className="flex items-center space-x-4 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-foreground/80" prefetch={false}>
            热门
          </Link>
          <Link href="/new" className="transition-colors hover:text-foreground/80" prefetch={false}>
            最新
          </Link>
          <Link href="/ask" className="transition-colors hover:text-foreground/80" prefetch={false}>
            问答
          </Link>
          <Link href="/show" className="transition-colors hover:text-foreground/80" prefetch={false}>
            展示
          </Link>
          <Link href="/jobs" className="transition-colors hover:text-foreground/80" prefetch={false}>
            招聘
          </Link>
        </nav>
      </div>
    </header>
  );
}
