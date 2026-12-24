import mongoose, { Schema } from "mongoose";
import { UserI } from "../types";
import { profile } from "node:console";

const userSquema = new Schema({
    name: {
        type: String,
        require: true,
        trim: true,
        lowerCase: true
    },
    handle: {
        type: String,
        require: true,
        trim: true
    },
    email: {
        type: String,
        require: true,
        trim: true,
        unique: true,
        lowerCase: true
    },
    description: {
        type: String,
        trim: true,
        default: ""
    },
    profileImage: {
        type: String,
        default: ""
    },
    password: {
        type: String,
        require: true,
        trim: true
    }
});

const User = mongoose.model<UserI>("User", userSquema);

export default User;