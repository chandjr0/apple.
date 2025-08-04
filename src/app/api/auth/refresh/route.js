import { refreshToken } from '@/controllers/authController';

/**
 * POST /api/auth/refresh
 * Refresh access token using refresh token
 */
export async function POST(request) {
    return refreshToken(request);
} 