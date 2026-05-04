import { NextRequest } from 'next/server';
import { ChatService } from '@/services/chat-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const messages = await ChatService.getMessages(params.id);
    return successResponse(messages);
  } catch (error: any) {
    return errorResponse(error.message, 500);
  }
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const { text } = await req.json();
    const message = await ChatService.sendMessage({
      text,
      senderId: payload.userId,
      conversationId: params.id,
    });
    return successResponse(message, 201);
  } catch (error: any) {
    return errorResponse(error.message, 400);
  }
}
