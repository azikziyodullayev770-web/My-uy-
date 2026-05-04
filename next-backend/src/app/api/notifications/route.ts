import { NextRequest } from 'next/server';
import { NotificationService } from '@/services/notification-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const notifications = await NotificationService.getNotifications(payload.userId);
    return successResponse(notifications);
  } catch (error: any) {
    return errorResponse(error.message, 500);
  }
}

export async function PATCH(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const { id } = await req.json();
    const notification = await NotificationService.markAsRead(id);
    return successResponse(notification);
  } catch (error: any) {
    return errorResponse(error.message, 400);
  }
}
