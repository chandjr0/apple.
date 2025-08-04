import mongoose from 'mongoose';
import User from './User.js';

// Creator Schema
const creatorSchema = new mongoose.Schema({
    bio: {
        type: String,
        maxlength: [500, 'Bio cannot exceed 500 characters']
    },
    socialMedia: {
        instagram: String,
        tiktok: String,
        youtube: String,
        twitter: String
    },
    categories: [{
        type: String,
        enum: ['fashion', 'beauty', 'lifestyle', 'tech', 'food', 'travel', 'fitness', 'education', 'entertainment', 'other']
    }],
    followers: {
        type: Number,
        default: 0
    },
    engagementRate: {
        type: Number,
        default: 0
    }
});

// Add creator-specific methods
creatorSchema.methods.canAccess = function (resource) {
    return ['profile', 'campaigns', 'analytics', 'earnings'].includes(resource);
};

// Create Creator model using discriminator (with check to prevent re-registration)
let Creator;
try {
    Creator = mongoose.models.Creator || User.discriminator('creator', creatorSchema);
} catch (error) {
    if (error.message.includes('already exists')) {
        Creator = mongoose.models.Creator;
    } else {
        throw error;
    }
}

export default Creator; 