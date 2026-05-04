import { houseRepository } from '../repositories/houseRepository';

/**
 * Service for property logic.
 * No direct Supabase calls here.
 */
export const houseService = {
  async getPaginatedHouses(client, filters) {
    return await houseRepository.list(client, filters);
  },

  async getHouseDetails(client, id) {
    return await houseRepository.findById(client, id);
  },

  async createListing(client, data) {
    // Business logic: validate data, check permissions, etc.
    return await houseRepository.create(client, data);
  }
};
