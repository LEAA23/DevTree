import { useEffect, useState } from "react"
import { social } from "../../data/social"
import DevTreeInput from "../../components/DevTreeInput";
import { isValidURL } from "../../utils";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../../api/devTreeAPI";
import type { SocialNetwork, User } from "../../types";

const LinkTreeView = () => {
  const [devTreeLinks, setDevTreeLinks] = useState( social );

  //Obtenemos los datos del state de user
  const queryClient = useQueryClient();
  const user : User = queryClient.getQueryData(["user"])!;

  //Mutación para actualizar los datos del usuarion con los links que ha agregado
  const { mutate } = useMutation({
    mutationFn: updateUser,
    onSuccess: (data) => {
      toast.success(data);
    },
    onError: (error) => {
      toast.error( error.message );
    }
  });

  const handleURLChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    const updatedLinks = devTreeLinks.map(devTreeLink => {
      if( devTreeLink.name === e.target.name ) {
        return {
          ...devTreeLink,
          url: e.target.value
        }
      }

      return devTreeLink;
    })

    setDevTreeLinks(updatedLinks);
  }

  const links : SocialNetwork[] = JSON.parse(user.links);

  const handleEnableLink = (socialNetwork: string) => {
    const updatedLinks = devTreeLinks.map(devTreeLink => {
      if( devTreeLink.name === socialNetwork ) {
        if( isValidURL(devTreeLink.url) ) {
          return {
            ...devTreeLink,
            enabled: !devTreeLink.enabled
          }
        } else {
          toast.error("URL no válida");
        }
      }
      return devTreeLink;
    });

    setDevTreeLinks(updatedLinks);

    //Le agregamos el id a la res social seleccionada si esta habilitada para usar DragNDrop
    let updatedItems : SocialNetwork[] = [];
    const selectedSocialNetwork = updatedLinks.find(link => link.name === socialNetwork);

    if(selectedSocialNetwork?.enabled) {
      const id = links.filter(link => link.id).length + 1;
      if( links.some(link => link.name === socialNetwork) ) {
        updatedItems = links.map(link => {
          if(link.name === socialNetwork) {
            return {
              ...link,
              enabled: true,
              id
            }
          } else {
            return link
          }
        })
      } else {
        const newItem = {
          ...selectedSocialNetwork,
          id: links.length + 1
        }
        updatedItems = [...links, newItem]
      }
    } else {
      const indexToUpdate = links.findIndex( link => link.name === socialNetwork );
      updatedItems = links.map(link => {
        if( link.name === socialNetwork ) {
          return {
            ...link,
            id: 0,
            enabled: false
          }
        }
        else if(+link.id > indexToUpdate && (indexToUpdate !==0 && link.id === 1)) {
          return {
            ...link,
            id: +link.id - 1
          }
        } else{
          return link;
        }
      })
    }

    //Agregamos al state de user los links una vez que se habiliten las urls
    queryClient.setQueryData(["user"], (prevData : User) => {
      return {
        ...prevData,
        links: JSON.stringify(updatedItems)
      }
    })
  }

  useEffect(() => {
    const updatedData = devTreeLinks.map(item => {
      const userLink = JSON.parse( user.links ).find( (link: SocialNetwork) => link.name === item.name );
      if(userLink) {
        return {
          ...item,
          url: userLink.url,
          enabled: userLink.enabled
        }
      }

      return item;
    });

    setDevTreeLinks(updatedData);
  }, []);

  return (
    <>
      <div className="space-y-5">
        {devTreeLinks.map( item => (
          <DevTreeInput
            key={item.name}
            item={item}
            handleURLChange={handleURLChange}
            handleEnableLink={handleEnableLink}
          />
        ) )}

        <button
          type="submit"
          onClick={() => mutate(queryClient.getQueryData(["user"])!)}
          className="bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
        >
          Guardar cambios
        </button>
      </div>
    </>
  )
}

export default LinkTreeView