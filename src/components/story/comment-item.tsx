import { useState } from 'react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { ChevronDown, ChevronUp } from 'lucide-react';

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

interface CommentItemProps {
  comment: Comment;
  level?: number;
}

export function CommentItem({ comment, level = 0 }: CommentItemProps) {
  const [collapsed, setCollapsed] = useState(false);
  
  // 处理已删除的评论
  if (comment.deleted) {
    return (
      <div className="py-2" style={{ paddingLeft: `${level * 1}rem` }}>
        <div className="text-sm text-muted-foreground italic">
          [已删除]
        </div>
      </div>
    );
  }
  
  // 处理已死亡的评论
  if (comment.dead) {
    return (
      <div className="py-2" style={{ paddingLeft: `${level * 1}rem` }}>
        <div className="text-sm text-muted-foreground italic">
          [已隐藏]
        </div>
      </div>
    );
  }
  
  // 格式化时间
  const timeAgo = formatDistanceToNow(new Date(comment.time), {
    addSuffix: true,
    locale: zhCN,
  });
  
  // 处理评论内容
  const content = comment.textZh || comment.text || '';
  
  return (
    <div className={`border-l-2 border-muted pl-4 py-2 ${level > 0 ? 'mt-2' : 'mt-4'}`}>
      <div className="flex items-center text-xs text-muted-foreground">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center mr-2 hover:text-foreground"
        >
          {collapsed ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronUp className="h-4 w-4" />
          )}
        </button>
        <Link href={`/user/${comment.by}`} className="font-medium hover:underline">
          {comment.by}
        </Link>
        <span className="mx-1">•</span>
        <span>{timeAgo}</span>
      </div>
      
      {!collapsed && (
        <>
          <div 
            className="mt-1 text-sm prose prose-stone dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />
          
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-2">
              {comment.replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} level={level + 1} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
