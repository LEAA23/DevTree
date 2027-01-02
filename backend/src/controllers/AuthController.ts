import { Request, Response } from "express";
import fs from "node:fs";
import formidable from "formidable";
import slug from "slug";
import User from "../models/User";
import { comparePassword, generateJWT, hashPassword } from "../utils/auth";
import s3Client from "../config/s3Client";
import { Bucket$, DeleteObjectCommand, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { compressImage } from "../utils/compressImage";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export class AuthController {
    static register = async( req: Request, res: Response ) => {
        const { name, email, password, handle } = req.body;
        try {
            const userExists = await User.findOne( { email: req.body.email } );
            if(userExists) {
                const error = new Error("El usuario ya esta registrado")
                return res.status(409).json( { error: error.message } )
            }


            //Hasheamos el password del usaurio
            const hashedPassword = await hashPassword( password );

            //Creamos el handle unico para el usuario
            const generatedHandle = slug( handle, "_" );
            const userHasHandle = await User.findOne({ handle: generatedHandle });
            if(userHasHandle) {
                const error = new Error("Nombre de usuario no disponible");
                return res.status(409).json( { error: error.message } );
            }
    
            await User.create({
                name,
                handle: generatedHandle,
                email,
                password: hashedPassword
            });
            return res.status(201).send("Usuario creado correctamente");
            
        } catch (error) {
            console.log(error)
            return res.status(500).json({ error: "Error interno del sevidor" })
        }
    }

    static login = async(req: Request, res: Response) => {
        const { email, password } = req.body;
        try {
            const userExists = await User.findOne({ email });
            if(!userExists) {
                const error = new Error("El usuario no existe");
                return res.status(404).json( { error: error.message } );
            }

            //Si el usuario existe entonces comprobamos que el password sea el mismo que el almacenado
            const isPasswordCorrect = await comparePassword( password, userExists.password );
            if(!isPasswordCorrect) {
                const error = new Error("El password es incorrecto");
                return res.status(400).json({ error: error.message });
            }

            //Generamos el jwt para autenticar al usuaurio
            const token = generateJWT( { id: userExists._id } );
            
            return res.status(200).json( { token } );

        } catch (error) {
            console.log(error)
            return res.status(500).json({ error: "Error interno del servidor" });
        }
    }

    static getUser = async(req: Request, res: Response) => {
        try {
            return res.status(200).json({ user: req.user });
        } catch (error) {
            return res.status(500).json( { error: "Error interno del servidor" } );
        }
    }

    static updateUser = async( req: Request, res: Response ) => {
        const { description, links } = req.body;

        const handle = slug(req.body.handle, "_");
        const handleExists = await User.findOne({ handle });
        if(handleExists && req.user!.email !== handleExists.email ) {
            const error = new Error("Nombre de usuario no disponible");
            return res.status(409).json( { error: error.message } );
        }

        try {
            req.user!.handle = handle;
            req.user!.description = description;
            req.user!.links = links;
            await req.user!.save();
            return res.status(200).send("Actualizado correctamente");
        } catch (error) {
            return res.status(500).json( { error: "Error interno del servidor" } );
        }
    }

    static uploadImage = async( req: Request, res: Response ) => {
        const form = formidable({ multiples: false });
        try {
            const file = form.parse(req, async(error, fields, files) => {

                if( files.file?.[0].filepath ) {
                    //Convetir un archivo persistente en un array de Buffers
                    const bufferImage = fs.readFileSync( files.file?.[0].filepath );
                    //Comprimimos la nueva imagen
                    const processedImage = await compressImage( bufferImage );
                    const key = `user/images/${ Date.now() }-${ files.file?.[0].originalFilename?.split(".")[0] }.webp`;
                    const imageUrl = `https://${process.env.AWS_DISTRIBUTION_DOMAIN_NAME}/${key}`;
                    //Subimos la nueva imagen a bucket de AWS
                    await s3Client.send(
                        new PutObjectCommand({
                            Bucket: process.env.AWS_BUCKET!,
                            Key: key,
                            Body: processedImage,
                            ContentType: "image/webp"
                        })
                    );

                    //Eliminamos la antigua imagen del bucket si es que existe una
                    if(req.user?.profileImage) {
                        await s3Client.send(
                            new DeleteObjectCommand({
                                Bucket: process.env.AWS_BUCKET!,
                                Key: req.user?.profileImage.split(process.env.AWS_DISTRIBUTION_DOMAIN_NAME! + "/")[1]
                            })
                        )
                    }

                    //Guardamos el path de la imagen en la base de datos
                    req.user!.profileImage = imageUrl;
                    await req.user?.save();

                    return res.status(200).json( { image: imageUrl } );
                }

                return res.status(409).send("Hubo un error al subir la imagen");
            });
            
        } catch (error) {
            return res.status(500).json( { error: "Error interno del servidor" } );
        }
    }

    static getUserByHandle = async( req: Request, res: Response ) => {
        try {
            const userExists = await User.findOne({ handle: req.params.handle }).select("-_id -__v -email -password");
            if(!userExists) {
                const error = new Error("El usuario no existe");
                return res.status(404).json( { error: error.message } );
            }

            return res.status(200).json( { user: userExists } );
        } catch (error) {
            return res.status(500).json( { error: "Error interno del servidor" } );
        }
    }
}