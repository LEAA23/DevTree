import { isAxiosError } from "axios";
import api from "../lib/axios";
import { toast } from "react-toastify";

export const getUser = async() => {
    try {
        const { data } = await api("/user");
        return data;
    } catch (error) {
        if( isAxiosError(error) && error.response ) {
            toast.error(error.response.data.error);
        }
    }
}