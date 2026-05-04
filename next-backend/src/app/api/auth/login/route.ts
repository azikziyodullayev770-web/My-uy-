import { NextRequest } from 'next/server';
import { AuthService } from '@/services/auth-service';
import { successResponse, errorResponse } from '@/utils/api-response';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = loginSchema.parse(body);
    const result = await AuthService.login(validatedData);
    return successResponse(result);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.issues[0].message, 400);
    }
    return errorResponse(error.message || 'Invalid credentials', 401);
  }
}
