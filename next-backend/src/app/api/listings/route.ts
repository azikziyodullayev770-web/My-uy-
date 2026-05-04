import { NextRequest } from 'next/server';
import { ListingService } from '@/services/listing-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
  const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
  const location = searchParams.get('location') || undefined;
  const search = searchParams.get('search') || undefined;

  try {
    const result = await ListingService.getAllListings({ page, limit, minPrice, maxPrice, location, search });
    return successResponse(result);
  } catch (error: any) {
    return errorResponse(error.message, 500);
  }
}

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return errorResponse('Unauthorized', 401);
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyToken(token);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const body = await req.json();
    const listing = await ListingService.createListing({
      ...body,
      userId: payload.userId,
    });
    return successResponse(listing, 201);
  } catch (error: any) {
    return errorResponse(error.message, 400);
  }
}
