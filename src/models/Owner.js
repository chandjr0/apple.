import mongoose from 'mongoose';
import User from './User.js';

// Owner Schema (minimal, inherits everything from base)
const ownerSchema = new mongoose.Schema({});

// Add owner-specific methods
ownerSchema.methods.canAccess = function (resource) {
    return true; // Owner has access to everything
};

// Create Owner model using discriminator (with check to prevent re-registration)
let Owner;
try {
    Owner = mongoose.models.Owner || User.discriminator('owner', ownerSchema);
} catch (error) {
    if (error.message.includes('already exists')) {
        Owner = mongoose.models.Owner;
    } else {
        throw error;
    }
}

export default Owner; 