import { withRole } from '@/middleware/auth';
import { getAllTeams, createTeam, getTeamStats, getUsersForTeamAssignment } from '@/controllers/teamController';

/**
 * GET /api/teams
 * Get all teams
 */
export const GET = withRole(['owner'], async (request) => {
    return getAllTeams(request);
});

/**
 * POST /api/teams
 * Create a new team
 */
export const POST = withRole(['owner'], async (request) => {
    return createTeam(request);
}); 