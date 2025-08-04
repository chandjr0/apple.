import { withAuth } from '@/middleware/auth';
import { login, getProfile } from '@/controllers/authController';

/**
 * POST /api/auth/signin
 * Authenticate user login
 */
export async function POST(request) {
    return login(request);
}

/**
 * GET /api/auth/signin
 * Get current user profile (requires authentication)
 */
export async function GET(request) {
    return withAuth(getProfile)(request);
} 