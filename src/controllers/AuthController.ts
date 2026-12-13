import { Request, Response } from "express";
import User from "../models/User";
import { hashPassword } from "../utils/auth";

export class AuthController {
    static register = async( req: Request, res: Response ) => {
        const { name, email, password } = req.body;
        try {
            const userExists = await User.findOne( { email: req.body.email } );
            if(userExists) {
                const error = new Error("El usuario ya esta registrado")
                return res.status(409).json( { error: error.message } )
            }


            //Hasheamos el password del usaurio
            const hashedPassword = await hashPassword( password );
    
            await User.create({
                name,
                email,
                password: hashedPassword
            });
            return res.status(201).send("Usuario creado correctamente");
            
        } catch (error) {
            return res.status(500).json({ error })
        }
    }
}