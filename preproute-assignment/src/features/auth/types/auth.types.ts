// ─── Request ──────────────────────────────────────────────────────────────────

export interface LoginRequest {
  userId: string;
  password: string;
}

// ─── Domain Model ─────────────────────────────────────────────────────────────

export interface User {
  id: string;
  userId: string;
  name: string;
  role: string;
  subrole: string;
  phone: string;
  joiningDate: string;   // ISO date string e.g. "2025-12-16"
  endDate: string;       // ISO date string e.g. "2026-12-31"
  lastActive: string;    // ISO datetime string e.g. "2026-06-01T15:59:31.147+05:30"
  payment: boolean;
}

// ─── Response ─────────────────────────────────────────────────────────────────

/**
 * Matches the exact API envelope:
 * {
 *   "status": "success",
 *   "message": "Login successful",
 *   "data": { "token": "...", "user": { ... } }
 * }
 *
 * Note: This backend uses "status" not "success" as the envelope key.
 * This differs from our generic ApiResponse<T> — scoped here intentionally.
 */
export interface LoginResponse {
  status: string;
  message: string;
  data: {
    token: string;
    user: User;
  };
}