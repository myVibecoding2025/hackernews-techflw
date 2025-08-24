import { PrismaClient } from '@prisma/client';

// 防止开发环境下创建多个 PrismaClient 实例
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// 创建一个 PrismaClient 实例的函数，如果失败则返回一个模拟的客户端
function createPrismaClient() {
  try {
    return new PrismaClient();
  } catch (error) {
    console.error('Failed to create Prisma Client:', error);
    
    // 返回一个模拟的 Prisma 客户端，用于开发环境
    return {
      story: {
        findMany: async () => [],
        count: async () => 0,
        findUnique: async () => null,
      },
      comment: {
        findMany: async () => [],
        findUnique: async () => null,
      },
      user: {
        findUnique: async () => null,
      },
      syncLog: {
        create: async () => ({}),
      },
      translationStat: {
        upsert: async () => ({}),
      },
      $connect: async () => {},
      $disconnect: async () => {},
    } as unknown as PrismaClient;
  }
}

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
