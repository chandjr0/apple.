import { NextResponse } from 'next/server';
import * as authService from '../services/authService.js';
import { signinValidation } from '../validators/auth.js';
import { validateRequest } from '../middleware/validation.js';

/**
 * Authenticate user login
 * @param {Request} request - Next.js request object
 * @returns {NextResponse} Response with user data and tokens
 */
export async function login(request) {
    try {
        // Validate request body
        const validation = await validateRequest(request, signinValidation);

        if (!validation.isValid) {
            return NextResponse.json({
                success: false,
                message: 'Validation error',
                errors: validation.errors
            }, { status: 400 });
        }

        // Authenticate user (works for all user types: creator, seller, team, owner)
        const result = await authService.loginUser(validation.body.email, validation.body.password);

        return NextResponse.json({
            success: true,
            message: 'Login successful',
            data: {
                user: result.user,
                token: result.tokens.accessToken
            }
        });

    } catch (error) {
        console.error('Login error:', error);

        if (error.message.includes('Invalid') || error.message.includes('deactivated')) {
            return NextResponse.json({
                success: false,
                message: error.message
            }, { status: 401 });
        }

        return NextResponse.json({
            success: false,
            message: 'Internal server error'
        }, { status: 500 });
    }
}

/**
 * Refresh access token
 * @param {Request} request - Next.js request object
 * @returns {NextResponse} Response with new access token
 */
export async function refresh(request) {
    try {
        const body = await request.json();

        if (!body.refreshToken) {
            return NextResponse.json({
                success: false,
                message: 'Refresh token is required'
            }, { status: 400 });
        }

        const result = await authService.refreshToken(body.refreshToken);

        return NextResponse.json({
            success: true,
            message: 'Token refreshed successfully',
            data: {
                accessToken: result.accessToken
            }
        });

    } catch (error) {
        console.error('Token refresh error:', error);

        return NextResponse.json({
            success: false,
            message: 'Invalid refresh token'
        }, { status: 401 });
    }
}

/**
 * Get current user profile
 * @param {Request} request - Next.js request object
 * @returns {NextResponse} Response with user profile
 */
export async function getProfile(request) {
    try {
        // Get user from request (set by auth middleware)
        const user = request.user;

        if (!user) {
            return NextResponse.json({
                success: false,
                message: 'User not found'
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: 'Profile retrieved successfully',
            data: {
                user: user
            }
        });

    } catch (error) {
        console.error('Get profile error:', error);

        return NextResponse.json({
            success: false,
            message: 'Internal server error'
        }, { status: 500 });
    }
}

/**
 * Update user profile
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with updated user profile
 */
export async function updateProfile(request, user) {
    try {
        const body = await request.json();

        // Update profile
        const updatedProfile = await authService.updateUserProfile(user._id, body);

        return NextResponse.json({
            success: true,
            message: 'Profile updated successfully',
            data: {
                user: updatedProfile
            }
        });

    } catch (error) {
        console.error('Update profile error:', error);

        return NextResponse.json({
            success: false,
            message: 'Failed to update profile'
        }, { status: 500 });
    }
}

/**
 * Change user password
 * @param {Request} request - Next.js request object
 * @param {Object} user - Authenticated user object
 * @returns {NextResponse} Response with success message
 */
export async function changePassword(request, user) {
    try {
        const body = await request.json();
        const { currentPassword, newPassword } = body;

        if (!currentPassword || !newPassword) {
            return NextResponse.json({
                success: false,
                message: 'Current password and new password are required'
            }, { status: 400 });
        }

        // Change password
        await authService.changeUserPassword(user._id, currentPassword, newPassword);

        return NextResponse.json({
            success: true,
            message: 'Password changed successfully'
        });

    } catch (error) {
        console.error('Change password error:', error);

        if (error.message.includes('incorrect')) {
            return NextResponse.json({
                success: false,
                message: error.message
            }, { status: 400 });
        }

        return NextResponse.json({
            success: false,
            message: 'Failed to change password'
        }, { status: 500 });
    }
}

/**
 * Logout user (client-side token removal)
 * @param {Request} request - Next.js request object
 * @returns {NextResponse} Response with success message
 */
export async function logout(request) {
    // Note: JWT tokens are stateless, so logout is handled client-side
    // In a more advanced setup, you might want to implement a token blacklist
    return NextResponse.json({
        success: true,
        message: 'Logged out successfully'
    });
} 