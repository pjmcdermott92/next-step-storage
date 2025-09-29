import { z } from 'zod';

export const authWithCredentialsSchema = z.object({
    email: z.email('Valid email address is required'),
    password: z.string().min(1, 'Password is required'),
});
