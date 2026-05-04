import { NextRequest } from 'next/server';
import { ChatService } from '@/services/chat-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const conversations = await ChatService.getConversations(payload.userId);
    return successResponse(conversations);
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
    const { participantId } = await req.json();
    const conversation = await ChatService.createConversation([payload.userId, participantId]);
    return successResponse(conversation, 201);
  } catch (error: any) {
    return errorResponse(error.message, 400);
  }
}
