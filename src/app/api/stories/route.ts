import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);
    
    // 分页参数
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '30');
    const skip = (page - 1) * limit;
    
    // 过滤参数
    const type = searchParams.get('type') || 'top'; // top, new, ask, show, job
    
    // 构建查询条件
    const where: any = {
      dead: false,
      deleted: false,
    };
    
    // 根据类型过滤
    switch (type) {
      case 'top':
        where.isFrontPage = true;
        break;
      case 'new':
        // 最新故事不需要额外条件，按时间排序即可
        break;
      case 'ask':
        where.isAsk = true;
        break;
      case 'show':
        where.isShow = true;
        break;
      case 'job':
        where.isJob = true;
        break;
    }
    
    try {
      // 查询故事
      const stories = await prisma.story.findMany({
        where,
        orderBy: type === 'new' ? { time: 'desc' } : { score: 'desc' },
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          titleZh: true,
          url: true,
          score: true,
          time: true,
          by: true,
          descendants: true,
          isJob: true,
          isAsk: true,
          isShow: true,
          isFrontPage: true,
        }
      });
      
      // 获取总数
      const total = await prisma.story.count({ where });
      
      return NextResponse.json({
        stories,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (dbError) {
      console.error('Database error:', dbError);
      
      // 返回模拟数据用于开发
      const mockStories = Array.from({ length: 10 }).map((_, i) => ({
        id: i + 1,
        title: `示例故事 ${i + 1}`,
        titleZh: `示例故事 ${i + 1}`,
        url: null,
        score: 100 - i,
        time: new Date().toISOString(),
        by: 'user',
        descendants: 10,
        isJob: type === 'job',
        isAsk: type === 'ask',
        isShow: type === 'show',
        isFrontPage: type === 'top'
      }));
      
      return NextResponse.json({
        stories: mockStories,
        pagination: {
          page,
          limit,
          total: 100,
          pages: 10
        }
      });
    }
  } catch (error) {
    console.error('Error fetching stories:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
