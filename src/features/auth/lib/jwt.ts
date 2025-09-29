import { env } from '@/data/env/server';
import { SignJWT, jwtVerify, type JWTPayload } from 'jose';

export interface AuthPayload extends JWTPayload {
    userId: string;
}

export async function signJwt(payload: AuthPayload): Promise<string> {
    return await new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('24h')
        .sign(getJwtSecret());
}

export async function verifyJWT(token: string): Promise<AuthPayload | null> {
    try {
        const { payload } = await jwtVerify<AuthPayload>(token, getJwtSecret());
        return payload;
    } catch (err) {
        console.error('JWT Verification failed: ', err);
        return null;
    }
}

function getJwtSecret() {
    const secret = env.JWT_SECRET;

    if (!secret || secret.length < 32) throw new Error('JWT_SECRET not set or too short');

    return new TextEncoder().encode(secret);
}
