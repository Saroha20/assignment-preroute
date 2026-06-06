/**
 * Standard API response envelope.
 * Adjust `message` / `data` keys to match your actual backend shape.
 */
export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

export interface ApiError {
  status: string;
  message: string;
}

/**
 * For list endpoints that return paginated results.
 */
export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: {
    items: T[];
    total: number;
    page: number;
    limit: number;
  };
}

/**
 * Shape of an API error response (from the backend or Axios).
 */
export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}