"use client";

import { StoryList } from '@/components/story/story-list';

export default function JobStories() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">招聘</h1>
      <StoryList type="job" />
    </div>
  );
}
