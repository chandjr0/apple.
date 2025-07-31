import mongoose from 'mongoose';
import User from './User.js';

// Owner Schema (minimal, inherits everything from base)
const ownerSchema = new mongoose.Schema({});

// Add owner-specific methods
ownerSchema.methods.canAccess = function (resource) {
    return true; // Owner has access to everything
};

// Create Owner model using discriminator
const Owner = User.discriminator('owner', ownerSchema);

export default Owner; 