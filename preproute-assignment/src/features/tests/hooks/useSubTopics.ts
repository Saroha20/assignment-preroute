import { useQuery } from '@tanstack/react-query';
import { subTopicService } from '../services/subTopicService';

export const useSubTopics = (
  topicIds: string[]
) =>
  useQuery({
    queryKey: ['sub-topics', topicIds],

    queryFn: () =>
      subTopicService.getSubTopics(topicIds),

    enabled: topicIds.length > 0,
  });