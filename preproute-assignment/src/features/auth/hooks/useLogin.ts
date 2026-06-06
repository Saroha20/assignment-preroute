import { useMutation } from '@tanstack/react-query';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AxiosError } from 'axios';

import { authService } from '../services/authService';
import { LoginRequest } from '../types/auth.types';
import { useAuthStore } from '@/store';
import { ROUTES } from '@/constants/routes';

export const useLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useAuthStore();

  const from =
    (location.state as { from?: { pathname: string } })?.from?.pathname ??
    ROUTES.DASHBOARD;

  return useMutation({
    mutationFn: (payload: LoginRequest) =>
      authService.login(payload),

    onSuccess: (response) => {
      const { token, user } = response.data;

      setAuth(token, user);

      toast.success(`Welcome back, ${user.name}!`);

      navigate(from, { replace: true });
    },

    onError: (error: AxiosError<{ message?: string }>) => {
      const message =
        error.response?.data?.message ??
        'Login failed. Please check your credentials.';

      toast.error(message);
    },
  });
};