import { withAuth } from '@/middleware/auth';
import { changePassword } from '@/controllers/authController';

/**
 * POST /api/auth/change-password
 * Change user password
 */
export async function POST(request) {
    return withAuth(changePassword)(request);
} 