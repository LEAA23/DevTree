import express from "express";
import router from "./routes/router";
import { connectDB } from "./config/db";
import dotenv from "dotenv";
import cors from "cors";
import { corsOptions } from "./config/cors";

const app = express();

//Habilitamos las variables de entorno
dotenv.config();

//Habilitamos el envio de datos mediante CORS
app.use( cors( corsOptions ) )

//Arrancamos la conexion a la base de datos
connectDB();

//Habilitamos el ingreso de datos
app.use( express.json() );

//Mediante el middleware de .use() agregamos 
app.use( "/", router );

export default app;