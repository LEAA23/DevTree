import { Link } from "react-router-dom";

const LoginView = () => {
  return (
    <>
        <nav>
            <Link
                to="/auth/register"
            >No tienes una cuenta?, Crea una aquí</Link>
        </nav>
    </>
  )
}

export default LoginView;