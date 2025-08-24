import { prisma } from './db';
import * as hnApi from './hn-api';
import { translateText } from './translation';

/**
 * 同步热门故事
 */
export async function syncTopStories(limit: number = 100): Promise<number> {
  const syncStartTime = new Date();
  let syncedCount = 0;
  
  try {
    // 获取热门故事 ID 列表
    const storyIds = await hnApi.fetchTopStories();
    
    // 只处理指定数量的故事
    const limitedIds = storyIds.slice(0, limit);
    
    // 批量获取故事详情
    const stories = await hnApi.fetchItems(limitedIds);
    
    // 处理每个故事
    for (const story of stories) {
      if (!story || !story.id) continue;
      
      // 将故事保存到数据库
      await saveStory(story, true);
      syncedCount++;
    }
    
    // 记录同步日志
    await prisma.syncLog.create({
      data: {
        type: 'top',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: true
      }
    });
    
    return syncedCount;
  } catch (error) {
    // 记录同步失败日志
    await prisma.syncLog.create({
      data: {
        type: 'top',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: false,
        error: error instanceof Error ? error.message : String(error)
      }
    });
    
    throw error;
  }
}

/**
 * 同步最新故事
 */
export async function syncNewStories(limit: number = 100): Promise<number> {
  const syncStartTime = new Date();
  let syncedCount = 0;
  
  try {
    // 获取最新故事 ID 列表
    const storyIds = await hnApi.fetchNewStories();
    
    // 只处理指定数量的故事
    const limitedIds = storyIds.slice(0, limit);
    
    // 批量获取故事详情
    const stories = await hnApi.fetchItems(limitedIds);
    
    // 处理每个故事
    for (const story of stories) {
      if (!story || !story.id) continue;
      
      // 将故事保存到数据库
      await saveStory(story, false);
      syncedCount++;
    }
    
    // 记录同步日志
    await prisma.syncLog.create({
      data: {
        type: 'new',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: true
      }
    });
    
    return syncedCount;
  } catch (error) {
    // 记录同步失败日志
    await prisma.syncLog.create({
      data: {
        type: 'new',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: false,
        error: error instanceof Error ? error.message : String(error)
      }
    });
    
    throw error;
  }
}

/**
 * 同步 Ask HN 故事
 */
export async function syncAskStories(limit: number = 50): Promise<number> {
  const syncStartTime = new Date();
  let syncedCount = 0;
  
  try {
    // 获取 Ask HN 故事 ID 列表
    const storyIds = await hnApi.fetchAskStories();
    
    // 只处理指定数量的故事
    const limitedIds = storyIds.slice(0, limit);
    
    // 批量获取故事详情
    const stories = await hnApi.fetchItems(limitedIds);
    
    // 处理每个故事
    for (const story of stories) {
      if (!story || !story.id) continue;
      
      // 将故事保存到数据库
      await saveStory(story, false, true, false);
      syncedCount++;
    }
    
    // 记录同步日志
    await prisma.syncLog.create({
      data: {
        type: 'ask',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: true
      }
    });
    
    return syncedCount;
  } catch (error) {
    // 记录同步失败日志
    await prisma.syncLog.create({
      data: {
        type: 'ask',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: false,
        error: error instanceof Error ? error.message : String(error)
      }
    });
    
    throw error;
  }
}

/**
 * 同步 Show HN 故事
 */
export async function syncShowStories(limit: number = 50): Promise<number> {
  const syncStartTime = new Date();
  let syncedCount = 0;
  
  try {
    // 获取 Show HN 故事 ID 列表
    const storyIds = await hnApi.fetchShowStories();
    
    // 只处理指定数量的故事
    const limitedIds = storyIds.slice(0, limit);
    
    // 批量获取故事详情
    const stories = await hnApi.fetchItems(limitedIds);
    
    // 处理每个故事
    for (const story of stories) {
      if (!story || !story.id) continue;
      
      // 将故事保存到数据库
      await saveStory(story, false, false, true);
      syncedCount++;
    }
    
    // 记录同步日志
    await prisma.syncLog.create({
      data: {
        type: 'show',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: true
      }
    });
    
    return syncedCount;
  } catch (error) {
    // 记录同步失败日志
    await prisma.syncLog.create({
      data: {
        type: 'show',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: false,
        error: error instanceof Error ? error.message : String(error)
      }
    });
    
    throw error;
  }
}

/**
 * 同步招聘信息
 */
