import { favoriteRepository } from '../repositories/favoriteRepository';

/**
 * Service for favorites logic.
 */
export const favoriteService = {
  async addFavorite(client, userId, houseId) {
    // Check if already favorited to avoid error (idempotency)
    const existing = await favoriteRepository.findByUser(client, userId);
    if (existing.some(f => f.house_id === houseId)) {
      return existing.find(f => f.house_id === houseId);
    }

    return await favoriteRepository.insert(client, { user_id: userId, house_id: houseId });
  },

  async getMyFavorites(client, userId) {
    return await favoriteRepository.findByUser(client, userId);
  }
};
