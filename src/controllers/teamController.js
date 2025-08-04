import { NextResponse } from 'next/server';
import * as teamService from '../services/teamService.js';
import { createTeamValidation, updateTeamValidation, addMemberValidation, removeMemberValidation } from '../validators/team.js';
import { validateRequest } from '../middleware/validation.js';

/**
 * Get all teams
 */
export async function getAllTeams(request) {
    try {
        const teams = await teamService.getAllTeams();

        return NextResponse.json({
            success: true,
            message: 'Teams retrieved successfully',
            data: teams
        });
    } catch (error) {
        console.error('Get teams error:', error);

        return NextResponse.json({
            success: false,
            message: 'Failed to retrieve teams'
        }, { status: 500 });
    }
}

/**
 * Get team by ID
 */
export async function getTeamById(request, { params }) {
    try {
        const { teamId } = params;
        const team = await teamService.getTeamById(teamId);

        return NextResponse.json({
            success: true,
            message: 'Team retrieved successfully',
            data: team
        });
    } catch (error) {
        console.error('Get team error:', error);

        if (error.message === 'Team not found') {
            return NextResponse.json({
                success: false,
                message: 'Team not found'
            }, { status: 404 });
        }

        return NextResponse.json({
            success: false,
            message: 'Failed to retrieve team'
        }, { status: 500 });
    }
}

/**
 * Create new team
 */
export async function createTeam(request) {
    try {
        // Validate request body
        const validation = await validateRequest(request, createTeamValidation);

        if (!validation.isValid) {
            return NextResponse.json({
                success: false,
                message: 'Validation error',
                errors: validation.errors
            }, { status: 400 });
        }

        // Get user from request (set by auth middleware)
        const user = request.user;
        if (!user) {
            return NextResponse.json({
                success: false,
                message: 'Authentication required'
            }, { status: 401 });
        }

        const team = await teamService.createTeam(validation.body, user._id);

        return NextResponse.json({
            success: true,
            message: 'Team created successfully',
            data: team
        }, { status: 201 });
    } catch (error) {
        console.error('Create team error:', error);

        if (error.message.includes('not found')) {
            return NextResponse.json({
                success: false,
                message: error.message
            }, { status: 404 });
        }

        return NextResponse.json({
            success: false,
            message: 'Failed to create team'
        }, { status: 500 });
    }
}

/**
 * Update team
 */
export async function updateTeam(request, { params }) {
    try {
        const { teamId } = params;

        // Validate request body
        const validation = await validateRequest(request, updateTeamValidation);

        if (!validation.isValid) {
            return NextResponse.json({
                success: false,
                message: 'Validation error',
                errors: validation.errors
            }, { status: 400 });
        }

        const team = await teamService.updateTeam(teamId, validation.body);

        return NextResponse.json({
            success: true,
            message: 'Team updated successfully',
            data: team
        });
    } catch (error) {
        console.error('Update team error:', error);

        if (error.message === 'Team not found') {
            return NextResponse.json({
                success: false,
                message: 'Team not found'
            }, { status: 404 });
        }

        if (error.message.includes('not found')) {
            return NextResponse.json({
                success: false,
                message: error.message
            }, { status: 404 });
        }

        return NextResponse.json({
            success: false,
            message: 'Failed to update team'
        }, { status: 500 });
    }
}

/**
 * Delete team
 */
export async function deleteTeam(request, { params }) {
    try {
        const { teamId } = params;

        await teamService.deleteTeam(teamId);

        return NextResponse.json({
            success: true,
            message: 'Team deleted successfully'
        });
    } catch (error) {
        console.error('Delete team error:', error);

        if (error.message === 'Team not found') {
            return NextResponse.json({
                success: false,
                message: 'Team not found'
            }, { status: 404 });
        }

        return NextResponse.json({
            success: false,
            message: 'Failed to delete team'
        }, { status: 500 });
    }
}

/**
 * Add member to team
 */
export async function addMemberToTeam(request, { params }) {
    try {
        const { teamId } = params;

        // Validate request body
        const validation = await validateRequest(request, addMemberValidation);

        if (!validation.isValid) {
            return NextResponse.json({
                success: false,
                message: 'Validation error',
                errors: validation.errors
            }, { status: 400 });
        }

        const team = await teamService.addMemberToTeam(teamId, validation.body.memberId);

        return NextResponse.json({
            success: true,
            message: 'Member added to team successfully',
            data: team
        });
    } catch (error) {
        console.error('Add member error:', error);

        if (error.message === 'Team not found' || error.message === 'User not found') {
            return NextResponse.json({
                success: false,
                message: error.message
            }, { status: 404 });
        }

        if (error.message.includes('already a member')) {
            return NextResponse.json({
                success: false,
                message: error.message
            }, { status: 400 });
        }

        return NextResponse.json({
            success: false,
            message: 'Failed to add member to team'
        }, { status: 500 });
    }
}

/**
 * Remove member from team
 */
export async function removeMemberFromTeam(request, { params }) {
    try {
        const { teamId } = params;

        // Validate request body
        const validation = await validateRequest(request, removeMemberValidation);

        if (!validation.isValid) {
            return NextResponse.json({
                success: false,
                message: 'Validation error',
                errors: validation.errors
            }, { status: 400 });
        }

        const team = await teamService.removeMemberFromTeam(teamId, validation.body.memberId);

        return NextResponse.json({
            success: true,
            message: 'Member removed from team successfully',
            data: team
        });
    } catch (error) {
        console.error('Remove member error:', error);

        if (error.message === 'Team not found' || error.message === 'User not found') {
            return NextResponse.json({
                success: false,
                message: error.message
            }, { status: 404 });
        }

        if (error.message.includes('not a member')) {
            return NextResponse.json({
                success: false,
                message: error.message
            }, { status: 400 });
        }

        return NextResponse.json({
            success: false,
            message: 'Failed to remove member from team'
        }, { status: 500 });
    }
}

/**
 * Get team statistics
 */
export async function getTeamStats(request) {
    try {
        const stats = await teamService.getTeamStats();

        return NextResponse.json({
            success: true,
            message: 'Team statistics retrieved successfully',
            data: stats
        });
    } catch (error) {
        console.error('Get team stats error:', error);

        return NextResponse.json({
            success: false,
            message: 'Failed to retrieve team statistics'
        }, { status: 500 });
    }
}

/**
 * Get users for team assignment
 */
export async function getUsersForTeamAssignment(request) {
    try {
        const users = await teamService.getUsersForTeamAssignment();

        return NextResponse.json({
            success: true,
            message: 'Users retrieved successfully',
            data: users
        });
    } catch (error) {
        console.error('Get users for team assignment error:', error);

        return NextResponse.json({
            success: false,
            message: 'Failed to retrieve users'
        }, { status: 500 });
    }
} 