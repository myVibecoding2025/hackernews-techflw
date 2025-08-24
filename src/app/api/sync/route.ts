import { NextRequest, NextResponse } from 'next/server';
import * as syncService from '@/lib/sync-service';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const data = await request.json();
    const { type = 'top', limit = 50, storyId } = data;
    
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
      case 'comments':
        if (!storyId) {
          return NextResponse.json({ error: 'Story ID is required for comments sync' }, { status: 400 });
        }
        result = await syncService.syncComments(storyId, limit);
        break;
      case 'user':
        const { userId } = data;
        if (!userId) {
          return NextResponse.json({ error: 'User ID is required for user sync' }, { status: 400 });
        }
        result = await syncService.syncUser(userId);
        break;
      default:
        return NextResponse.json({ error: 'Invalid sync type' }, { status: 400 });
    }
    
    return NextResponse.json({ success: true, synced: result });
  } catch (error) {
    console.error('Manual sync error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
