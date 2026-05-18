import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import usersRoutes from "./routes/users.routes.js";

import {
    APP,
    API,
    MESSAGES,
    errorResponse
} from "./config/constants.js";

const app = express();


const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);


app.use(express.json());

app.use(express.static(
    path.join(__dirname, "../public")
));


app.use(
    `${API.BASE}${API.USERS}`,
    usersRoutes
);
app.use((req, res) => {
    res.sendFile(
        path.join(__dirname, "../public/index.html")
    );
});

app.use((err, req, res, next) => {

    console.error(err);

    return errorResponse(
        res,
        err.message || MESSAGES.SERVER_ERROR
    );
});


app.listen(APP.PORT, () => {
    console.log(
        `${APP.NAME} running on port ${APP.PORT}`
    );
});