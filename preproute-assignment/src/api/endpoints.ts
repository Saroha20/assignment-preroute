/**
 * Centralized API endpoint definitions.
 */

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
  },

  SUBJECTS: {
    LIST: '/subjects',
  },

  TOPICS: {
    BY_SUBJECT: (subjectId: string) =>
      `/topics/subject/${subjectId}`,
  },

  SUB_TOPICS: {
    BY_TOPIC: (topicId: string) =>
      `/sub-topics/topic/${topicId}`,

    MULTI_TOPIC: '/sub-topics/multi-topics',
  },

  TESTS: {
    LIST: '/tests',
    CREATE: '/tests',
    DETAIL: (id: string) => `/tests/${id}`,
    UPDATE: (id: string) => `/tests/${id}`,
    DELETE: (id: string) => `/tests/${id}`,
  },

  QUESTIONS: {
    BULK_CREATE: '/questions/bulk',
    FETCH_BULK: '/questions/fetchBulk',
  },
} as const;