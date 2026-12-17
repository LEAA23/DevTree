import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";
import { UserI } from "../types";

declare global {
    namespace Express {
        interface Request {
            user?: UserI
        }
    }
}


export const isAuth = async( req: Request, res: Response, next: NextFunction ) => {
    let token;

    const bearer = req.headers.authorization;

    if(!bearer) {
        const error = new Error("No Autorizado");
        return res.status(401).json( {error: error.message} );
    }

    try {
        if( bearer && bearer.startsWith("Bearer") ) {
            token = bearer.split(" ")[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY! );
        
            if(typeof decoded === "object" && decoded.id) {
                //Buscamos al usuario en la base de datos con ese id del jwt
                const user = await User.findById( decoded.id ).select("-password");
                if (!user) {
                    return res.status(404).json( { error: "Token no valido" });
                }
                req.user = user;
                return next();
            }
        }
        
    } catch (error) {
        return res.status(500).json({ error: "Token no valido" })
    }


    next();
}