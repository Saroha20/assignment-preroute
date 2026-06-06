import { axiosInstance } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';
import { GetSubjectsResponse, Subject } from '../types/subject.types';

const getSubjects = async (): Promise<Subject[]> => {
  const response =
    await axiosInstance.get<GetSubjectsResponse>(
      ENDPOINTS.SUBJECTS.LIST
    );

  return response.data.data;
};

export const subjectService = {
  getSubjects,
};