import { useQuery } from '@tanstack/react-query';
import { subjectService } from '../services/subjectService';

export const useSubjects = () =>
  useQuery({
    queryKey: ['subjects'],
    queryFn: subjectService.getSubjects,
  });