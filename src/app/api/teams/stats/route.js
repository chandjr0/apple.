import { withAuth } from '@/middleware/auth';
import { getTeamStats } from '@/controllers/teamController';

/**
 * GET /api/teams/stats
 * Get team statistics
 */
export const GET = withAuth(async (request) => {
    return getTeamStats(request);
}); 