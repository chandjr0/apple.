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

// Create Seller model using discriminator (with check to prevent re-registration)
let Seller;
try {
    Seller = mongoose.models.Seller || User.discriminator('seller', sellerSchema);
} catch (error) {
    if (error.message.includes('already exists')) {
        Seller = mongoose.models.Seller;
    } else {
        throw error;
    }
}

export default Seller; 