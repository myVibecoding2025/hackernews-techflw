"use client";

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface User {
  id: string;
  created: string | null;
  karma: number | null;
  about: string | null;
  aboutZh: string | null;
  submitted: number[];
}

interface UserPageProps {
  params: {
    id: string;
  };
}

export default function UserPage({ params }: UserPageProps) {
  // 使用 React.use() 解包 params
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    async function fetchUser() {
      setLoading(true);
      setError(null);
      
      try {
        // 这里应该创建一个用户 API 路由，但为了简化，我们可以直接使用 Prisma 客户端
        // 在实际应用中，应该创建一个 API 路由来获取用户信息
        const response = await fetch(`/api/users/${id}`);
        
        if (!response.ok) {
          throw new Error('获取用户信息失败');
        }
        
        const data = await response.json();
        setUser(data.user);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取用户信息时出错');
        toast.error('获取用户信息失败，请稍后重试');
      } finally {
        setLoading(false);
      }
    }
    
    fetchUser();
  }, [id]);
  
  if (loading) {
    return (
      <div className="space-y-4">
        <div className="py-4">
          <Skeleton className="h-8 w-32" />
          <div className="flex items-center mt-2">
            <Skeleton className="h-4 w-20 mr-2" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-32 w-full max-w-3xl mt-4" />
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
  
  if (!user) {
    return (
      <div className="py-8 text-center">
        <p className="text-muted-foreground">未找到用户</p>
      </div>
    );
  }
  
  // 格式化时间
  const createdTime = user.created
    ? formatDistanceToNow(new Date(user.created), {
        addSuffix: true,
        locale: zhCN,
      })
    : '未知';
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{user.id}</h1>
        <div className="mt-2 text-sm text-muted-foreground">
          <div>注册时间：{createdTime}</div>
          <div>Karma：{user.karma || 0}</div>
        </div>
        
        {(user.aboutZh || user.about) && (
          <div className="mt-4 prose prose-stone dark:prose-invert max-w-none">
            <h2 className="text-lg font-semibold">关于</h2>
            <div dangerouslySetInnerHTML={{ __html: user.aboutZh || user.about || '' }} />
          </div>
        )}
      </div>
    </div>
  );
}
