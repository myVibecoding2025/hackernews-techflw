import OpenAI from 'openai';
import { prisma } from './db';

// 初始化 OpenAI 客户端
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface TranslationRequest {
  text: string;
  type: 'title' | 'content' | 'comment' | 'about';
}

interface TranslationResponse {
  translated: string;
  tokensUsed?: number;
}

/**
 * 翻译单个文本
 */
export async function translateText(request: TranslationRequest): Promise<TranslationResponse> {
  try {
    const { text, type } = request;
    
    // 如果文本为空，返回空字符串
    if (!text || text.trim() === '') {
      return { translated: '' };
    }
    
    // 根据不同类型构建不同的提示词
    let prompt = '';
    
    switch (type) {
      case 'title':
        prompt = `请将以下 Hacker News 标题翻译成中文，保持技术术语的英文原样：\n\n${text}`;
        break;
      case 'content':
        prompt = `请将以下 Hacker News 内容翻译成中文，保持技术术语、代码、URL 的英文原样：\n\n${text}`;
        break;
      case 'comment':
        prompt = `请将以下 Hacker News 评论翻译成中文，保持技术术语、代码、URL 的英文原样：\n\n${text}`;
        break;
      case 'about':
        prompt = `请将以下 Hacker News 用户简介翻译成中文，保持技术术语、代码、URL 的英文原样：\n\n${text}`;
        break;
      default:
        prompt = `请将以下文本翻译成中文，保持技术术语的英文原样：\n\n${text}`;
    }
    
    // 调用 OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '你是一个专业的技术内容翻译助手，负责将英文技术内容翻译成流畅自然的中文。请遵循以下规则：\n' +
            '1. 保持技术术语的英文原样，如 API、React、GitHub 等\n' +
            '2. 保持代码片段、URL、邮箱地址的原样\n' +
            '3. 翻译应准确、专业、流畅\n' +
            '4. 直接输出翻译结果，不要添加解释或备注\n' +
            '5. 保持原文的格式，包括段落、列表等'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
    });
    
    // 获取翻译结果
    const translated = response.choices[0]?.message?.content?.trim() || '';
    
    // 返回翻译结果和使用的 token 数
    return {
      translated,
      tokensUsed: response.usage?.total_tokens || 0
    };
  } catch (error) {
    console.error('Translation error:', error);
    throw new Error(`翻译失败: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * 批量翻译文本
 */
export async function batchTranslate(requests: TranslationRequest[]): Promise<TranslationResponse[]> {
  // 简单实现，实际应用中可以优化为并行处理
  const results: TranslationResponse[] = [];
  let totalTokens = 0;
  
  for (const request of requests) {
    const result = await translateText(request);
    results.push(result);
    totalTokens += result.tokensUsed || 0;
  }
  
  // 更新翻译统计
  await updateTranslationStats(requests.length, totalTokens);
  
  return results;
}

/**
 * 更新翻译统计
 */
async function updateTranslationStats(count: number, tokens: number): Promise<void> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // 使用 upsert 更新或创建今日的统计记录
  await prisma.translationStat.upsert({
    where: {
      date: today,
    },
    update: {
      tokensUsed: {
        increment: tokens
      }
    },
    create: {
      date: today,
      tokensUsed: tokens
    }
  });
}
