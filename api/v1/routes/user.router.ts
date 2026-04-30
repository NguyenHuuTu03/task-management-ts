import { Router } from "express";
import * as controller from "../controllers/user.controllers";
import * as authMiddleware from "../../../middleware/auth.middleware";

const router: Router = Router();

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/detail", authMiddleware.requireAuth, controller.detail);

export const userRoutes = router;
