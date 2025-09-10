import { Router } from "express";

import { UsersControler } from "@/controllers/users-controller";

const usersRoutes = Router();
const usersControler = new UsersControler();

usersRoutes.post("/", usersControler.create);

export { usersRoutes };

