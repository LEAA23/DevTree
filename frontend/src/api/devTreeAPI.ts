import { isAxiosError } from "axios";
import api from "../lib/axios";
import { toast } from "react-toastify";
import { UserSchema } from "../schemas";

export const getUser = async() => {
    try {
        const { data : {user} } = await api("/user");
        const response = UserSchema.safeParse( user );
        if(response.data) {
            return response.data;
        }
    } catch (error) {
        if( isAxiosError(error) && error.response ) {
            toast.error(error.response.data.error);
        }
    }
}