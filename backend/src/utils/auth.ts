import bcrypt from "bcrypt";
import jwt, { JwtPayload } from "jsonwebtoken";

export const hashPassword = async( password: string ) => {
    //Generamos un salt para que al momento de que se hasheen los passwords si son iguales, con el salt nunca seran iguales.
    const salt = await bcrypt.genSalt(10)
    const passwordHashed = await bcrypt.hash( password, salt );
    return passwordHashed;
}

export const comparePassword = async(password: string, hashedPassword: string) => {
    const isPasswordCorrect = await bcrypt.compare(password, hashedPassword);
    return isPasswordCorrect;
}

export const generateJWT = ( payload : JwtPayload ) => {
    const token = jwt.sign( payload, process.env.JWT_SECRET_KEY!, { expiresIn: "30d" } );
    return token;
}