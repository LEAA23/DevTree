import { Outlet } from "react-router-dom"
import { ToastContainer } from "react-toastify";
import "react-toastify/ReactToastify.css"

const AuthLayout = () => {
  return (
    <>
        <div
            className="bg-slate-800 min-h-screen"
        >
            <div className="max-w-lg mx-auto pt-10 px-5">
                <img src="/logo.svg" alt="Logotipo devtree" />
                <Outlet/>
            </div>
        </div>

        <ToastContainer/>
    </>
  )
}

export default AuthLayout