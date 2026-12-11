import express from "express";
import router from "./router";

const app = express();

//Mediante el middleware de .use() agregamos 
app.use( "/", router );

export default app;