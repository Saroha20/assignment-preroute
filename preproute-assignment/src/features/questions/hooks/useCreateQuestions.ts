import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { questionService } from '../services/questionService';

export const useCreateQuestions = () =>
  useMutation({
    mutationFn:
      questionService.createQuestions,

    onSuccess: () => {
      toast.success(
        'Questions created successfully'
      );
    },

    onError: () => {
      toast.error(
        'Failed to create questions'
      );
    },
  });