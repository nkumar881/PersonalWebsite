import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters long.').max(80),
  email: z.string().trim().email('Enter a valid email address.').max(120),
  subject: z.string().trim().max(120).optional().or(z.literal('')),
  message: z.string().trim().min(10, 'Message must be at least 10 characters long.').max(2000),
});
