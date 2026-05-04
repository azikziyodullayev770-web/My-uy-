import { NextRequest } from 'next/server';
import { ListingService } from '@/services/listing-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const recommendations = await ListingService.getRecommendations(payload.userId);
    return successResponse(recommendations);
  } catch (error: any) {
    return errorResponse(error.message, 500);
  }
}
