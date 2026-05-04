import { NextRequest } from 'next/server';
import { ListingService } from '@/services/listing-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const listing = await ListingService.getListingById(params.id);
    return successResponse(listing);
  } catch (error: any) {
    return errorResponse('Listing not found', 404);
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const body = await req.json();
    const listing = await ListingService.updateListing(params.id, body);
    return successResponse(listing);
  } catch (error: any) {
    return errorResponse(error.message, 400);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    await ListingService.deleteListing(params.id);
    return successResponse({ message: 'Deleted' });
  } catch (error: any) {
    return errorResponse(error.message, 400);
  }
}
