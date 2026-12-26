import type z from "zod";
import { LoginFormSchema, RegisterFormSchema, SocialNetworkSchema, UploadImageFormSchema, UserSchema } from "../schemas";

export type User = z.infer<typeof UserSchema>;
export type RegisterForm = z.infer<typeof RegisterFormSchema>;
export type LoginForm = z.infer< typeof LoginFormSchema >;
export type UpdateUserForm = Pick<User, "handle" | "description">;
export type UploadImageForm = z.infer< typeof UploadImageFormSchema >;

export type SocialNetwork = z.infer< typeof SocialNetworkSchema >;
export type DevTreeLink = Pick<SocialNetwork, "name" | "url" | "enabled">;