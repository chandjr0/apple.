import { withAuth } from '@/middleware/auth';
import { getUserById, updateUser, deleteUser } from '@/controllers/userController';

/**
 * GET /api/users/[id]
 * Get user by ID
 */
export async function GET(request) {
    return withAuth(getUserById)(request);
}

/**
 * PUT /api/users/[id]
 * Update user by ID
 */
export async function PUT(request) {
    return withAuth(updateUser)(request);
}

/**
 * DELETE /api/users/[id]
 * Delete user by ID
 */
export async function DELETE(request) {
    return withAuth(deleteUser)(request);
} 