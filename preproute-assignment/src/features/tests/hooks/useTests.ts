import { useQuery } from '@tanstack/react-query';
import { testService } from '../services/testService';
import { testKeys } from './testKeys';

export const useTests = () => {
  return useQuery({
    queryKey: testKeys.all,
    queryFn: testService.getTests,
  });
};