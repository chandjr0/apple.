import { NextResponse } from 'next/server';
import { validationResult } from 'express-validator';

/**
 * Middleware to handle Express Validator in Next.js API routes
 * @param {Array} validationRules - Array of Express Validator rules
 * @returns {Function} Middleware function
 */
export const withValidation = (validationRules) => {
    return async (request) => {
        try {
            const body = await request.json();

            // Create a mock request object for Express Validator
            const mockReq = { body };

            // Run all validation rules
            for (const rule of validationRules) {
                await rule.run(mockReq);
            }

            // Check for validation errors
            const errors = validationResult(mockReq);

            if (!errors.isEmpty()) {
                const errorMessages = {};

                errors.array().forEach(error => {
                    if (!errorMessages[error.path]) {
                        errorMessages[error.path] = [];
                    }
                    errorMessages[error.path].push(error.msg);
                });

                return NextResponse.json({
                    success: false,
                    message: 'Validation error',
                    errors: errorMessages
                }, { status: 400 });
            }

            // Add validated body to request for the handler
            request.validatedBody = body;

            // Continue to the actual handler
            return null;

        } catch (error) {
            console.error('Validation middleware error:', error);

            return NextResponse.json({
                success: false,
                message: 'Invalid request body'
            }, { status: 400 });
        }
    };
};

/**
 * Helper function to validate request body
 * @param {Request} request - Next.js request object
 * @param {Array} validationRules - Array of Express Validator rules
 * @returns {Object} Validation result
 */
export const validateRequest = async (request, validationRules) => {
    try {
        const body = await request.json();

        // Create a mock request object for Express Validator
        const mockReq = { body };

        // Run all validation rules
        for (const rule of validationRules) {
            await rule.run(mockReq);
        }

        // Check for validation errors
        const errors = validationResult(mockReq);

        if (!errors.isEmpty()) {
            const errorMessages = {};

            errors.array().forEach(error => {
                if (!errorMessages[error.path]) {
                    errorMessages[error.path] = [];
                }
                errorMessages[error.path].push(error.msg);
            });

            return {
                isValid: false,
                errors: errorMessages,
                body: null
            };
        }

        return {
            isValid: true,
            errors: {},
            body: body
        };

    } catch (error) {
        console.error('Validation error:', error);

        return {
            isValid: false,
            errors: { general: ['Invalid request body'] },
            body: null
        };
    }
}; 