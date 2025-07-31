import mongoose from 'mongoose';
import User from './User.js';

// Team Schema
const teamSchema = new mongoose.Schema({
    department: {
        type: String,
        required: [true, 'Department is required for team members'],
        enum: ['management', 'operations', 'support', 'marketing', 'sales', 'technical']
    },
    permissions: [{
        type: String,
        enum: ['manage_creators', 'manage_campaigns', 'view_analytics', 'manage_users', 'manage_finance', 'manage_content']
    }]
});

// Add team-specific methods
teamSchema.methods.canAccess = function (resource) {
    const permissionMap = {
        'creators': 'manage_creators',
        'campaigns': 'manage_campaigns',
        'analytics': 'view_analytics',
        'users': 'manage_users',
        'finance': 'manage_finance',
        'content': 'manage_content'
    };
    return this.permissions && this.permissions.includes(permissionMap[resource]);
};

// Create Team model using discriminator
const Team = User.discriminator('team', teamSchema);

export default Team; 