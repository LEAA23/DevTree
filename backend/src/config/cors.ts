import type { CorsOptions } from "cors";
import dotenv from "dotenv";

dotenv.config()

const allowedDomains = [ process.env.FRONTEND_URL ];


export const corsOptions : CorsOptions = {
    origin: (origin, calllback) => {

        if(process.argv[2] === "--api") {
            allowedDomains.push(undefined);
        }

        if( allowedDomains.indexOf(origin) !== -1 ) {
            calllback(null, true)
        } else {
            calllback( new Error("No permitido por CORS") );
        }
    }
}