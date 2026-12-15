import type z from "zod";
import { RegisterFormSchema } from "../schemas";


export type RegisterForm = z.infer<typeof RegisterFormSchema>;