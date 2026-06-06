import { axiosInstance } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';
import { LoginRequest, LoginResponse } from '../types/auth.types';

/**
 * Sends login credentials to the API.
 *
 * Returns the full LoginResponse envelope so the calling hook
 * can extract token and user independently.
 */
const login = async (payload: LoginRequest): Promise<LoginResponse> => {
  const response = await axiosInstance.post<LoginResponse>(
    ENDPOINTS.AUTH.LOGIN,
    payload
  );
  return response.data;
};

/**
 * Calls the logout endpoint if one exists.
 *
 * Even if your backend has no logout endpoint (stateless JWT),
 * keeping this function means: when the backend adds one, you
 * change it here only — not in hooks or components.
 */
const logout = async (): Promise<void> => {
  return Promise.resolve();
};

export const authService = {
  login,
  logout,
};