import mongoose from "mongoose";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import User from "../models/user.model.js";
import {JWT_EXPIRES_IN, JWT_SECRET} from "../config/env.js";

export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const {name, email, password} = req.body;

        const usersExists = await User.exists({email: email});
        if (usersExists) {
            const error = new Error('User already exists');
            error.status = 409;
            throw error;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUsers = await User.create([{
            name,
            email,
            password: hashedPassword,
        }], {session});
        
        const token = jwt.sign({userId: newUsers[0]._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});
        await session.commitTransaction();
        session.endSession();
        res.status(201).json({
            success: true,
            message: 'User successfully created',
            data: {
                token,
                user: newUsers[0],
            }
        });
    } catch (e) {
        await session.abortTransaction();
        session.endSession();
        next(e);
    }
}

export const signIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email) {
            const error = new Error('Email is required.');
            error.statusCode = 400;
            throw error;
        }

        if (!password) {
            const error = new Error('Password is required.');
            error.statusCode = 400;
            throw error;
        }

        const user = await User.findOne({email: email});

        if (!user) {
            const error = new Error('User does not exist.');
            error.statusCode = 404;
            throw error;
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {
            const error = new Error('Passwords is not correct.');
            error.statusCode = 401;
            throw error;
        }

        const token = jwt.sign({userId: user._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});

        res.status(200).json({"success": true, message: "User Sign In Successfully.", data: {token, user}});

    } catch (error) {
        next(error);
    }
}

export const signOut = (req, res, next) => {

}