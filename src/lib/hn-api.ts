/**
 * Hacker News API 接口
 * 基于官方 API: https://github.com/HackerNews/API
 */

const HN_API_BASE = 'https://hacker-news.firebaseio.com/v0';

// 获取最新故事 ID 列表
export async function fetchNewStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/newstories.json`);
  return response.json();
}

// 获取热门故事 ID 列表
export async function fetchTopStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/topstories.json`);
  return response.json();
}

// 获取 Ask HN 故事 ID 列表
export async function fetchAskStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/askstories.json`);
  return response.json();
}

// 获取 Show HN 故事 ID 列表
export async function fetchShowStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/showstories.json`);
  return response.json();
}

// 获取招聘信息 ID 列表
export async function fetchJobStories(): Promise<number[]> {
  const response = await fetch(`${HN_API_BASE}/jobstories.json`);
  return response.json();
}

// 获取单个项目（故事、评论等）的详细信息
export async function fetchItem(id: number): Promise<HNItem> {
  const response = await fetch(`${HN_API_BASE}/item/${id}.json`);
  return response.json();
}

// 获取用户信息
export async function fetchUser(id: string): Promise<HNUser> {
  const response = await fetch(`${HN_API_BASE}/user/${id}.json`);
  return response.json();
}

// 批量获取项目
export async function fetchItems(ids: number[]): Promise<HNItem[]> {
  return Promise.all(ids.map(id => fetchItem(id)));
}

// 批量获取用户
export async function fetchUsers(ids: string[]): Promise<HNUser[]> {
  return Promise.all(ids.map(id => fetchUser(id)));
}

// 类型定义
export interface HNItem {
  id: number;
  deleted?: boolean;
  type?: 'job' | 'story' | 'comment' | 'poll' | 'pollopt';
  by?: string;
  time?: number;
  text?: string;
  dead?: boolean;
  parent?: number;
  poll?: number;
  kids?: number[];
  url?: string;
  score?: number;
  title?: string;
  parts?: number[];
  descendants?: number;
}

export interface HNUser {
  id: string;
  created?: number;
  karma?: number;
  about?: string;
  submitted?: number[];
}

// 判断故事类型的辅助函数
export function isJobStory(item: HNItem): boolean {
  return item.type === 'job';
}

export function isAskStory(item: HNItem): boolean {
  return item.type === 'story' && item.title?.toLowerCase().startsWith('ask hn:') === true;
}

export function isShowStory(item: HNItem): boolean {
  return item.type === 'story' && item.title?.toLowerCase().startsWith('show hn:') === true;
}
