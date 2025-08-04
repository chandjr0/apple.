import { body } from 'express-validator';

// Create team validation
export const createTeamValidation = [
    body('name')
        .isLength({ min: 1, max: 100 })
        .withMessage('Team name is required and must be between 1 and 100 characters')
        .trim()
        .escape(),

    body('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters')
        .trim()
        .escape(),

    body('lead')
        .isMongoId()
        .withMessage('Valid team lead is required'),

    body('members')
        .optional()
        .isArray()
        .withMessage('Members must be an array'),

    body('members.*')
        .optional()
        .isMongoId()
        .withMessage('Each member must be a valid user ID'),

    body('status')
        .optional()
        .isIn(['Active', 'Inactive', 'Pending'])
        .withMessage('Status must be Active, Inactive, or Pending')
];

// Update team validation
export const updateTeamValidation = [
    body('name')
        .optional()
        .isLength({ min: 1, max: 100 })
        .withMessage('Team name must be between 1 and 100 characters')
        .trim()
        .escape(),

    body('description')
        .optional()
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters')
        .trim()
        .escape(),

    body('lead')
        .optional()
        .isMongoId()
        .withMessage('Team lead must be a valid user ID'),

    body('members')
        .optional()
        .isArray()
        .withMessage('Members must be an array'),

    body('members.*')
        .optional()
        .isMongoId()
        .withMessage('Each member must be a valid user ID'),

    body('status')
        .optional()
        .isIn(['Active', 'Inactive', 'Pending'])
        .withMessage('Status must be Active, Inactive, or Pending')
];

// Add member validation
export const addMemberValidation = [
    body('memberId')
        .isMongoId()
        .withMessage('Valid member ID is required')
];

// Remove member validation
export const removeMemberValidation = [
    body('memberId')
        .isMongoId()
        .withMessage('Valid member ID is required')
]; 