export const testKeys = {
  all: ['tests'] as const,

  detail: (id: string) =>
    ['tests', id] as const,

  questions: (id: string) =>
    ['tests', id, 'questions'] as const,
};