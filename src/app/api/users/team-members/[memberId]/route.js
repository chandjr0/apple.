import { NextResponse } from "next/server";
import { withRole } from "@/middleware/auth";
import { getTeamMemberById, updateTeamMember, deleteTeamMember } from "@/services/userService";
import { validateRequest } from "@/middleware/validation";
import { updateTeamMemberValidation } from "@/validations/teamMemberValidation";

// GET /api/users/team-members/[memberId] - Get a specific team member
export const GET = withRole(['owner', 'creator', 'seller', 'team'], async (request, { params }) => {
    try {
        const { memberId } = await params;
        const result = await getTeamMemberById(memberId);

        if (!result) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Team member not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: result,
            message: "Team member retrieved successfully",
        });
    } catch (error) {
        console.error("Error getting team member:", error);
        return NextResponse.json(
            {
                success: false,
                message: "Failed to retrieve team member",
            },
            { status: 500 }
        );
    }
});

// PUT /api/users/team-members/[memberId] - Update a team member (Owner only)
export const PUT = withRole(['owner'], async (request, { params }) => {
    try {
        // Validate request body
        const validation = await validateRequest(request, updateTeamMemberValidation);

        if (!validation.isValid) {
            return NextResponse.json({
                success: false,
                message: 'Validation error',
                errors: validation.errors
            }, { status: 400 });
        }

        const { memberId } = await params;
        const result = await updateTeamMember(memberId, validation.body);
        return NextResponse.json({
            success: true,
            data: result,
            message: "Team member updated successfully",
        });
    } catch (error) {
        console.error("Error updating team member:", error);

        // Handle specific error cases
        if (error.message === 'Team member not found') {
            return NextResponse.json(
                {
                    success: false,
                    message: "Team member not found",
                },
                { status: 404 }
            );
        }

        if (error.message === 'Invalid team member ID') {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid team member ID",
                },
                { status: 400 }
            );
        }

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to update team member",
            },
            { status: 500 }
        );
    }
});

// DELETE /api/users/team-members/[memberId] - Delete a team member (Owner only)
export const DELETE = withRole(['owner'], async (request, { params }) => {
    try {
        const { memberId } = await params;
        const result = await deleteTeamMember(memberId);
        return NextResponse.json({
            success: true,
            data: result,
            message: "Team member deleted successfully",
        });
    } catch (error) {
        console.error("Error deleting team member:", error);

        // Handle specific error cases
        if (error.message === 'Team member not found') {
            return NextResponse.json(
                {
                    success: false,
                    message: "Team member not found",
                },
                { status: 404 }
            );
        }

        if (error.message === 'Invalid team member ID') {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid team member ID",
                },
                { status: 400 }
            );
        }

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to delete team member",
            },
            { status: 500 }
        );
    }
}); 