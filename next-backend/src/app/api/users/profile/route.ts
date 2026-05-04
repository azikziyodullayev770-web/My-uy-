import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { successResponse, errorResponse } from '@/utils/api-response';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) return errorResponse('Unauthorized', 401);

  const payload = verifyToken(authHeader.split(' ')[1]);
  if (!payload) return errorResponse('Unauthorized', 401);

  try {
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        _count: {
          select: {
            listings: true,
            favorites: true,
          },
        },
      },
    });

    if (!user) return errorResponse('User not found', 404);

    return successResponse(user);
  } catch (error: any) {
    return errorResponse(error.message, 500);
  }
}
