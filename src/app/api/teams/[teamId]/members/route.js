import { withAuth } from '@/middleware/auth';
import { addMemberToTeam, removeMemberFromTeam } from '@/controllers/teamController';

/**
 * POST /api/teams/[teamId]/members
 * Add member to team
 */
export const POST = withAuth(async (request, { params }) => {
    return addMemberToTeam(request, { params });
});

/**
 * DELETE /api/teams/[teamId]/members
 * Remove member from team
 */
export const DELETE = withAuth(async (request, { params }) => {
    return removeMemberFromTeam(request, { params });
}); 