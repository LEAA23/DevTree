import z from "zod";


export const RegisterFormSchema = z.object({
    name: z.string(),
    handle: z.string(),
    email: z.string(),
    password: z.string(),
    password_confirmation: z.string()
});

export const LoginFormSchema = z.object({
    email: z.string(),
    password: z.string()
});