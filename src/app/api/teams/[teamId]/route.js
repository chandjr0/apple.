import { withRole } from '@/middleware/auth';
import { getTeamById, updateTeam, deleteTeam } from '@/controllers/teamController';

/**
 * GET /api/teams/[teamId]
 * Get team by ID
 */
export const GET = withRole(['owner'], async (request, { params }) => {
    return getTeamById(request, { params });
});

/**
 * PUT /api/teams/[teamId]
 * Update team
 */
export const PUT = withRole(['owner'], async (request, { params }) => {
    return updateTeam(request, { params });
});

/**
 * DELETE /api/teams/[teamId]
 * Delete team
 */
export const DELETE = withRole(['owner'], async (request, { params }) => {
    return deleteTeam(request, { params });
}); 