import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form";
import ErrorMessage from "../../components/ErrorMessage";
import type { UpdateUserForm, User } from "../../types";
import { toast } from "react-toastify";
import { updateUser, uploadImage } from "../../api/devTreeAPI";


export default function ProfileView() {

    const queryClient = useQueryClient();

    const data = queryClient.getQueryData<User>(["user"])!;

    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: {
        handle: data.handle,
        description: data.description
    }});

    const handleUpdateMutation = useMutation({
        mutationFn: updateUser,
        onError: ( error ) => {
            toast.error( error.message );
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["user"] });
            toast.success(data)
        }
    });

    const handleChangeMutation = useMutation({
        mutationFn: uploadImage,
        onError: (error) => {
            toast.error( error.message )
        },
        onSuccess: (data) => {
            //Aplicamos optimistic queries para que sea mas rapido, ya que ya sabemos que la consulta va a tener exito en este punto
            queryClient.setQueryData(["user"], (prevData : User) => {
                return {
                    ...prevData,
                    profileImage: data?.image
                }
            })
            toast.success("Imagen subida correctamente");
        }
    });

    //Funcion para procesar la imagen que ha subido el usuario
    const handleChange = ( e: React.ChangeEvent<HTMLInputElement, HTMLInputElement> ) => {
        if(e.target.files) {
            const formData = new FormData();
            formData.append("file", e.target.files[0]);
            handleChangeMutation.mutate( formData )
        }
    }

    const handleUpdate = (formData : UpdateUserForm) => {
        const user : User = queryClient.getQueryData(["user"])!;
        user.handle = formData.handle;
        user.description = formData.description;
        handleUpdateMutation.mutate( user );
    }

    if(data) return (
        <form 
            className="bg-white p-10 rounded-lg space-y-5"
            onSubmit={handleSubmit( handleUpdate )}
        >
            <legend className="text-2xl text-slate-800 text-center">Editar Información</legend>
            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                >Handle</label>
                <input
                    type="text"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="handle o Nombre de Usuario"
                    {...register("handle", {
                        required: "El nombre de usuario es obligatorio"
                    })}
                />
                {errors.handle && <ErrorMessage>{ errors.handle.message }</ErrorMessage>}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="description"
                >Descripción:</label>
                <textarea
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="Tu Descripción"
                    {...register("description", {
                        required: "La descripción es obligatoria"
                    })}
                />

                {errors.description && <ErrorMessage>{ errors.description.message }</ErrorMessage>}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="file"
                >Imagen:</label>
                <input
                    id="image"
                    type="file"
                    name="file"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    accept="image/*"
                    onChange={ handleChange }
                />
            </div>

            <input
                type="submit"
                className="bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
                value='Guardar Cambios'
            />
        </form>
    )
}
