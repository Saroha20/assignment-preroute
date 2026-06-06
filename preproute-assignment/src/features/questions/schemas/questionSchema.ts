import { z } from 'zod';

export const questionSchema = z.object({
  question: z.string().min(1),

  option1: z.string().min(1),

  option2: z.string().min(1),

  option3: z.string().min(1),

  option4: z.string().min(1),

  correct_option: z.enum([
    'option1',
    'option2',
    'option3',
    'option4',
  ]),
});

export type QuestionFormValues =
  z.infer<typeof questionSchema>;