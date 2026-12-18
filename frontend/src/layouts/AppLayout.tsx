import { Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/devTreeAPI";
import DevTree from "../components/DevTree";

export default function AppLayout() {
    const { data, isError, isLoading } = useQuery({
        queryKey: ["user"],
        queryFn: getUser,
        retry: false
    });

    if(isLoading) return "Cargando...";
    if(isError) {
        return <Navigate to="/auth/login"/>
    }

    if(data) return <DevTree user={ data } />
}
