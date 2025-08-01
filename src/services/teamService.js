import { Team, User } from '../models/index.js';
import connectDB from '../config/database.js';

/**
 * Get all teams with populated user data
 */
export async function getAllTeams() {
    await connectDB();

    const teams = await Team.find()
        .populate('lead', 'firstName lastName email')
        .populate('members', 'firstName lastName email')
        .populate('createdBy', 'firstName lastName email')
        .sort({ createdAt: -1 });

    return teams;
}

/**
 * Get team by ID with populated user data
 */
export async function getTeamById(teamId) {
    await connectDB();

    const team = await Team.findById(teamId)
        .populate('lead', 'firstName lastName email')
        .populate('members', 'firstName lastName email')
        .populate('createdBy', 'firstName lastName email');

    if (!team) {
        throw new Error('Team not found');
    }

    return team;
}

/**
 * Create a new team
 */
export async function createTeam(teamData, createdByUserId) {
    try {
        await connectDB();

        // Validate that lead exists
        const lead = await User.findById(teamData.lead);
        if (!lead) {
            throw new Error('Team lead not found');
        }

        // Validate that all members exist
        if (teamData.members && teamData.members.length > 0) {
            const members = await User.find({ _id: { $in: teamData.members } });
            if (members.length !== teamData.members.length) {
                throw new Error('One or more team members not found');
            }
        }

        const team = new Team({
            ...teamData,
            createdBy: createdByUserId
        });

        await team.save();

        // Return populated team
        return await getTeamById(team._id);
    } catch (error) {
        console.error('Error creating team:', error);
        throw error;
    }
}

/**
 * Update team
 */
export async function updateTeam(teamId, updateData) {
    await connectDB();

    const team = await Team.findById(teamId);
    if (!team) {
        throw new Error('Team not found');
    }

    // Validate that lead exists if being updated
    if (updateData.lead) {
        const lead = await User.findById(updateData.lead);
        if (!lead) {
            throw new Error('Team lead not found');
        }
    }

    // Validate that all members exist if being updated
    if (updateData.members && updateData.members.length > 0) {
        const members = await User.find({ _id: { $in: updateData.members } });
        if (members.length !== updateData.members.length) {
            throw new Error('One or more team members not found');
        }
    }

    Object.assign(team, updateData);
    await team.save();

    // Return populated team
    return await getTeamById(team._id);
}

/**
 * Delete team
 */
export async function deleteTeam(teamId) {
    await connectDB();

    const team = await Team.findById(teamId);
    if (!team) {
        throw new Error('Team not found');
    }

    await Team.findByIdAndDelete(teamId);
    return { success: true };
}

/**
 * Add member to team
 */
export async function addMemberToTeam(teamId, memberId) {
    await connectDB();

    const team = await Team.findById(teamId);
    if (!team) {
        throw new Error('Team not found');
    }

    const member = await User.findById(memberId);
    if (!member) {
        throw new Error('User not found');
    }

    if (team.members.includes(memberId)) {
        throw new Error('User is already a member of this team');
    }

    team.members.push(memberId);
    await team.save();

    return await getTeamById(team._id);
}

/**
 * Remove member from team
 */
export async function removeMemberFromTeam(teamId, memberId) {
    await connectDB();

    const team = await Team.findById(teamId);
    if (!team) {
        throw new Error('Team not found');
    }

    if (!team.members.includes(memberId)) {
        throw new Error('User is not a member of this team');
    }

    team.members = team.members.filter(id => id.toString() !== memberId);
    await team.save();

    return await getTeamById(team._id);
}

/**
 * Get team statistics
 */
export async function getTeamStats() {
    await connectDB();

    const totalTeams = await Team.countDocuments();
    const activeTeams = await Team.countDocuments({ status: 'Active' });
    const totalMembers = await User.countDocuments({
        role: 'team',
        isActive: true
    });

    return {
        totalTeams,
        activeTeams,
        totalMembers
    };
}

/**
 * Get all users for team assignment
 */
export async function getUsersForTeamAssignment() {
    try {
        await connectDB();

        const users = await User.find({
            isActive: true,
            role: 'team' // Only team members can be assigned to teams
        })
            .select('firstName lastName email role')
            .sort({ firstName: 1, lastName: 1 });

        return users;
    } catch (error) {
        console.error('Error in getUsersForTeamAssignment:', error);
        throw error;
    }
} 