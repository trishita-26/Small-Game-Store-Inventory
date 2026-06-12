// ─── Genre ────────────────────────────────────────────────────────────────────
export interface Genre {
  id: number;
  name: string;
}

// ─── Game summary (returned by GET /games) ────────────────────────────────────
export interface GameSummary {
  id: number;
  name: string;
  genre: string;      // resolved genre name string
  price: number;
  releaseDate: string; // ISO date string "YYYY-MM-DD"
}

// ─── Game detail (returned by GET /games/:id) ─────────────────────────────────
export interface GameDetails {
  id: number;
  name: string;
  genreId: number;    // numeric genre FK
  price: number;
  releaseDate: string;
}

// ─── Create / Update payloads ─────────────────────────────────────────────────
export interface GamePayload {
  name: string;
  genreId: number;
  price: number;
  releaseDate: string;
}

// ─── UI helpers ───────────────────────────────────────────────────────────────
export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}
