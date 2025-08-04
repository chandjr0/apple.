import { NextResponse } from 'next/server';
import * as userService from '@/services/userService';
import { apiResponse } from '@/utils/apiResponse';

/**
 * Get all users with pagination and filtering
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with users and pagination
 */
export async function getUsers(request, user) {
    try {
        // Check permissions
        if (user.role !== 'owner' && !user.hasPermission('manage_users')) {
            return apiResponse.forbidden();
        }

        const { searchParams } = new URL(request.url);
        const options = {
            page: parseInt(searchParams.get('page')) || 1,
            limit: parseInt(searchParams.get('limit')) || 10,
            role: searchParams.get('role'),
            search: searchParams.get('search')
        };

        const result = await userService.getUsers(options);

        return apiResponse.success(result);

    } catch (error) {
        console.error('Get users error:', error);
        return apiResponse.error('Failed to get users');
    }
}

/**
 * Get user by ID
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with user data
 */
export async function getUserById(request, user) {
    try {
        const userId = request.url.split('/').pop();

        // Users can only access their own profile unless they have manage_users permission
        if (user._id.toString() !== userId &&
            user.role !== 'owner' &&
            !user.hasPermission('manage_users')) {
            return apiResponse.forbidden();
        }

        const userData = await userService.getUserById(userId);

        return apiResponse.success({ user: userData });

    } catch (error) {
        console.error('Get user error:', error);

        if (error.message === 'User not found') {
            return apiResponse.notFound('User not found');
        }

        return apiResponse.error('Failed to get user');
    }
}

/**
 * Update user by ID
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with updated user data
 */
export async function updateUser(request, user) {
    try {
        const userId = request.url.split('/').pop();
        const body = await request.json();

        // Users can only update their own profile unless they have manage_users permission
        if (user._id.toString() !== userId &&
            user.role !== 'owner' &&
            !user.hasPermission('manage_users')) {
            return apiResponse.forbidden();
        }

        const updatedUser = await userService.updateUser(userId, body);

        return apiResponse.success(
            { user: updatedUser },
            'User updated successfully'
        );

    } catch (error) {
        console.error('Update user error:', error);

        if (error.message === 'User not found') {
            return apiResponse.notFound('User not found');
        }

        return apiResponse.error('Failed to update user');
    }
}

/**
 * Delete user by ID
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with success message
 */
export async function deleteUser(request, user) {
    try {
        const userId = request.url.split('/').pop();

        // Only owners and users with manage_users permission can delete users
        if (user.role !== 'owner' && !user.hasPermission('manage_users')) {
            return apiResponse.forbidden();
        }

        // Users cannot delete themselves
        if (user._id.toString() === userId) {
            return apiResponse.error('Cannot delete your own account', 400);
        }

        await userService.deleteUser(userId);

        return apiResponse.success(null, 'User deleted successfully');

    } catch (error) {
        console.error('Delete user error:', error);

        if (error.message === 'User not found') {
            return apiResponse.notFound('User not found');
        }

        if (error.message === 'Cannot delete owner user') {
            return apiResponse.error('Cannot delete owner user', 400);
        }

        return apiResponse.error('Failed to delete user');
    }
}

/**
 * Get users by role
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with users by role
 */
export async function getUsersByRole(request, user) {
    try {
        // Check permissions
        if (user.role !== 'owner' && !user.hasPermission('manage_users')) {
            return apiResponse.forbidden();
        }

        const { searchParams } = new URL(request.url);
        const role = searchParams.get('role');

        if (!role) {
            return apiResponse.error('Role parameter is required', 400);
        }

        const users = await userService.getUsersByRole(role);

        return apiResponse.success({ users });

    } catch (error) {
        console.error('Get users by role error:', error);
        return apiResponse.error('Failed to get users by role');
    }
}

/**
 * Get user statistics
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with user statistics
 */
export async function getUserStats(request, user) {
    try {
        // Check permissions
        if (user.role !== 'owner' && !user.hasPermission('manage_users')) {
            return apiResponse.forbidden();
        }

        const stats = await userService.getUserStats();

        return apiResponse.success({ stats });

    } catch (error) {
        console.error('Get user stats error:', error);
        return apiResponse.error('Failed to get user statistics');
    }
}

/**
 * Search users
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with search results
 */
export async function searchUsers(request, user) {
    try {
        // Check permissions
        if (user.role !== 'owner' && !user.hasPermission('manage_users')) {
            return apiResponse.forbidden();
        }

        const { searchParams } = new URL(request.url);
        const query = searchParams.get('q');
        const limit = parseInt(searchParams.get('limit')) || 10;

        if (!query) {
            return apiResponse.error('Search query is required', 400);
        }

        const users = await userService.searchUsers(query, limit);

        return apiResponse.success({ users });

    } catch (error) {
        console.error('Search users error:', error);
        return apiResponse.error('Failed to search users');
    }
} 