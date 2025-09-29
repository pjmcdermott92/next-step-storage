import { z } from 'zod';
import { createEnv } from '@t3-oss/env-nextjs';

export const env = createEnv({
    server: {
        JWT_SECRET: z.string().min(32),
        AUTH_TOKEN_NAME: z.string().min(1),
        SERVER_URL: z.string().min(1),
    },
    emptyStringAsUndefined: true,
    experimental__runtimeEnv: process.env,
});
