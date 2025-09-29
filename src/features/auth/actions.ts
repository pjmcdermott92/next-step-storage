'use server';
import { env } from '@/data/env/server';
import { db } from '@/db';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import z from 'zod';
import { getUserWithPassword } from './db';
import { signJwt, verifyJWT } from './lib/jwt';
import { authWithCredentialsSchema } from './lib/schemas';

type CredentialsDataType = z.infer<typeof authWithCredentialsSchema>;

const INVALID_CREDENTIALS_ERROR = { error: true, message: 'Invalid credentials' };

export async function authenticateUserWithCredentials(unsafeCredentials: CredentialsDataType) {
    const cookieStore = await cookies();
    const { success, data } = authWithCredentialsSchema.safeParse(unsafeCredentials);

    if (success == false) return INVALID_CREDENTIALS_ERROR;

    const user = await getUserWithPassword(data.email.toLowerCase());
    if (!user) return INVALID_CREDENTIALS_ERROR;
    if (!user.isActive || !user.accounts.length) return { error: true, message: 'Not authorized' };

    const passwordValid = await bcrypt.compare(data.password, user.accounts[0].passwordHash!);
    if (!passwordValid) return INVALID_CREDENTIALS_ERROR;

    const token = await signJwt({ userId: user.id });
    cookieStore.set(env.AUTH_TOKEN_NAME, token, {
        httpOnly: true,
        path: '/',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
        secure: process.env.NODE_ENV == 'production',
    });

    return { success: true };
}

export async function getCurrentUser({ allData }: { allData?: boolean } = {}) {
    const cookieStore = await cookies();
    const token = cookieStore.get(env.AUTH_TOKEN_NAME)?.value;
    if (!token) return undefined;

    const jwtPayload = await verifyJWT(token);
    if (!jwtPayload) return undefined;

    const user = await db.user.findUnique({
        where: { id: jwtPayload.userId },
        select: allData ? undefined : { id: true, isActive: true, role: true },
    });

    if (!user || !user.isActive) return undefined;
    return user;
}

export async function logoutUser() {
    const cookieStore = await cookies();
    cookieStore.delete(env.AUTH_TOKEN_NAME);
    return { success: true };
}
