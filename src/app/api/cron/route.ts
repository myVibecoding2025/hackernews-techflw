import { NextRequest, NextResponse } from 'next/server';
import * as syncService from '@/lib/sync-service';

// 验证 cron 请求的密钥
function validateCronRequest(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !process.env.CRON_SECRET) {
    return false;
  }
  
  const [scheme, token] = authHeader.split(' ');
  
  if (scheme !== 'Bearer' || token !== process.env.CRON_SECRET) {
    return false;
  }
  
  return true;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  // 验证请求
  if (!validateCronRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  try {
    const data = await request.json();
    const { type = 'top', limit = 50 } = data;
    
    let result: any = null;
    
    // 根据类型执行不同的同步操作
    switch (type) {
      case 'top':
        result = await syncService.syncTopStories(limit);
        break;
      case 'new':
        result = await syncService.syncNewStories(limit);
        break;
      case 'ask':
        result = await syncService.syncAskStories(limit);
        break;
      case 'show':
        result = await syncService.syncShowStories(limit);
        break;
      case 'job':
        result = await syncService.syncJobStories(limit);
        break;
      default:
        return NextResponse.json({ error: 'Invalid sync type' }, { status: 400 });
    }
    
    return NextResponse.json({ success: true, synced: result });
  } catch (error) {
    console.error('Cron sync error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

// 允许 GET 请求用于 Vercel 的健康检查
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({ status: 'ok' });
}
