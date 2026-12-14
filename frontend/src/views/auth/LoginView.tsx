import { Link } from "react-router-dom";

const LoginView = () => {
  return (
    <>
      <h1 className="text-4xl font-bold text-white mt-5">Inciar Sesión</h1>

      <nav className="mt-10">
          <Link
            className="text-center text-lg text-white block"
            to="/auth/register"
          >No tienes una cuenta?, Crea una aquí</Link>
      </nav>
    </>
  )
}

export default LoginView;