import { Express } from "express";
import { taskRoute } from "./task.router";
import { userRoutes } from "./user.router";
import * as authMiddleware from "../../../middleware/auth.middleware";

const mainV1Routes = (app: Express) => {
  const version = "/api/v1";
  app.use(version + "/tasks", authMiddleware.requireAuth, taskRoute);
  app.use(version + "/users", userRoutes);
};

export default mainV1Routes;
