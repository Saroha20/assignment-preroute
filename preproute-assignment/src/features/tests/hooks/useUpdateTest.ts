import { useMutation } from '@tanstack/react-query';
import { testService } from '../services/testService';

export const useUpdateTest = () =>
  useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: any;
    }) =>
      testService.updateTest(
        id,
        payload
      ),
  });