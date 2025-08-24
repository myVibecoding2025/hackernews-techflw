"use client";

import { StoryList } from '@/components/story/story-list';

export default function NewStories() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">最新故事</h1>
      <StoryList type="new" />
    </div>
  );
}
