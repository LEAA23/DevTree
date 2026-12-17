import type z from "zod";
import { LoginFormSchema, RegisterFormSchema } from "../schemas";


export type RegisterForm = z.infer<typeof RegisterFormSchema>;
export type LoginForm = z.infer< typeof LoginFormSchema >;