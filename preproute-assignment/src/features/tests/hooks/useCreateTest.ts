import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { testService } from '../services/testService';

export const useCreateTest = () =>
  useMutation({
    mutationFn: testService.createTest,

    onSuccess: (response) => {
      toast.success(response.message);
    },

    onError: () => {
      toast.error('Failed to create test');
    },
  });