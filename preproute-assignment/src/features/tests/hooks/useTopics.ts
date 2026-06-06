import { useQuery } from '@tanstack/react-query';
import { topicService } from '../services/topicService';

export const useTopics = (subjectId: string) =>
  useQuery({
    queryKey: ['topics', subjectId],
    queryFn: () => topicService.getTopics(subjectId),
    enabled: !!subjectId,
  });