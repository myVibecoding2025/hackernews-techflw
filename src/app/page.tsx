"use client";

import { StoryList } from '@/components/story/story-list';

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">热门故事</h1>
      <StoryList type="top" />
    </div>
  );
}