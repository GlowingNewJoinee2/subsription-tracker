import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'User Name is required'],
        trim: true,
        minlength: 3,
        maxlength: 20,
    },

    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+@[a-z0-9]+\.[a-z0-9]+$/, 'Please fill a valid email address.'],
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: 8
    }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;