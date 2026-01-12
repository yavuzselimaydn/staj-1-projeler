import { z } from 'zod';

export const loginSchema = z.object({
  usernameOrEmail: z.string().min(3, { message: 'Please enter your username or email' }).trim(),
  password: z.string().min(8, { message: 'Password must be at least 8 characters' }),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    username: z.string().min(3, { message: 'Username must be at least 3 characters' }).max(32).trim(),
    email: z.string().email({ message: 'Invalid email address' }).trim(),
    password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z.string().min(6, { message: 'Password must be at least 6 characters' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords must match',
  });

export type RegisterSchema = z.infer<typeof registerSchema>;

export const forgotPasswordEmailSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address' }),
});

export type ForgotPasswordEmailSchema = z.infer<typeof forgotPasswordEmailSchema>;

export const forgotPasswordCodeSchema = z.object({
  code: z.string().length(6, { message: 'Verification code must be 6 characters' }).regex(/^\d+$/, {
    message: 'Code must contain only numbers',
  }),
});

export type ForgotPasswordCodeSchema = z.infer<typeof forgotPasswordCodeSchema>;

export const forgotPasswordResetSchema = z
  .object({
    newPassword: z.string().min(8, { message: 'Password must be at least 8 characters' }),
    confirmPassword: z.string().min(8, { message: 'Password must be at least 8 characters' }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword'],
  });

export type ForgotPasswordResetSchema = z.infer<typeof forgotPasswordResetSchema>;
