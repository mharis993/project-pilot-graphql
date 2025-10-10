import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    title: {
        type: String,
    },
    location: {
        type: String,
    },
    bio: {
        type: String,
    },
    git: {
        type: String,
    },
    avatarUrl: {
        type: String,
        default: 'default-user.jpg'
    },
});

export default mongoose.model('User', UserSchema);