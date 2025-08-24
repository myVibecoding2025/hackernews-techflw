import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';

interface StoryItemProps {
  id: number;
  title: string;
  titleZh?: string | null;
  url?: string | null;
  score?: number | null;
  by: string;
  time: Date;
  descendants?: number | null;
  index?: number;
  showIndex?: boolean;
}

export function StoryItem({
  id,
  title,
  titleZh,
  url,
  score,
  by,
  time,
  descendants,
  index,
  showIndex = true,
}: StoryItemProps) {
  // 提取域名
  let domain = '';
  if (url) {
    try {
      domain = new URL(url).hostname.replace('www.', '');
    } catch (e) {
      // URL 解析错误，忽略
    }
  }
  
  // 格式化时间
  const timeAgo = formatDistanceToNow(new Date(time), {
    addSuffix: true,
    locale: zhCN,
  });
  
  return (
    <div className="py-2">
      <div className="flex items-start">
        {showIndex && index !== undefined && (
          <span className="text-sm text-muted-foreground mr-2 mt-0.5 w-6 text-right">
            {index}.
          </span>
        )}
        <div className="flex-1">
          <div className="flex items-baseline">
            <Link href={url || `/item/${id}`} className="text-base font-medium hover:underline" target={url ? "_blank" : "_self"} rel={url ? "noopener noreferrer" : ""}>
              {titleZh || title}
            </Link>
            {domain && (
              <span className="ml-2 text-xs text-muted-foreground">
                ({domain})
              </span>
            )}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {score !== null && score !== undefined && (
              <span>{score} 分</span>
            )}
            {by && (
              <>
                <span className="mx-1">•</span>
                <Link href={`/user/${by}`} className="hover:underline">
                  {by}
                </Link>
              </>
            )}
            <span className="mx-1">•</span>
            <span>{timeAgo}</span>
            {descendants !== null && descendants !== undefined && (
              <>
                <span className="mx-1">•</span>
                <Link href={`/item/${id}`} className="hover:underline">
                  {descendants} 评论
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
