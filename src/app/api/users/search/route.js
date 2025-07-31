import { withAuth } from '@/middleware/auth';
import { searchUsers } from '@/controllers/userController';

/**
 * GET /api/users/search
 * Search users
 */
export async function GET(request) {
    return withAuth(searchUsers)(request);
} 