import mongoose from 'mongoose';
import User from './User.js';

// TeamMember Schema - empty since User has all necessary fields
const teamMemberSchema = new mongoose.Schema({}, {
    timestamps: true
});

// Create TeamMember model using discriminator (with check to prevent re-registration)
let TeamMember;
try {
    TeamMember = mongoose.models.TeamMember || User.discriminator('team', teamMemberSchema);
} catch (error) {
    if (error.message.includes('already exists')) {
        TeamMember = mongoose.models.TeamMember;
    } else {
        throw error;
    }
}

export default TeamMember; 