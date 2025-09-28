import express from "express";
import router from "./router";
import db from "./config/db";
import colors from "colors";
import cors, {CorsOptions} from "cors";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";

// Conexión a la base de datos
async function connectDB() {
    try {
        await db.authenticate();
        db.sync();
        //console.log(colors.cyan("Conexión a la base de datos exitosa"));
    } catch (error) {
        console.log(error);
        console.log(colors.red("Error al conectar a la base de datos"));  
    }
}

connectDB();

// Instancia express
const server = express()

// Permitir CORS
const corsOptions : CorsOptions = {
    origin: function (origin, callback) {
        if (origin === process.env.FRONTEND_URL) {
            return callback(null, true); 
        } else {
            return callback(new Error("No permitido por CORS"));
        }
    }
}

server.use(cors(corsOptions))

// Leer datos de formularios
server.use(express.json())

server.use(morgan("dev"))
server.use("/api/v1/products", router)

// Docs

server.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

export default server