import { axiosInstance } from '@/api/axios';
import { ENDPOINTS } from '@/api/endpoints';
import { GetTestsResponse, Test } from '../types/test.types';
import { CreateTestPayload } from '../types/test.types';

/**
 * Fetch all tests
 * GET /tests
 */
const getTests = async (): Promise<Test[]> => {
  const response = await axiosInstance.get<GetTestsResponse>(
    ENDPOINTS.TESTS.LIST
  );

  return response.data.data;
};

/**
 * Fetch single test by ID
 * GET /tests/:id
 */
const getTestById = async (id: string): Promise<Test> => {
  const response = await axiosInstance.get<{
    success: boolean;
    message: string;
    data: Test;
  }>(ENDPOINTS.TESTS.DETAIL(id));

  return response.data.data;
};

/**
 * Delete test
 * Useful for dashboard actions later
 */
const deleteTest = async (id: string): Promise<void> => {
  await axiosInstance.delete(
    ENDPOINTS.TESTS.DELETE(id)
  );
};


const createTest = async (
  payload: CreateTestPayload
) => {
  const response =
    await axiosInstance.post(
      ENDPOINTS.TESTS.CREATE,
      payload
    );

  return response.data;
};

const updateTest = async (
  id: string,
  payload: Partial<CreateTestPayload>
) => {
  const response =
    await axiosInstance.put(
      ENDPOINTS.TESTS.UPDATE(id),
      payload
    );

  return response.data;
};

export const testService = {
  getTests,
  getTestById,
  deleteTest,
  createTest,
  updateTest,
};