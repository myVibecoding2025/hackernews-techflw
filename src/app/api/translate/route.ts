import { NextRequest, NextResponse } from 'next/server';
import { translateText, batchTranslate } from '@/lib/translation';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const data = await request.json();
    
    // 检查是否为批量翻译请求
    if (Array.isArray(data)) {
      const results = await batchTranslate(data);
      return NextResponse.json({ success: true, translations: results });
    } else {
      // 单个翻译请求
      const { text, type } = data;
      
      if (!text || !type) {
        return NextResponse.json({ error: 'Text and type are required' }, { status: 400 });
      }
      
      const result = await translateText({ text, type });
      return NextResponse.json({ success: true, translation: result });
    }
  } catch (error) {
    console.error('Translation error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