export async function syncJobStories(limit: number = 30): Promise<number> {
  const syncStartTime = new Date();
  let syncedCount = 0;
  
  try {
    // 获取招聘信息 ID 列表
    const storyIds = await hnApi.fetchJobStories();
    
    // 只处理指定数量的故事
    const limitedIds = storyIds.slice(0, limit);
    
    // 批量获取故事详情
    const stories = await hnApi.fetchItems(limitedIds);
    
    // 处理每个故事
    for (const story of stories) {
      if (!story || !story.id) continue;
      
      // 将故事保存到数据库
      await saveStory(story, false, false, false, true);
      syncedCount++;
    }
    
    // 记录同步日志
    await prisma.syncLog.create({
      data: {
        type: 'job',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: true
      }
    });
    
    return syncedCount;
  } catch (error) {
    // 记录同步失败日志
    await prisma.syncLog.create({
      data: {
        type: 'job',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: false,
        error: error instanceof Error ? error.message : String(error)
      }
    });
    
    throw error;
  }
}

/**
 * 同步评论
 */
export async function syncComments(storyId: number, limit: number = 100): Promise<number> {
  const syncStartTime = new Date();
  let syncedCount = 0;
  
  try {
    // 获取故事详情
    const story = await prisma.story.findUnique({
      where: { id: storyId }
    });
    
    if (!story || !story.kids || story.kids.length === 0) {
      return 0;
    }
    
    // 只处理指定数量的评论
    const limitedIds = story.kids.slice(0, limit);
    
    // 批量获取评论详情
    const comments = await hnApi.fetchItems(limitedIds);
    
    // 处理每个评论
    for (const comment of comments) {
      if (!comment || !comment.id || comment.type !== 'comment') continue;
      
      // 将评论保存到数据库
      await saveComment(comment, storyId);
      syncedCount++;
      
      // 递归处理子评论
      if (comment.kids && comment.kids.length > 0) {
        for (const kidId of comment.kids) {
          const kid = await hnApi.fetchItem(kidId);
          if (kid && kid.type === 'comment') {
            await saveComment(kid, storyId, comment.id);
            syncedCount++;
          }
        }
      }
    }
    
    // 记录同步日志
    await prisma.syncLog.create({
      data: {
        type: 'comments',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: true
      }
    });
    
    return syncedCount;
  } catch (error) {
    // 记录同步失败日志
    await prisma.syncLog.create({
      data: {
        type: 'comments',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: syncedCount,
        success: false,
        error: error instanceof Error ? error.message : String(error)
      }
    });
    
    throw error;
  }
}

/**
 * 同步用户信息
 */
export async function syncUser(userId: string): Promise<boolean> {
  const syncStartTime = new Date();
  
  try {
    // 获取用户信息
    const user = await hnApi.fetchUser(userId);
    
    if (!user || !user.id) {
      return false;
    }
    
    // 将用户信息保存到数据库
    await prisma.user.upsert({
      where: { id: user.id },
      update: {
        created: user.created ? new Date(user.created * 1000) : null,
        karma: user.karma || 0,
        about: user.about || null,
        submitted: user.submitted || [],
        updatedAt: new Date()
      },
      create: {
        id: user.id,
        created: user.created ? new Date(user.created * 1000) : null,
        karma: user.karma || 0,
        about: user.about || null,
        submitted: user.submitted || []
      }
    });
    
    // 如果用户有简介且未翻译，则翻译简介
    if (user.about && user.about.trim() !== '') {
      const existingUser = await prisma.user.findUnique({
        where: { id: user.id }
      });
      
      if (existingUser && !existingUser.isTranslated && existingUser.about) {
        const translation = await translateText({
          text: existingUser.about,
          type: 'about'
        });
        
        await prisma.user.update({
          where: { id: user.id },
          data: {
            aboutZh: translation.translated,
            isTranslated: true,
            updatedAt: new Date()
          }
        });
      }
    }
    
    // 记录同步日志
    await prisma.syncLog.create({
      data: {
        type: 'users',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: 1,
        success: true
      }
    });
    
    return true;
  } catch (error) {
    // 记录同步失败日志
    await prisma.syncLog.create({
      data: {
        type: 'users',
        startTime: syncStartTime,
        endTime: new Date(),
        itemsCount: 0,
        success: false,
        error: error instanceof Error ? error.message : String(error)
      }
    });
    
    throw error;
  }
}

/**
 * 将故事保存到数据库
 */
