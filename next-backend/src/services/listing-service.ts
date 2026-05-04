import { prisma } from '@/lib/prisma';
import { Listing, Favorite } from '@prisma/client';

export class ListingService {
  static async getAllListings(params: {
    page?: number;
    limit?: number;
    minPrice?: number;
    maxPrice?: number;
    location?: string;
    search?: string;
  }) {
    const { page = 1, limit = 10, minPrice, maxPrice, location, search } = params;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }

    if (location) {
      where.location = { contains: location, mode: 'insensitive' };
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [listings, total] = await Promise.all([
      prisma.listing.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, email: true } } },
      }),
      prisma.listing.count({ where }),
    ]);

    return {
      listings: listings.map((l: Listing) => ({
        ...l,
        valueScore: this.calculateValueScore(l.price, l.area),
      })),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  static async getListingById(id: string) {
    // Increment view count
    const listing = await prisma.listing.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
      include: { user: { select: { name: true, email: true } } },
    });

    return {
      ...listing,
      valueScore: this.calculateValueScore(listing.price, listing.area),
    };
  }

  static async createListing(data: any) {
    return prisma.listing.create({ data });
  }

  static async updateListing(id: string, data: any) {
    return prisma.listing.update({ where: { id }, data });
  }

  static async deleteListing(id: string) {
    return prisma.listing.delete({ where: { id } });
  }

  static calculateValueScore(price: number, area: number | null) {
    if (!area || area === 0) return null;
    const pricePerSqm = price / area;
    // Lower is better, but let's normalize it for "score"
    // This is a placeholder logic for "Value Score"
    return (1000 / pricePerSqm).toFixed(2); 
  }

  static async getTrendingListings(limit = 5) {
    return prisma.listing.findMany({
      take: limit,
      orderBy: { viewCount: 'desc' },
    });
  }

  static async getPriceAnalytics(location: string) {
    const stats = await prisma.listing.aggregate({
      where: { location: { contains: location, mode: 'insensitive' } },
      _avg: { price: true },
    });

    const avgPrice = stats._avg.price || 0;

    return {
      location,
      averagePrice: avgPrice,
      status: avgPrice > 100000 ? 'expensive' : avgPrice > 50000 ? 'normal' : 'cheap', // Placeholder thresholds
    };
  }

  static async getRecommendations(userId: string) {
    // Basic AI logic: Recommend listings based on viewed listings locations and price range
    // For now, let's just fetch listings in the same locations as recent ones
    const userFavorites = await prisma.favorite.findMany({
      where: { userId },
      include: { listing: true },
      take: 5,
    });

    const favoriteLocations = userFavorites.map((f: Favorite & { listing: Listing }) => f.listing.location);
    
    return prisma.listing.findMany({
      where: {
        location: { in: favoriteLocations },
        userId: { not: userId }
      },
      take: 10,
    });
  }
}
