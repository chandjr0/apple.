import { body } from 'express-validator';

// Validation rules for creating team members
export const createTeamMemberValidation = [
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

    body('phone')
        .optional()
        .matches(/^[\+]?[1-9][\d]{0,15}$/)
        .withMessage('Please enter a valid phone number'),

    body('location')
        .optional()
        .isLength({ max: 100 })
        .withMessage('Location cannot exceed 100 characters')
        .trim()
        .escape(),

    body('isActive')
        .optional()
        .isBoolean()
        .withMessage('isActive must be a boolean value')
];

// Validation rules for updating team members
export const updateTeamMemberValidation = [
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

    body('email')
        .optional()
        .isEmail()
        .withMessage('Please enter a valid email address')
        .normalizeEmail()
        .trim(),

    body('phone')
        .optional()
        .matches(/^[\+]?[1-9][\d]{0,15}$/)
        .withMessage('Please enter a valid phone number'),

    body('location')
        .optional()
        .isLength({ max: 100 })
        .withMessage('Location cannot exceed 100 characters')
        .trim()
        .escape(),

    body('isActive')
        .optional()
        .isBoolean()
        .withMessage('isActive must be a boolean value')
]; 