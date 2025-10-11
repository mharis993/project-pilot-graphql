import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String
    },
    status: {
        type: String,
        enum: ['Not Started', 'To Do', 'In Progress', 'In Review', 'QA', 'Completed'],
        default: 'Not Started',
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Low',
    },
    loggedHours: {
        type: String,
    },
    estimatedHours: {
        type: String,
    },
    tags: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null
    },
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true,
    },
});

export default mongoose.model('Task', TaskSchema);