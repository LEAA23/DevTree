import express from "express";
import router from "./routes/router";
import { connectDB } from "./config/db";
import dotenv from "dotenv";

const app = express();

//Habilitamos las variables de entorno
dotenv.config();

//Arrancamos la conexion a la base de datos
connectDB();

//Habilitamos el ingreso de datos
app.use( express.json() );

//Mediante el middleware de .use() agregamos 
app.use( "/", router );

export default app;