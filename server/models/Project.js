import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String
    },
    labels: {
        type: String
    },
    category: {
        type: String
    },
    avatarUrl: {
        type: String,
        default: 'default-avatar.jpg'  
    },
    budget: {
        type: String,
        required: true,
    },
    estimates: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['Not Started', 'In Progress', 'Completed'],
        default: 'Not Started',
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client',
    },
});

export default mongoose.model('Project', ProjectSchema);