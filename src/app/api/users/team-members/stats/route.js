import { NextResponse } from "next/server";
import { withRole } from "@/middleware/auth";
import { getTeamMembersStats } from "@/services/userService";

// GET /api/users/team-members/stats - Get team members statistics
export const GET = withRole(['owner', 'creator', 'seller', 'team'], async (request) => {
    try {
        const result = await getTeamMembersStats();
        return NextResponse.json({
            success: true,
            data: result,
            message: "Team members stats retrieved successfully",
        });
    } catch (error) {
        console.error("Error getting team members stats:", error);
        return NextResponse.json(
            {
                success: false,
                message: "Failed to retrieve team members stats",
            },
            { status: 500 }
        );
    }
}); 