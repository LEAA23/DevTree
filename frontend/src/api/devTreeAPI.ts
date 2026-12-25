import { isAxiosError } from "axios";
import api from "../lib/axios";
import { UploadImageFormSchema, UserSchema } from "../schemas";
import type { UpdateUserForm } from "../types";

export const getUser = async() => {
    try {
        const { data : {user} } = await api("/user");
        const response = UserSchema.safeParse( user );
        if(response.data) {
            return response.data;
        }
    } catch (error) {
        if( isAxiosError(error) && error.response ) {
            throw new Error( error.response.data.error );
        }
    }
}

export const updateUser = async( formData: UpdateUserForm ) => {
    try {
        const { data } = await api.patch<string>("/user", formData );
        return data;
    } catch (error) {
        if( isAxiosError(error) && error.response ) {
            throw new Error( error.response.data.error );
        }
    }
}

export const uploadImage = async( formData: FormData) => {
    try {
        const { data } = await api.post("/user/image", formData );
        const response = UploadImageFormSchema.safeParse( data );
        if( response.data ) {
            return response.data;
        }
    } catch (error) {
        if( isAxiosError(error) && error.response ) {
            throw new Error( error.response.data.error );
        }
    }
}