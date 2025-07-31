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
    return await Team.find({ isActive: true });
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