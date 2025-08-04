import jwt from 'jsonwebtoken';

// JWT Configuration
export const JWT_CONFIG = {
    SECRET: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
    REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
    ISSUER: 'appledot-studio',
    AUDIENCE: 'appledot-partner-center'
};

/**
 * Generate JWT token
 * @param {Object} payload - Token payload
 * @param {string} expiresIn - Token expiration time
 * @returns {string} JWT token
 */
export const generateToken = (payload, expiresIn = JWT_CONFIG.EXPIRES_IN) => {
    return jwt.sign(payload, JWT_CONFIG.SECRET, {
        expiresIn,
        issuer: JWT_CONFIG.ISSUER,
        audience: JWT_CONFIG.AUDIENCE
    });
};

/**
 * Generate access token for user
 * @param {Object} user - User object
 * @returns {string} Access token
 */
export const generateAccessToken = (user) => {
    return generateToken({
        userId: user._id,
        email: user.email,
        role: user.role,
        type: 'access'
    });
};

/**
 * Generate refresh token for user
 * @param {Object} user - User object
 * @returns {string} Refresh token
 */
export const generateRefreshToken = (user) => {
    return generateToken({
        userId: user._id,
        type: 'refresh'
    }, JWT_CONFIG.REFRESH_EXPIRES_IN);
};

/**
 * Verify JWT token
 * @param {string} token - JWT token to verify
 * @returns {Object} Decoded token payload
 */
export const verifyToken = (token) => {
    try {
        return jwt.verify(token, JWT_CONFIG.SECRET, {
            issuer: JWT_CONFIG.ISSUER,
            audience: JWT_CONFIG.AUDIENCE
        });
    } catch (error) {
        throw new Error('Invalid token');
    }
};

/**
 * Decode JWT token without verification
 * @param {string} token - JWT token to decode
 * @returns {Object} Decoded token payload
 */
export const decodeToken = (token) => {
    try {
        return jwt.decode(token);
    } catch (error) {
        throw new Error('Invalid token format');
    }
}; 