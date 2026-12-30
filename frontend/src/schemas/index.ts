import z from "zod";

export const UserSchema = z.object({
    _id: z.string(),
    name: z.string(),
    handle: z.string(),
    email: z.string(),
    description: z.string(),
    profileImage: z.string(),
    links: z.string()
});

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

export const UploadImageFormSchema = z.object({
    image: z.string()
});

export const SocialNetworkSchema = z.object({
    id: z.string().or( z.number() ),
    name: z.string(),
    url: z.string(),
    enabled: z.boolean()
});