import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { generateAccessToken, generateRefreshToken, JWT_CONFIG } from '../config/jwt.js';
import connectDB from '../config/database.js';
import bcrypt from 'bcryptjs';

/**
 * Authenticate user login
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Object} User data and tokens
 */
export async function loginUser(email, password) {
    await connectDB();

    // Find user by email (works for all user types: creator, seller, team, owner)
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
        throw new Error('Invalid email or password');
    }

    // Check if user is active
    if (!user.isActive) {
        throw new Error('Account is deactivated. Please contact support.');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        throw new Error('Invalid email or password');
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    return {
        user: user.toJSON(),
        tokens: {
            accessToken,
            refreshToken
        }
    };
}

/**
 * Refresh access token
 * @param {string} refreshToken - Refresh token
 * @returns {Object} New access token
 */
export async function refreshToken(refreshToken) {
    try {
        const decoded = jwt.verify(refreshToken, JWT_CONFIG.refreshSecret);

        const user = await User.findById(decoded.userId);

        if (!user || !user.isActive) {
            throw new Error('Invalid refresh token');
        }

        const newAccessToken = generateAccessToken(user);

        return {
            accessToken: newAccessToken
        };
    } catch (error) {
        throw new Error('Invalid refresh token');
    }
}

/**
 * Get user profile by ID
 * @param {string} userId - User ID
 * @returns {Object} User profile data
 */
export async function getUserProfile(userId) {
    await connectDB();

    const user = await User.findById(userId).select('-password');

    if (!user) {
        throw new Error('User not found');
    }

    return user.toJSON();
}

/**
 * Verify user token
 * @param {string} token - JWT token
 * @returns {Object} Decoded token data
 */
export async function verifyToken(token) {
    try {
        const decoded = jwt.verify(token, JWT_CONFIG.accessSecret);

        const user = await User.findById(decoded.userId);

        if (!user || !user.isActive) {
            throw new Error('Invalid token');
        }

        return {
            user: user.toJSON(),
            decoded
        };
    } catch (error) {
        throw new Error('Invalid token');
    }
} 