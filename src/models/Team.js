import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Team name is required'],
        trim: true,
        maxlength: [100, 'Team name cannot exceed 100 characters']
    },
    description: {
        type: String,
        maxlength: [500, 'Description cannot exceed 500 characters'],
        trim: true
    },
    lead: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Team lead is required']
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    status: {
        type: String,
        enum: ['Active', 'Inactive', 'Pending'],
        default: 'Active'
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

// Indexes for better performance
teamSchema.index({ name: 1 });
teamSchema.index({ status: 1 });
teamSchema.index({ lead: 1 });
teamSchema.index({ createdBy: 1 });

// Virtual for member count
teamSchema.virtual('memberCount').get(function () {
    return this.members.length;
});

// Ensure virtual fields are serialized
teamSchema.set('toJSON', {
    virtuals: true,
    transform: function (doc, ret) {
        return ret;
    }
});

const Team = mongoose.models.Team || mongoose.model('Team', teamSchema);

export default Team; 