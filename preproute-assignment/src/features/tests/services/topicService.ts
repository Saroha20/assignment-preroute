import { axiosInstance } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';

import {
  GetTopicsResponse,
  Topic,
} from '../types/topic.types';

const getTopics = async (
  subjectId: string
): Promise<Topic[]> => {
  const response =
    await axiosInstance.get<GetTopicsResponse>(
      ENDPOINTS.TOPICS.BY_SUBJECT(subjectId)
    );

  return response.data.data;
};

export const topicService = {
  getTopics,
};