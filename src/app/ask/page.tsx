"use client";

import { StoryList } from '@/components/story/story-list';

export default function AskStories() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">问答</h1>
      <StoryList type="ask" />
    </div>
  );
}
