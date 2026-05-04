import { prisma } from '@/lib/prisma';

export class FavoriteService {
  static async getFavorites(userId: string) {
    return prisma.favorite.findMany({
      where: { userId },
      include: { listing: true },
    });
  }

  static async addFavorite(userId: string, listingId: string) {
    return prisma.favorite.create({
      data: {
        userId,
        listingId,
      },
    });
  }

  static async removeFavorite(userId: string, listingId: string) {
    return prisma.favorite.delete({
      where: {
        userId_listingId: {
          userId,
          listingId,
        },
      },
    });
  }
}
