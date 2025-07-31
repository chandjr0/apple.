import mongoose from 'mongoose';
import User from './User.js';

// Seller Schema
const sellerSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: [true, 'Company name is required for sellers']
    },
    industry: {
        type: String,
        required: [true, 'Industry is required for sellers'],
        enum: ['fashion', 'beauty', 'tech', 'food', 'health', 'education', 'entertainment', 'other']
    },
    website: String,
    businessSize: {
        type: String,
        enum: ['startup', 'small', 'medium', 'large', 'enterprise']
    }
});

// Add seller-specific methods
sellerSchema.methods.canAccess = function (resource) {
    return ['profile', 'campaigns', 'analytics', 'creators'].includes(resource);
};

// Create Seller model using discriminator
const Seller = User.discriminator('seller', sellerSchema);

export default Seller; 