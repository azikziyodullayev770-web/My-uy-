import { NextRequest } from 'next/server';
import { FavoriteService } from '@/services/favorite-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const favorites = await FavoriteService.getFavorites(payload.userId);
    return successResponse(favorites);
  } catch (error: any) {
    return errorResponse(error.message, 500);
  }
}

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const { listingId } = await req.json();
    const favorite = await FavoriteService.addFavorite(payload.userId, listingId);
    return successResponse(favorite, 201);
  } catch (error: any) {
    return errorResponse(error.message, 400);
  }
}

export async function DELETE(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const { listingId } = await req.json();
    await FavoriteService.removeFavorite(payload.userId, listingId);
    return successResponse({ message: 'Removed from favorites' });
  } catch (error: any) {
    return errorResponse(error.message, 400);
  }
}
