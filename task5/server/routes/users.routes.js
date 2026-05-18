import express from "express";
import {
    getUsers,
    createUsers,
    createUser,
    deleteUser,
    recoverylogs
} from "../controllers/users.controllers.js";

const router = express.Router();

router.get("/", getUsers);

router.post("/", createUsers);

router.patch("/:id", createUser);

router.delete("/:id", deleteUser);

router.get("/recovery/logs", recoverylogs);

export default router;