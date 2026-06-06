import { useQuery } from '@tanstack/react-query';
import { testService } from '../services/testService';
import { testKeys } from './testKeys';

export const useTest = (id: string) => {
  return useQuery({
    queryKey: testKeys.detail(id),
    queryFn: () => testService.getTestById(id),
    enabled: !!id,
  });
};