async function saveStory(
  story: hnApi.HNItem, 
  isFrontPage: boolean = false,
  isAsk: boolean = false,
  isShow: boolean = false,
  isJob: boolean = false
): Promise<void> {
  if (!story.id) return;
  
  // 检查故事类型
  if (!isAsk && hnApi.isAskStory(story)) {
    isAsk = true;
  }
  
  if (!isShow && hnApi.isShowStory(story)) {
    isShow = true;
  }
  
  if (!isJob && hnApi.isJobStory(story)) {
    isJob = true;
  }
  
  // 将故事保存到数据库
  await prisma.story.upsert({
    where: { id: story.id },
    update: {
      title: story.title || '',
      url: story.url || null,
      text: story.text || null,
      score: story.score || 0,
      time: story.time ? new Date(story.time * 1000) : new Date(),
      by: story.by || 'anonymous',
      type: story.type || 'story',
      descendants: story.descendants || 0,
      kids: story.kids || [],
      dead: story.dead || false,
      deleted: story.deleted || false,
      isJob,
      isAsk,
      isShow,
      isFrontPage,
      updatedAt: new Date()
    },
    create: {
      id: story.id,
      title: story.title || '',
      url: story.url || null,
      text: story.text || null,
      score: story.score || 0,
      time: story.time ? new Date(story.time * 1000) : new Date(),
      by: story.by || 'anonymous',
      type: story.type || 'story',
      descendants: story.descendants || 0,
      kids: story.kids || [],
      dead: story.dead || false,
      deleted: story.deleted || false,
      isJob,
      isAsk,
      isShow,
      isFrontPage
    }
  });
  
  // 如果故事未翻译，则翻译标题和内容
  const existingStory = await prisma.story.findUnique({
    where: { id: story.id }
  });
  
  if (existingStory && !existingStory.isTranslated) {
    // 翻译标题
    if (existingStory.title) {
      const titleTranslation = await translateText({
        text: existingStory.title,
        type: 'title'
      });
      
      // 翻译内容（如果有）
      let textTranslation = { translated: '' };
      if (existingStory.text && existingStory.text.trim() !== '') {
        textTranslation = await translateText({
          text: existingStory.text,
          type: 'content'
        });
      }
      
      // 更新翻译结果
      await prisma.story.update({
        where: { id: story.id },
        data: {
          titleZh: titleTranslation.translated,
          textZh: existingStory.text ? textTranslation.translated : null,
          isTranslated: true,
          updatedAt: new Date()
        }
      });
    }
  }
  
  // 如果故事有作者，同步作者信息
  if (story.by) {
    await syncUser(story.by).catch(error => {
      console.error(`Failed to sync user ${story.by}:`, error);
    });
  }
}

/**
 * 将评论保存到数据库
 */
async function saveComment(
  comment: hnApi.HNItem, 
  storyId: number,
  parentCommentId?: number
): Promise<void> {
  if (!comment.id) return;
  
  // 将评论保存到数据库
  await prisma.comment.upsert({
    where: { id: comment.id },
    update: {
      parent: comment.parent || 0,
      text: comment.text || '',
      by: comment.by || 'anonymous',
      time: comment.time ? new Date(comment.time * 1000) : new Date(),
      kids: comment.kids || [],
      dead: comment.dead || false,
      deleted: comment.deleted || false,
      storyId,
      parentCommentId,
      updatedAt: new Date()
    },
    create: {
      id: comment.id,
      parent: comment.parent || 0,
      text: comment.text || '',
      by: comment.by || 'anonymous',
      time: comment.time ? new Date(comment.time * 1000) : new Date(),
      kids: comment.kids || [],
      dead: comment.dead || false,
      deleted: comment.deleted || false,
      storyId,
      parentCommentId
    }
  });
  
  // 如果评论未翻译，则翻译评论内容
  const existingComment = await prisma.comment.findUnique({
    where: { id: comment.id }
  });
  
  if (existingComment && !existingComment.isTranslated && existingComment.text) {
    const translation = await translateText({
      text: existingComment.text,
      type: 'comment'
    });
    
    await prisma.comment.update({
      where: { id: comment.id },
      data: {
        textZh: translation.translated,
        isTranslated: true,
        updatedAt: new Date()
      }
    });
  }
  
  // 如果评论有作者，同步作者信息
  if (comment.by) {
    await syncUser(comment.by).catch(error => {
      console.error(`Failed to sync user ${comment.by}:`, error);
    });
  }
}
