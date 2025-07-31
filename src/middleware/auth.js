import { verifyToken } from '@/config/jwt';
import User from '@/models/User';
import connectDB from '@/config/database';

/**
 * Authentication middleware for Next.js API routes
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with authentication
 */
export const withAuth = (handler) => {
    return async (req, res) => {
        try {
            const token = req.headers.authorization?.replace('Bearer ', '');

            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: 'Access denied. No token provided.'
                });
            }

            const decoded = verifyToken(token);
            await connectDB();

            const user = await User.findById(decoded.userId).select('-password');

            if (!user || !user.isActive) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid token or user not found.'
                });
            }

            req.user = user;
            return handler(req, res);
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: 'Invalid token.'
            });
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
    return withAuth(async (req, res) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Insufficient permissions.'
            });
        }

        return handler(req, res);
    });
};

/**
 * Permission-based access control middleware
 * @param {string} permission - Required permission
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with permission check
 */
export const withPermission = (permission, handler) => {
    return withAuth(async (req, res) => {
        if (!req.user.hasPermission(permission)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Insufficient permissions.'
            });
        }

        return handler(req, res);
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
    return withAuth(async (req, res) => {
        if (!req.user.canAccess(resource, action)) {
            return res.status(403).json({
                success: false,
                message: 'Access denied. Insufficient permissions for this resource.'
            });
        }

        return handler(req, res);
    });
};

/**
 * Optional authentication middleware (doesn't fail if no token)
 * @param {Function} handler - API route handler
 * @returns {Function} Wrapped handler with optional auth
 */
export const withOptionalAuth = (handler) => {
    return async (req, res) => {
        try {
            const token = req.headers.authorization?.replace('Bearer ', '');

            if (token) {
                const decoded = verifyToken(token);
                await connectDB();

                const user = await User.findById(decoded.userId).select('-password');

                if (user && user.isActive) {
                    req.user = user;
                }
            }

            return handler(req, res);
        } catch (error) {
            // Continue without authentication
            return handler(req, res);
        }
    };
}; 