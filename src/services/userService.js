import { User, Creator, Seller, Team, Owner } from '../models/index.js';

// Create user based on role
export async function createUser(userData) {
    const { role, ...userFields } = userData;

    switch (role) {
        case 'creator':
            return await Creator.create(userFields);
        case 'seller':
            return await Seller.create(userFields);
        case 'team':
            return await Team.create(userFields);
        case 'owner':
            return await Owner.create(userFields);
        default:
            throw new Error('Invalid role');
    }
}

// Create team member (simplified user creation)
export async function createTeamMember(userData) {
    try {
        const connectDB = await import('../config/database.js');
        await connectDB.default();

        // Import User model
        const { User } = await import('../models/index.js');

        // Create team member with role 'team'
        const teamMemberData = {
            ...userData,
            role: 'team',
            isActive: true
        };
        const result = await User.create(teamMemberData);

        // Send welcome email to the new team member
        try {
            const emailService = await import('./emailService.js');

            const welcomeResult = await emailService.default.sendWelcomeEmail({
                email: userData.email,
                firstName: userData.firstName,
                lastName: userData.lastName,
                password: userData.password
            });

            const adminResult = await emailService.default.sendAdminNotification({
                email: userData.email,
                firstName: userData.firstName,
                lastName: userData.lastName
            });
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
            // Don't fail the user creation if email fails
        }

        return result;
    } catch (error) {
        if (error.code === 11000) {
            throw new Error('Email already exists');
        }
        throw error;
    }
}

// Get user by ID (works for all types)
export async function getUserById(userId) {
    return await User.findById(userId);
}

// Get all users of a specific type
export async function getCreators() {
    return await Creator.find({ isActive: true });
}

export async function getSellers() {
    return await Seller.find({ isActive: true });
}

export async function getTeamMembers() {
    try {
        const connectDB = await import('../config/database.js');
        await connectDB.default();

        const { User } = await import('../models/index.js');
        return await User.find({ role: 'team', isActive: true });
    } catch (error) {
        console.error('Error getting team members:', error);
        throw error;
    }
}

// Get team member by ID
export async function getTeamMemberById(memberId) {
    try {
        const connectDB = await import('../config/database.js');
        await connectDB.default();

        const { User } = await import('../models/index.js');
        return await User.findOne({ _id: memberId, role: 'team' });
    } catch (error) {
        if (error.name === 'CastError') {
            throw new Error('Invalid team member ID');
        }
        throw error;
    }
}

// Update team member
export async function updateTeamMember(memberId, updateData) {
    try {
        const connectDB = await import('../config/database.js');
        await connectDB.default();

        const { User } = await import('../models/index.js');
        const updatedMember = await User.findOneAndUpdate(
            { _id: memberId, role: 'team' },
            updateData,
            { new: true }
        );

        if (!updatedMember) {
            throw new Error('Team member not found');
        }

        return updatedMember;
    } catch (error) {
        if (error.name === 'CastError') {
            throw new Error('Invalid team member ID');
        }
        throw error;
    }
}

// Delete team member
export async function deleteTeamMember(memberId) {
    try {
        const connectDB = await import('../config/database.js');
        await connectDB.default();

        const { User } = await import('../models/index.js');
        const deletedMember = await User.findOneAndDelete({ _id: memberId, role: 'team' });

        if (!deletedMember) {
            throw new Error('Team member not found');
        }

        return deletedMember;
    } catch (error) {
        if (error.name === 'CastError') {
            throw new Error('Invalid team member ID');
        }
        throw error;
    }
}

// Get team members statistics
export async function getTeamMembersStats() {
    try {
        const connectDB = await import('../config/database.js');
        await connectDB.default();

        const totalMembers = await User.countDocuments({ role: 'team' });
        const activeMembers = await User.countDocuments({ role: 'team', isActive: true });
        const inactiveMembers = await User.countDocuments({ role: 'team', isActive: false });

        return {
            totalMembers,
            activeMembers,
            inactiveMembers,
        };
    } catch (error) {
        console.error('Error getting team members stats:', error);
        throw error;
    }
}

// Get creators by category
export async function getCreatorsByCategory(category) {
    return await Creator.find({
        isActive: true,
        categories: category
    });
}

// Get sellers by industry
export async function getSellersByIndustry(industry) {
    return await Seller.find({
        isActive: true,
        industry: industry
    });
}

// Get team members by department
export async function getTeamByDepartment(department) {
    return await Team.find({
        isActive: true,
        department: department
    });
}

// Update user (works for all types)
export async function updateUser(userId, updateData) {
    return await User.findByIdAndUpdate(userId, updateData, { new: true });
}

// Delete user
export async function deleteUser(userId) {
    return await User.findByIdAndDelete(userId);
}

// Search users
export async function searchUsers(query, role = null) {
    const searchQuery = {
        $or: [
            { firstName: { $regex: query, $options: 'i' } },
            { lastName: { $regex: query, $options: 'i' } },
            { email: { $regex: query, $options: 'i' } }
        ],
        isActive: true
    };

    if (role) {
        searchQuery.role = role;
    }

    return await User.find(searchQuery);
}

// Export all functions as a service object
export const userService = {
    createUser,
    createTeamMember,
    getUserById,
    getCreators,
    getSellers,
    getTeamMembers,
    getCreatorsByCategory,
    getSellersByIndustry,
    getTeamByDepartment,
    updateUser,
    deleteUser,
    searchUsers,
    getTeamMemberById,
    updateTeamMember,
    deleteTeamMember,
    getTeamMembersStats,
}; 