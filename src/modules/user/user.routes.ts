import { Router, type Request, type Response } from "express";
import { pool } from "../../db";
import { UserController } from "./user.controller";

const router = Router();

router.post("/", UserController.createUser);

export const userRoutes = router;
