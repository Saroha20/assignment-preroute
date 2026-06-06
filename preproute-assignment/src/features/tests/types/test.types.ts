export type TestStatus =
  | 'draft'
  | 'live'
  | 'scheduled'
  | 'expired'
  | 'unpublished';

export type TestType =
  | 'chapterwise'
  | 'mock'
  | 'pyq';

export type DifficultyLevel =
  | 'easy'
  | 'medium'
  | 'hard';

export interface Test {
  id: string;

  name: string;

  type: TestType;

  subject: string;

  topics: string[];

  sub_topics: string[];

  questions: string[] | null;

  correct_marks: number;

  wrong_marks: number;

  unattempt_marks: number;

  difficulty: DifficultyLevel;

  total_marks: number;

  total_time: number;

  total_questions: number;

  status: TestStatus;

  created_at: string;

  updated_at: string | null;
}

export interface GetTestsResponse {
  status: string;
  message: string;
  data: Test[];
}

export interface GetTestResponse {
  status: string;
  message: string;
  data: Test;
}

export interface CreateTestPayload {
  name: string;

  type: TestType;

  subject: string;

  topics: string[];

  sub_topics: string[];

  correct_marks: number;

  wrong_marks: number;

  unattempt_marks: number;

  difficulty: DifficultyLevel;

  total_time: number;

  total_marks: number;

  total_questions: number;

  status: TestStatus;
}

export interface CreateTestResponse {
  status: string;
  message: string;
  data: Test;
}