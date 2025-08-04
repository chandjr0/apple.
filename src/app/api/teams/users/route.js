import { withAuth } from '@/middleware/auth';
import { getUsersForTeamAssignment } from '@/controllers/teamController';

/**
 * GET /api/teams/users
 * Get users for team assignment
 */
export const GET = withAuth(async (request) => {
    return getUsersForTeamAssignment(request);
}); 