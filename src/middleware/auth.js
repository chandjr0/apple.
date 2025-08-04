import { verifyToken } from '@/config/jwt';
import User from '@/models/User';
import connectDB from '@/config/database';
import { NextResponse } from 'next/server';

/**
 * Authentication middleware for Next.js API routes
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with authentication
 */
export const withAuth = (handler) => {
    return async (request, context) => {
        try {
            const token = request.headers.get('authorization')?.replace('Bearer ', '');

            if (!token) {
                return NextResponse.json({
                    success: false,
                    message: 'Access denied. No token provided.'
                }, { status: 401 });
            }

            const decoded = verifyToken(token);
            await connectDB();

            const user = await User.findById(decoded.userId).select('-password');

            if (!user || !user.isActive) {
                return NextResponse.json({
                    success: false,
                    message: 'Invalid token or user not found.'
                }, { status: 401 });
            }

            request.user = user;
            return handler(request, context);
        } catch (error) {
            return NextResponse.json({
                success: false,
                message: 'Invalid token.'
            }, { status: 401 });
        }
    };
};

/**
 * Role-based access control middleware
 * @param {Array} roles - Allowed roles
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with role check
 */
export const withRole = (roles, handler) => {
    return withAuth(async (request, context) => {
        if (!roles.includes(request.user.role)) {
            return NextResponse.json({
                success: false,
                message: 'Access denied. Insufficient permissions.'
            }, { status: 403 });
        }

        return handler(request, context);
    });
};

/**
 * Permission-based access control middleware
 * @param {string} permission - Required permission
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with permission check
 */
export const withPermission = (permission, handler) => {
    return withAuth(async (request, context) => {
        if (!request.user.hasPermission(permission)) {
            return NextResponse.json({
                success: false,
                message: 'Access denied. Insufficient permissions.'
            }, { status: 403 });
        }

        return handler(request, context);
    });
};

/**
 * Resource access control middleware
 * @param {string} resource - Resource to check access for
 * @param {string} action - Action to perform (read, write, delete)
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with resource access check
 */
export const withResourceAccess = (resource, action = 'read', handler) => {
    return withAuth(async (request, context) => {
        if (!request.user.canAccess(resource, action)) {
            return NextResponse.json({
                success: false,
                message: 'Access denied. Insufficient permissions for this resource.'
            }, { status: 403 });
        }

        return handler(request, context);
    });
};

/**
 * Optional authentication middleware (doesn't fail if no token)
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with optional auth
 */
export const withOptionalAuth = (handler) => {
    return async (request, context) => {
        try {
            const token = request.headers.get('authorization')?.replace('Bearer ', '');

            if (token) {
                const decoded = verifyToken(token);
                await connectDB();

                const user = await User.findById(decoded.userId).select('-password');

                if (user && user.isActive) {
                    request.user = user;
                }
            }

            return handler(request, context);
        } catch (error) {
            // Continue without authentication
            return handler(request, context);
        }
    };
}; 