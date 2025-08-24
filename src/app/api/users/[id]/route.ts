import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import * as syncService from '@/lib/sync-service';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> {
  try {
    const userId = params.id;
    
    if (!userId) {
      return NextResponse.json({ error: 'Invalid user ID' }, { status: 400 });
    }
    
    // 从数据库获取用户信息
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });
    
    if (user) {
      return NextResponse.json({ user });
    }
    
    // 如果在数据库中找不到用户，尝试从 HN API 获取并同步
    const synced = await syncService.syncUser(userId);
    
    if (synced) {
      // 再次尝试获取用户
      const syncedUser = await prisma.user.findUnique({
        where: { id: userId }
      });
      
      if (syncedUser) {
        return NextResponse.json({ user: syncedUser });
      }
    }
    
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  } catch (error) {
    console.error(`Error fetching user ${params.id}:`, error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
