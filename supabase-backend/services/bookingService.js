import { bookingRepository } from '../repositories/bookingRepository';

/**
 * Service for booking logic.
 */
export const bookingService = {
  async createBooking(client, { userId, houseId, date }) {
    // 1. Check availability (business rule)
    const isAvailable = await bookingRepository.checkAvailability(client, houseId, date);
    if (!isAvailable) {
      throw new Error('HOUSE_UNAVAILABLE_ON_THIS_DATE');
    }

    // 2. Create booking
    return await bookingRepository.insert(client, {
      user_id: userId,
      house_id: houseId,
      date,
      status: 'pending'
    });
  },

  async getUserHistory(client, userId) {
    return await bookingRepository.findByUser(client, userId);
  }
};
