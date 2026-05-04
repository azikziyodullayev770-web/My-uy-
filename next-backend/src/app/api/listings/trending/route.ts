import { NextRequest } from 'next/server';
import { ListingService } from '@/services/listing-service';
import { successResponse, errorResponse } from '@/utils/api-response';

export async function GET(req: NextRequest) {
  try {
    const trending = await ListingService.getTrendingListings();
    return successResponse(trending);
  } catch (error: any) {
    return errorResponse(error.message, 500);
  }
}
