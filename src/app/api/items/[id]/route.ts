import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import * as syncService from '@/lib/sync-service';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> {
  try {
    const id = parseInt(params.id);
    
    if (isNaN(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }
    
    // 首先尝试获取故事
    const story = await prisma.story.findUnique({
      where: { id },
      include: {
        comments: {
          where: {
            parentCommentId: null, // 只获取顶级评论
            dead: false,
            deleted: false
          },
          orderBy: { time: 'asc' },
          take: 30 // 限制初始加载的评论数
        }
      }
    });
    
    if (story) {
      // 如果找到故事，尝试同步评论（如果评论少于 5 个）
      if (story.comments.length < 5 && story.descendants && story.descendants > 0) {
        // 异步同步评论，不等待完成
        syncService.syncComments(id).catch(error => {
          console.error(`Failed to sync comments for story ${id}:`, error);
        });
      }
      
      return NextResponse.json({ item: story, type: 'story' });
    }
    
    // 如果不是故事，尝试获取评论
    const comment = await prisma.comment.findUnique({
      where: { id },
      include: {
        replies: {
          where: {
            dead: false,
            deleted: false
          },
          orderBy: { time: 'asc' },
          take: 30 // 限制初始加载的回复数
        }
      }
    });
    
    if (comment) {
      return NextResponse.json({ item: comment, type: 'comment' });
    }
    
    // 如果在数据库中找不到，尝试从 HN API 获取
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  } catch (error) {
    console.error(`Error fetching item ${params.id}:`, error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
