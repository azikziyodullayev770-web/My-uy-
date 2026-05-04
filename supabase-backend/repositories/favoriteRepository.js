/**
 * Repository layer for Favorites data access.
 */
export const favoriteRepository = {
  async insert(client, { user_id, house_id }) {
    const { data, error } = await client
      .from('favorites')
      .insert([{ user_id, house_id }])
      .select()
      .single();
    
    if (error) throw new Error(`DB_ADD_FAVORITE_FAILED: ${error.message}`);
    return data;
  },

  async findByUser(client, userId) {
    const { data, error } = await client
      .from('favorites')
      .select('*, houses(*)')
      .eq('user_id', userId);
    
    if (error) throw new Error(`DB_FETCH_FAVORITES_FAILED: ${error.message}`);
    return data;
  },

  async remove(client, { user_id, house_id }) {
    const { error } = await client
      .from('favorites')
      .delete()
      .match({ user_id, house_id });
    
    if (error) throw new Error(`DB_REMOVE_FAVORITE_FAILED: ${error.message}`);
    return true;
  }
};
