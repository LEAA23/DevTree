import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout";
import AppLayout from "./layouts/AppLayout";

//AUTH ROUTES
const LoginPage= lazy(() => import("./views/auth/LoginView"));
const RegisterPage = lazy(() => import("./views/auth/RegisterView"));

//ADMIN ROUTES
const LinkTreePage = lazy(() => import("./views/admin/LinkTreeView"));
const ProfilePage = lazy(() => import("./views/admin/ProfileView"));

//PUBLIC ROUTES
const HandlePage = lazy( () => import("./views/HandleView") );


const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={ <AuthLayout/> }>
                    <Route path="/auth/login" element={ <Suspense fallback="Cargando..."> <LoginPage/> </Suspense> }/>
                    <Route path="/auth/register" element={ <Suspense fallback="cargando...">  <RegisterPage/> </Suspense> } />
                </Route>
                <Route path="/admin" element={ <AppLayout/> }>
                    <Route index element={ <Suspense fallback="Cargando..."> <LinkTreePage/> </Suspense> } />
                    <Route path="profile" element={ <Suspense fallback="Cragado..."> <ProfilePage/> </Suspense> }/>
                </Route>

                <Route path="/:handle" element={<AuthLayout/>}>
                    <Route index element={ <Suspense fallback={"cargando"}> <HandlePage/> </Suspense> } />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default Router;