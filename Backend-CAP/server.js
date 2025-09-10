import Hapi from "@hapi/hapi";
import { superAdminRoutes } from "./routes/superAdmin.routes.js";
import dotenv from "dotenv";

dotenv.config();

const init = async ()=> {
    const server = Hapi.server({
        port: process.env.PORT || 5000,
        host: "localhost",
    });

    //Register Routes
    server.route(superAdminRoutes);

    await server.start();
    console.log("Server running on %s", server.info.uri);
};

init();