"use client";

import { StoryList } from '@/components/story/story-list';

export default function ShowStories() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">展示</h1>
      <StoryList type="show" />
    </div>
  );
}
