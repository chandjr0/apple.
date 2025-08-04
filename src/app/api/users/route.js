import { withAuth } from '@/middleware/auth';
import { getUsers } from '@/controllers/userController';

/**
 * GET /api/users
 * Get all users with pagination and filtering
 */
export async function GET(request) {
    return withAuth(getUsers)(request);
} 