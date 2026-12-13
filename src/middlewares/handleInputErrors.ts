import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

export const handleInputErrors = (req: Request, res: Response, next: NextFunction) => {
    //Obtenemos todos los mensajes de error de los campos de validacion, debemos pasar req
    let errors = validationResult( req );

    //Si no esta vacio entonces retornamos los errores como un array
    if(!errors.isEmpty()) {
        return res.status(400).json( { errors: errors.array() } )
    }

    //Le pasamos el control al siguiente middleware
    next();
}