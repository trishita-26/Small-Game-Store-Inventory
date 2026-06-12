import apiClient from '../api/client';
import type { GameSummary, GameDetails, GamePayload } from '../types';

export const gamesService = {
  /** GET /games → GameSummary[] */
  getAll: async (): Promise<GameSummary[]> => {
    const { data } = await apiClient.get<GameSummary[]>('/games');
    return data;
  },

  /** GET /games/:id → GameDetails */
  getById: async (id: number): Promise<GameDetails> => {
    const { data } = await apiClient.get<GameDetails>(`/games/${id}`);
    return data;
  },

  /** POST /games → GameDetails (201) */
  create: async (payload: GamePayload): Promise<GameDetails> => {
    const { data } = await apiClient.post<GameDetails>('/games', payload);
    return data;
  },

  /** PUT /games/:id → 204 No Content */
  update: async (id: number, payload: GamePayload): Promise<void> => {
    await apiClient.put(`/games/${id}`, payload);
  },

  /** DELETE /games/:id → 204 No Content */
  remove: async (id: number): Promise<void> => {
    await apiClient.delete(`/games/${id}`);
  },
};
