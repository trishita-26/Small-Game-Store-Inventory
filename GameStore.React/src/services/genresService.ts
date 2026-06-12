import apiClient from '../api/client';
import type { Genre } from '../types';

export const genresService = {
  /** GET /genres → Genre[] */
  getAll: async (): Promise<Genre[]> => {
    const { data } = await apiClient.get<Genre[]>('/genres');
    return data;
  },
};
