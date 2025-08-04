import { body, validationResult } from 'express-validator';

/**
 * Authentication validation schemas using Express Validator
 */

// Sign-in validation rules
export const signinValidation = [
    body('email')
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail()
        .trim(),

    body('password')
        .isLength({ min: 1 })
        .withMessage('Password is required')
];

// Sign-up validation rules
export const signupValidation = [
    body('firstName')
        .isLength({ min: 1, max: 50 })
        .withMessage('First name is required and must be between 1 and 50 characters')
        .trim()
        .escape(),

    body('lastName')
        .isLength({ min: 1, max: 50 })
        .withMessage('Last name is required and must be between 1 and 50 characters')
        .trim()
        .escape(),

    body('email')
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail()
        .trim(),

    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .matches(/^(?=.*[a-zA-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one letter and one number'),

    body('role')
        .isIn(['creator', 'seller', 'team', 'owner'])
        .withMessage('Invalid role selected')
];

// Password reset validation
export const passwordResetValidation = [
    body('email')
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail()
        .trim()
];

// New password validation
export const newPasswordValidation = [
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .matches(/^(?=.*[a-zA-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one letter and one number'),

    body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Password confirmation does not match password');
            }
            return true;
        })
];

// Profile update validation
export const profileUpdateValidation = [
    body('firstName')
        .optional()
        .isLength({ min: 1, max: 50 })
        .withMessage('First name must be between 1 and 50 characters')
        .trim()
        .escape(),

    body('lastName')
        .optional()
        .isLength({ min: 1, max: 50 })
        .withMessage('Last name must be between 1 and 50 characters')
        .trim()
        .escape(),

    body('phone')
        .optional()
        .matches(/^[\+]?[1-9][\d]{0,15}$/)
        .withMessage('Please enter a valid phone number'),

    body('location')
        .optional()
        .isLength({ max: 100 })
        .withMessage('Location cannot exceed 100 characters')
        .trim()
        .escape()
];

// Creator profile validation
export const creatorProfileValidation = [
    body('bio')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Bio cannot exceed 500 characters')
        .trim()
        .escape(),

    body('categories')
        .optional()
        .isArray()
        .withMessage('Categories must be an array'),

    body('categories.*')
        .optional()
        .isIn(['fashion', 'beauty', 'lifestyle', 'tech', 'food', 'travel', 'fitness', 'education', 'entertainment', 'other'])
        .withMessage('Invalid category selected'),

    body('socialMedia.instagram')
        .optional()
        .isLength({ max: 100 })
        .withMessage('Instagram handle is too long')
        .trim(),

    body('socialMedia.tiktok')
        .optional()
        .isLength({ max: 100 })
        .withMessage('TikTok handle is too long')
        .trim(),

    body('socialMedia.youtube')
        .optional()
        .isLength({ max: 100 })
        .withMessage('YouTube channel name is too long')
        .trim(),

    body('socialMedia.twitter')
        .optional()
        .isLength({ max: 100 })
        .withMessage('Twitter handle is too long')
        .trim()
];

// Seller profile validation
export const sellerProfileValidation = [
    body('companyName')
        .isLength({ min: 1, max: 100 })
        .withMessage('Company name is required and must be between 1 and 100 characters')
        .trim()
        .escape(),

    body('industry')
        .isIn(['fashion', 'beauty', 'tech', 'food', 'health', 'education', 'entertainment', 'other'])
        .withMessage('Invalid industry selected'),

    body('website')
        .optional()
        .isURL()
        .withMessage('Please enter a valid website URL')
        .trim(),

    body('businessSize')
        .optional()
        .isIn(['startup', 'small', 'medium', 'large', 'enterprise'])
        .withMessage('Invalid business size selected')
];

// Team profile validation
export const teamProfileValidation = [
    body('department')
        .isIn(['management', 'operations', 'support', 'marketing', 'sales', 'technical'])
        .withMessage('Invalid department selected'),

    body('permissions')
        .isArray()
        .withMessage('Permissions must be an array'),

    body('permissions.*')
        .isIn(['manage_creators', 'manage_campaigns', 'view_analytics', 'manage_users', 'manage_finance', 'manage_content'])
        .withMessage('Invalid permission selected')
];

/**
 * Middleware to handle validation results
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
export const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const errorMessages = {};

        errors.array().forEach(error => {
            if (!errorMessages[error.path]) {
                errorMessages[error.path] = [];
            }
            errorMessages[error.path].push(error.msg);
        });

        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: errorMessages
        });
    }

    next();
};

/**
 * Legacy validation function for backward compatibility
 * @param {Object} data - Data to validate
 * @param {Array} validationRules - Express Validator rules
 * @returns {Object} Validation result
 */
export const validate = async (data, validationRules) => {
    // This is a simplified version for backward compatibility
    // In practice, you should use the middleware approach above

    const mockReq = { body: data };
    const mockRes = {
        status: (code) => ({
            json: (data) => ({ statusCode: code, ...data })
        })
    };

    // Run validation rules
    for (const rule of validationRules) {
        await rule.run(mockReq);
    }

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
            errors: errorMessages
        };
    }

    return {
        isValid: true,
        errors: {}
    };
}; 