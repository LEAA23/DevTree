import mongoose from "mongoose";
import colors from "colors";

export const connectDB = async () => {
    try {
        const connection = await mongoose.connect( process.env.MONGO_URI! );
        console.log( colors.bgGreen.bold( `MongoDB conectado en ${ connection.connection.host }: ${ connection.connection.port }`));
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}