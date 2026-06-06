import { z } from 'zod';

export const testSchema = z.object({
  name: z.string().min(1, 'Test name is required'),

  subject: z.string().min(1, 'Subject is required'),

  type: z.enum([
    'chapterwise',
    'mock',
    'pyq',
  ]),

  topics: z
    .array(z.string())
    .min(1, 'Select at least one topic'),

  sub_topics: z
    .array(z.string())
    .min(1, 'Select at least one sub-topic'),

  difficulty: z.enum([
    'easy',
    'medium',
    'hard',
  ]),

  correct_marks: z.coerce.number(),

  wrong_marks: z.coerce.number(),

  unattempt_marks: z.coerce.number(),

  total_time: z.coerce.number().min(1),

  total_marks: z.coerce.number().min(1),

  total_questions: z.coerce.number().min(1),
});

export type TestFormValues = z.infer<
  typeof testSchema
>;