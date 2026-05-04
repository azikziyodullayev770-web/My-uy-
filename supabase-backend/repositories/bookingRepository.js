/**
 * Repository layer for Booking data access.
 */
export const bookingRepository = {
  async insert(client, bookingData) {
    const { data, error } = await client
      .from('bookings')
      .insert([bookingData])
      .select()
      .single();
    
    if (error) throw new Error(`DB_CREATE_BOOKING_FAILED: ${error.message}`);
    return data;
  },

  async findByUser(client, userId) {
    const { data, error } = await client
      .from('bookings')
      .select('*, houses(*)')
      .eq('user_id', userId);
    
    if (error) throw new Error(`DB_FETCH_USER_BOOKINGS_FAILED: ${error.message}`);
    return data;
  },

  /**
   * Atomic check for existing booking on same date
   */
  async checkAvailability(client, houseId, date) {
    const { data, error } = await client
      .from('bookings')
      .select('id')
      .match({ house_id: houseId, date })
      .maybeSingle();
    
    if (error) throw new Error(`DB_CHECK_AVAILABILITY_FAILED: ${error.message}`);
    return !data; // true if available
  }
};
