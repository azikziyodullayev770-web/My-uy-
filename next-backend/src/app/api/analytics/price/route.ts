import { NextRequest } from 'next/server';
import { ListingService } from '@/services/listing-service';
import { successResponse, errorResponse } from '@/utils/api-response';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const location = searchParams.get('location');

  if (!location) return errorResponse('Location is required', 400);

  try {
    const stats = await ListingService.getPriceAnalytics(location);
    return successResponse(stats);
  } catch (error: any) {
    return errorResponse(error.message, 500);
  }
}
