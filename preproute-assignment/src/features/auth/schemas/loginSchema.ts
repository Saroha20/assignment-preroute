import { z } from 'zod';

export const loginSchema = z.object({
  userId: z
    .string()
    .trim()
    .min(1, 'User ID is required'),

  password: z
    .string()
    .trim()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

/**
 * Derived from the schema — never written manually.
 * Keeps the type and validation rules in sync automatically.
 *
 * Shape: { userId: string; password: string }
 */
export type LoginFormValues = z.infer<typeof loginSchema>;