export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  TEST_CREATE: '/tests/create',
  TEST_EDIT: (id: string = ':id') => `/tests/${id}/edit`,
  TEST_QUESTIONS: (id: string = ':id') => `/tests/${id}/questions`,
  TEST_PREVIEW: (id: string = ':id') => `/tests/${id}/preview`,
} as const;