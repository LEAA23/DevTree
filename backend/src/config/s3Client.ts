import { S3Client } from "@aws-sdk/client-s3"
import dotenv from "dotenv";

dotenv.config();

//Creamos un cliente de S3 para poder realizar operaciones de lectura y escritura en el bucket de AWS

//Proporcionamos la region del bucket, asi como las credenciales del usuario creado mediante AWS IAM

const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
    }
});

export default s3Client;