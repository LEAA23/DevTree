import type z from "zod";
import { LoginFormSchema, RegisterFormSchema, UserSchema } from "../schemas";

export type User = z.infer<typeof UserSchema>;
export type RegisterForm = z.infer<typeof RegisterFormSchema>;
export type LoginForm = z.infer< typeof LoginFormSchema >;
export type UpdateUserForm = Pick<User, "handle" | "description">;