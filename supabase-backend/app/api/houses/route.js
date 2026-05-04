import { supabase } from '@/lib/supabase';
import { houseService } from '@/services/houseService';
import { sendSuccess, sendError } from '@/utils/response';

/**
 * GET /api/houses
 * Lists properties with pagination and filtering.
 */
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    
    const filters = {
      limit: parseInt(searchParams.get('limit')) || 10,
      offset: parseInt(searchParams.get('offset')) || 0,
      minPrice: searchParams.get('minPrice'),
      maxPrice: searchParams.get('maxPrice'),
      location: searchParams.get('location'),
      sortBy: searchParams.get('sortBy')
    };

    const result = await houseService.getPaginatedHouses(supabase, filters);
    return sendSuccess(result);
  } catch (error) {
    console.error('[API Houses GET]:', error.message);
    return sendError(error.message, 'FETCH_HOUSES_FAILED');
  }
}

/**
 * POST /api/houses
 * Creates a new listing (Owner only).
 */
export async function POST(req) {
  try {
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    
    if (!token) return sendError('Unauthorized', 'UNAUTHORIZED', 401);

    const client = createSupabaseServerClient(token);
    const { data: { user }, error: authError } = await client.auth.getUser();
    
    if (authError || !user) return sendError('Invalid token', 'UNAUTHORIZED', 401);

    const body = await req.json();
    const house = await houseService.createListing(client, {
      ...body,
      user_id: user.id
    });

    return sendSuccess(house, 201);
  } catch (error) {
    return sendError(error.message, 'CREATE_HOUSE_FAILED');
  }
}
