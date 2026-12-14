import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout";

//AUTH ROUTES
const LoginPage= lazy(() => import("./views/auth/LoginView"));
const RegisterPage = lazy(() => import("./views/auth/RegisterView"));


const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={ <AuthLayout/> }>
                    <Route path="/auth/login" element={ <Suspense fallback="Cargando..."> <LoginPage/> </Suspense> }/>
                    <Route path="/auth/register" element={ <Suspense fallback="cargando...">  <RegisterPage/> </Suspense> } />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default Router;