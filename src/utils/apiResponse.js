import { NextResponse } from 'next/server';

/**
 * API Response Utilities
 * Provides consistent response formatting across all API endpoints
 */
export const apiResponse = {
    /**
     * Success response
     * @param {any} data - Response data
     * @param {string} message - Success message
     * @param {number} status - HTTP status code
     * @returns {NextResponse} Formatted success response
     */
    success: (data = null, message = 'Success', status = 200) => {
        const response = {
            success: true,
            message
        };

        if (data !== null) {
            response.data = data;
        }

        return NextResponse.json(response, { status });
    },

    /**
     * Error response
     * @param {string} message - Error message
     * @param {number} status - HTTP status code
     * @param {any} errors - Additional error details
     * @returns {NextResponse} Formatted error response
     */
    error: (message = 'An error occurred', status = 500, errors = null) => {
        const response = {
            success: false,
            message
        };

        if (errors) {
            response.errors = errors;
        }

        return NextResponse.json(response, { status });
    },

    /**
     * Validation error response
     * @param {Object} errors - Validation errors
     * @param {string} message - Error message
     * @returns {NextResponse} Formatted validation error response
     */
    validationError: (errors, message = 'Validation failed') => {
        return NextResponse.json({
            success: false,
            message,
            errors
        }, { status: 400 });
    },

    /**
     * Unauthorized response
     * @param {string} message - Error message
     * @returns {NextResponse} Formatted unauthorized response
     */
    unauthorized: (message = 'Access denied. No token provided.') => {
        return NextResponse.json({
            success: false,
            message
        }, { status: 401 });
    },

    /**
     * Forbidden response
     * @param {string} message - Error message
     * @returns {NextResponse} Formatted forbidden response
     */
    forbidden: (message = 'Access denied. Insufficient permissions.') => {
        return NextResponse.json({
            success: false,
            message
        }, { status: 403 });
    },

    /**
     * Not found response
     * @param {string} message - Error message
     * @returns {NextResponse} Formatted not found response
     */
    notFound: (message = 'Resource not found') => {
        return NextResponse.json({
            success: false,
            message
        }, { status: 404 });
    },

    /**
     * Conflict response
     * @param {string} message - Error message
     * @returns {NextResponse} Formatted conflict response
     */
    conflict: (message = 'Resource conflict') => {
        return NextResponse.json({
            success: false,
            message
        }, { status: 409 });
    },

    /**
     * Too many requests response
     * @param {string} message - Error message
     * @returns {NextResponse} Formatted rate limit response
     */
    tooManyRequests: (message = 'Too many requests') => {
        return NextResponse.json({
            success: false,
            message
        }, { status: 429 });
    }
};

/**
 * HTTP Status Codes
 */
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_SERVER_ERROR: 500,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503
};

/**
 * Common Error Messages
 */
export const ERROR_MESSAGES = {
    VALIDATION_FAILED: 'Validation failed',
    UNAUTHORIZED: 'Access denied. No token provided.',
    FORBIDDEN: 'Access denied. Insufficient permissions.',
    NOT_FOUND: 'Resource not found',
    INTERNAL_ERROR: 'Internal server error',
    INVALID_TOKEN: 'Invalid token',
    USER_NOT_FOUND: 'User not found',
    EMAIL_EXISTS: 'User with this email already exists',
    INVALID_CREDENTIALS: 'Invalid email or password',
    ACCOUNT_DEACTIVATED: 'Account is deactivated. Please contact support.',
    INVALID_REFRESH_TOKEN: 'Invalid refresh token',
    PASSWORD_MISMATCH: 'Current password is incorrect'
}; 