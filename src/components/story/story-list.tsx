import { useState, useEffect } from 'react';
import { StoryItem } from './story-item';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface Story {
  id: number;
  title: string;
  titleZh: string | null;
  url: string | null;
  score: number | null;
  time: string; // ISO 日期字符串
  by: string;
  descendants: number | null;
  isJob: boolean;
  isAsk: boolean;
  isShow: boolean;
  isFrontPage: boolean;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface StoryListProps {
  type: 'top' | 'new' | 'ask' | 'show' | 'job';
}

export function StoryList({ type }: StoryListProps) {
  const [stories, setStories] = useState<Story[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  
  useEffect(() => {
    let isMounted = true;
    
    async function fetchStories() {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(`/api/stories?type=${type}&page=${page}&limit=30`);
        
        if (!response.ok) {
          throw new Error('获取故事列表失败');
        }
        
        const data = await response.json();
        
        if (isMounted) {
          setStories(data.stories || []);
          setPagination(data.pagination || null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : '获取故事列表时出错');
          toast.error('获取故事列表失败，请稍后重试');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    
    fetchStories();
    
    return () => {
      isMounted = false;
    };
  }, [type, page]);
  
  const handlePreviousPage = () => {
    if (page > 1) {
      setPage(page - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  const handleNextPage = () => {
    if (pagination && page < pagination.pages) {
      setPage(page + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="py-2">
            <div className="flex items-start">
              <span className="text-sm text-muted-foreground mr-2 mt-0.5 w-6 text-right">
                {i + 1}.
              </span>
              <div className="flex-1">
                <Skeleton className="h-5 w-full max-w-md" />
                <Skeleton className="h-4 w-48 mt-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="py-8 text-center">
        <p className="text-red-500">{error}</p>
        <Button onClick={() => setPage(1)} className="mt-4">
          重试
        </Button>
      </div>
    );
  }
  
  if (stories.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-muted-foreground">暂无内容</p>
      </div>
    );
  }
  
  return (
    <div>
      <div className="space-y-1">
        {stories.map((story, index) => (
          <StoryItem
            key={story.id}
            id={story.id}
            title={story.title}
            titleZh={story.titleZh}
            url={story.url}
            score={story.score}
            by={story.by}
            time={new Date(story.time)}
            descendants={story.descendants}
            index={(page - 1) * 30 + index + 1}
          />
        ))}
      </div>
      
      {pagination && pagination.pages > 1 && (
        <div className="flex justify-between items-center mt-8">
          <Button
            variant="outline"
            onClick={handlePreviousPage}
            disabled={page === 1}
          >
            上一页
          </Button>
          <span className="text-sm text-muted-foreground">
            第 {page} 页，共 {pagination.pages} 页
          </span>
          <Button
            variant="outline"
            onClick={handleNextPage}
            disabled={page >= pagination.pages}
          >
            下一页
          </Button>
        </div>
      )}
    </div>
  );
}
