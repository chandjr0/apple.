import { NextResponse } from "next/server";
import { withRole } from "@/middleware/auth";
import { getTeamMembers, createTeamMember } from "@/services/userService";
import { validateRequest } from "@/middleware/validation";
import { createTeamMemberValidation } from "@/validations/teamMemberValidation";

// GET /api/users/team-members - Get all team members
export const GET = withRole(['owner', 'creator', 'seller', 'team'], async (request) => {
    try {
        const result = await getTeamMembers();
        return NextResponse.json({
            success: true,
            data: result,
            message: "Team members retrieved successfully",
        });
    } catch (error) {
        console.error("Error getting team members:", error);
        return NextResponse.json(
            {
                success: false,
                message: "Failed to retrieve team members",
            },
            { status: 500 }
        );
    }
});

// POST /api/users/team-members - Create a new team member (Owner only)
export const POST = withRole(['owner'], async (request) => {
    try {
        // Validate request body
        const validation = await validateRequest(request, createTeamMemberValidation);

        if (!validation.isValid) {
            return NextResponse.json({
                success: false,
                message: 'Validation error',
                errors: validation.errors
            }, { status: 400 });
        }

        const result = await createTeamMember(validation.body);
        return NextResponse.json({
            success: true,
            data: result,
            message: "Team member created successfully",
        });
    } catch (error) {
        console.error("Error creating team member:", error);
        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to create team member",
            },
            { status: 400 }
        );
    }
});