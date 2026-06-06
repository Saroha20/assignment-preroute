import { axiosInstance } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';

import {
  BulkCreateQuestionsPayload,
} from '../types/question.types';

const createQuestions = async (
  payload: BulkCreateQuestionsPayload
) => {
  const response =
    await axiosInstance.post(
      ENDPOINTS.QUESTIONS.BULK_CREATE,
      payload
    );

  return response.data;
};

export const questionService = {
  createQuestions,
};