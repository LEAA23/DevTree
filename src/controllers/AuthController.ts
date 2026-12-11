import { Request, Response } from "express";
import User from "../models/User";

export class AuthController {
    static register = async( req: Request, res: Response ) => {
        try {
            const userExists = await User.findOne( { email: req.body.email } );
            if(userExists) {
                const error = new Error("El usuario ya esta registrado")
                return res.status(409).json( { error: error.message } )
            }
    
            await User.create(req.body);
            return res.status(201).send("Usuario creado correctamente");
            
        } catch (error) {
            return res.status(500).json({ error })
        }
    }
}