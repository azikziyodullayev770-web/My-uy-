/**
 * Repository layer for House/Property data access.
 * Centralizes all Supabase queries for houses.
 */
export const houseRepository = {
  async list(client, { limit = 10, offset = 0, minPrice, maxPrice, location, sortBy }) {
    let query = client
      .from('houses')
      .select('*', { count: 'exact' });

    if (minPrice) query = query.gte('price', minPrice);
    if (maxPrice) query = query.lte('price', maxPrice);
    if (location) query = query.ilike('location', `%${location}%`);

    if (sortBy === 'price_asc') query = query.order('price', { ascending: true });
    else if (sortBy === 'price_desc') query = query.order('price', { ascending: false });
    else query = query.order('created_at', { ascending: false });

    const { data, count, error } = await query.range(offset, offset + limit - 1);
    
    if (error) throw new Error(`DB_LIST_HOUSES_FAILED: ${error.message}`);
    return { data, total: count };
  },

  async findById(client, id) {
    const { data, error } = await client
      .from('houses')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw new Error(`DB_FETCH_HOUSE_FAILED: ${error.message}`);
    return data;
  },

  async create(client, houseData) {
    const { data, error } = await client
      .from('houses')
      .insert([houseData])
      .select()
      .single();
    
    if (error) throw new Error(`DB_CREATE_HOUSE_FAILED: ${error.message}`);
    return data;
  }
};
