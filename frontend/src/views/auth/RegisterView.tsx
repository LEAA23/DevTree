import { Link } from "react-router-dom";
import {useForm} from "react-hook-form"
import ErrorMessage from "../../components/ErrorMessage";
import type { RegisterForm } from "../../types";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import api from "../../lib/axios";

const RegisterView = () => {

  const initialValues = {
    name: "",
    handle: "",
    email: "",
    password: "",
    password_confirmation: ""
  }

  const { register,reset, handleSubmit, watch, formState: { errors }  } = useForm<RegisterForm>( { defaultValues: initialValues } );
  
  const password = watch("password")

  const handleCreateAccount =  async(formData: RegisterForm) => {
    try {
      const message = await api.post("/auth/register", formData);
      toast.success(message.data);
      reset();
      
    } catch (error) {
      if(isAxiosError(error) && error.response) {
        toast.error( error.response.data.error )
      }
    }
  }

  return (
    <>
      <h1 className="text-4xl font-bold text-white mt-5">Crear Cuenta</h1>

      <form 
        onSubmit={handleSubmit(handleCreateAccount)}
        className="bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
      >
        <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="name" className="text-2xl text-slate-500">Nombre</label>
            <input
              id="name"
              type="text"
              placeholder="Tu Nombre"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
              {...register("name", {
                required: "El nombre es obligatorio"
              })}
            />
            {errors.name && (
              <ErrorMessage>{errors.name.message}</ErrorMessage>
            )}
        </div>
        <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="email" className="text-2xl text-slate-500">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="Email de Registro"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
              {...register("email", {
                required: "El email es obligatorio",
                pattern : {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                  message: "El email no es valido"
                }
              })}
            />
            {errors.email && (
              <ErrorMessage>{errors.email.message}</ErrorMessage>
            )}
        </div>
        <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="handle" className="text-2xl text-slate-500">Handle</label>
            <input
              id="handle"
              type="text"
              placeholder="Nombre de usuario: sin espacios"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
              {...register("handle", {
                required: "El handle es obligatorio"
              })}
            />
            {errors.handle && (
              <ErrorMessage>{errors.handle.message}</ErrorMessage>
            )}
        </div>
        <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="password" className="text-2xl text-slate-500">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Password de Registro"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
              {...register("password", {
                required: "El password es obligatorio",
                minLength:{
                  value: 8,
                  message: "El password debe tener al menos 8 caracteres"
                }
              })}
            />
            {errors.password && (
              <ErrorMessage>{errors.password.message}</ErrorMessage>
            )}
        </div>

        <div className="grid grid-cols-1 space-y-3">
            <label htmlFor="password_confirmation" className="text-2xl text-slate-500">Repetir Password</label>
            <input
              id="password_confirmation"
              type="password"
              placeholder="Repetir Password"
              className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
              {...register("password_confirmation", {
                required: "Escribe otra vez tu password",
                validate: (value) => value === password || "Los passwords no son iguales"
              })}
            />
            {errors.password_confirmation && (
              <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
            )}
        </div>

        <input
          type="submit"
          className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
          value='Crear Cuenta'
        />  
      </form>

      <nav className="mt-10">
          <Link
            className="text-center text-lg text-white block"
            to="/auth/login"
          >&iquest;Ya tienes una cuenta?, Inicia sesión</Link>
      </nav>
    </>
  )
}

export default RegisterView