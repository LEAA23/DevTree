import express from "express";
import router from "./routes/router";

const app = express();

//Habilitamos el ingreso de datos
app.use( express.json() );

//Mediante el middleware de .use() agregamos 
app.use( "/", router );

export default app;