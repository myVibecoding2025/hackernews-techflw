import { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { CommentItem } from './comment-item';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface Comment {
  id: number;
  text: string;
  textZh: string | null;
  by: string;
  time: string; // ISO 日期字符串
  kids: number[];
  dead: boolean;
  deleted: boolean;
  isTranslated: boolean;
  replies?: Comment[];
}

interface Story {
  id: number;
  title: string;
  titleZh: string | null;
  url: string | null;
  text: string | null;
  textZh: string | null;
  score: number | null;
  time: string; // ISO 日期字符串
  by: string;
  descendants: number | null;
  kids: number[];
  comments: Comment[];
}

interface StoryDetailProps {
  id: number;
}

export function StoryDetail({ id }: StoryDetailProps) {
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    async function fetchStory() {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(`/api/items/${id}`);
        
        if (!response.ok) {
          throw new Error('获取故事详情失败');
        }
        
        const data = await response.json();
        
        if (data.type !== 'story' || !data.item) {
          throw new Error('无效的故事数据');
        }
        
        setStory(data.item);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取故事详情时出错');
        toast.error('获取故事详情失败，请稍后重试');
      } finally {
        setLoading(false);
      }
    }
    
    fetchStory();
  }, [id]);
  
  if (loading) {
    return (
      <div className="space-y-4">
        <div className="py-4">
          <Skeleton className="h-8 w-full max-w-2xl" />
          <div className="flex items-center mt-2">
            <Skeleton className="h-4 w-20 mr-2" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-32 w-full max-w-3xl mt-4" />
        </div>
        <div className="mt-8">
          <Skeleton className="h-6 w-32 mb-4" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="py-2">
              <Skeleton className="h-4 w-full max-w-md" />
              <Skeleton className="h-16 w-full max-w-2xl mt-2" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="py-8 text-center">
        <p className="text-red-500">{error}</p>
        <Button onClick={() => window.location.reload()} className="mt-4">
          重试
        </Button>
      </div>
    );
  }
  
  if (!story) {
    return (
      <div className="py-8 text-center">
        <p className="text-muted-foreground">未找到故事</p>
      </div>
    );
  }
  
  // 提取域名
  let domain = '';
  if (story.url) {
    try {
      domain = new URL(story.url).hostname.replace('www.', '');
    } catch (e) {
      // URL 解析错误，忽略
    }
  }
  
  // 格式化时间
  const timeAgo = formatDistanceToNow(new Date(story.time), {
    addSuffix: true,
    locale: zhCN,
  });
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold leading-tight">
          {story.titleZh || story.title}
          {story.url && (
            <Link href={story.url} className="ml-2 text-sm font-normal text-muted-foreground hover:underline" target="_blank" rel="noopener noreferrer">
              ({domain})
            </Link>
          )}
        </h1>
        <div className="mt-2 text-sm text-muted-foreground">
          {story.score !== null && story.score !== undefined && (
            <span>{story.score} 分</span>
          )}
          {story.by && (
            <>
              <span className="mx-1">•</span>
              <Link href={`/user/${story.by}`} className="hover:underline">
                {story.by}
              </Link>
            </>
          )}
          <span className="mx-1">•</span>
          <span>{timeAgo}</span>
        </div>
        
        {(story.textZh || story.text) && (
          <div 
            className="mt-4 prose prose-stone dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: story.textZh || story.text || '' }}
          />
        )}
      </div>
      
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">
          {story.descendants || 0} 条评论
        </h2>
        
        {story.comments && story.comments.length > 0 ? (
          <div className="space-y-4">
            {story.comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
        ) : (
          <div className="py-4 text-center">
            <p className="text-muted-foreground">暂无评论</p>
          </div>
        )}
      </div>
    </div>
  );
}
