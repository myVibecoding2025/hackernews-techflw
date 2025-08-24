"use client";

import { StoryDetail } from '@/components/story/story-detail';
import { use } from 'react';

interface ItemPageProps {
  params: {
    id: string;
  };
}

export default function ItemPage({ params }: ItemPageProps) {
  // 使用 React.use() 解包 params
  const resolvedParams = use(params);
  const id = parseInt(resolvedParams.id);
  
  if (isNaN(id)) {
    return (
      <div className="py-8 text-center">
        <p className="text-red-500">无效的 ID</p>
      </div>
    );
  }
  
  return (
    <div>
      <StoryDetail id={id} />
    </div>
  );
}
