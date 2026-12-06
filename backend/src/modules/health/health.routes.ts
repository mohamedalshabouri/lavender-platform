import { Router } from "express";
import type { Router as ExpressRouter } from "express";

export const healthRouter: ExpressRouter = Router();

healthRouter.get("/", (_request, response) => {
  response.status(200).json({
    success: true,
    data: {
      service: "lavender-platform-api",
      status: "healthy",
      timestamp: new Date().toISOString(),
    },
  });
});