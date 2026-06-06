import { axiosInstance } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';

import {
  GetSubTopicsResponse,
  SubTopic,
} from '../types/subTopic.types';

const getSubTopics = async (
  topicIds: string[]
): Promise<SubTopic[]> => {
  const response =
    await axiosInstance.post<GetSubTopicsResponse>(
      ENDPOINTS.SUB_TOPICS.MULTI_TOPIC,
      {
        topicIds,
      }
    );

  return response.data.data;
};

export const subTopicService = {
  getSubTopics,
};