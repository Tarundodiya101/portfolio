import { z } from 'zod';

export const OWNER_EMAIL = 'tarundodiya101@gmail.com';

export const inquirySchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email.').max(255),
  subject: z.string().trim().min(1, 'Please enter a subject.').max(200),
  message: z.string().trim().min(1, 'Please enter a message.').max(5000),
});
export const canAccessInbox = (roles: string[], email: string | undefined) =>
  email?.trim().toLowerCase() === OWNER_EMAIL && roles.includes('admin');
