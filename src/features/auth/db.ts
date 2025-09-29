import { db } from '@/db';

export async function getUserWithPassword(email: string) {
    return await db.user.findUnique({
        where: { email: email.toLowerCase() },
        include: {
            accounts: {
                where: { provider: 'credentials' },
                select: { passwordHash: true },
            },
        },
    });
}
