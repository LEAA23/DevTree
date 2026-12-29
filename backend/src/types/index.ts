import { Document } from "mongoose";

export interface UserI extends Document {
    name: string;
    handle:string;
    email: string;
    password: string;
    description: string;
    profileImage: string;
    links: string;
}