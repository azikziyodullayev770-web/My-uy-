import { NextRequest } from 'next/server';
import { AuthService } from '@/services/auth-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { z } from 'zod';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = registerSchema.parse(body);
    const result = await AuthService.register(validatedData);
    return successResponse(result, 201);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.issues[0].message, 400);
    }
    return errorResponse(error.message || 'Internal Server Error', 500);
  }
}
