import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Application } from "express";
import helmet from "helmet";
import { pinoHttp } from "pino-http";

import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { healthRouter } from "./modules/health/health.routes.js";

export const app: Application = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: [env.FRONTEND_ORIGIN, env.ADMIN_ORIGIN],
    credentials: true,
  }),
);

app.use(
  pinoHttp({
    level: env.NODE_ENV === "production" ? "info" : "debug",
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

app.get("/", (_request, response) => {
  response.status(200).json({
    success: true,
    data: {
      name: "Lavender Platform API",
      version: "v1",
      health: "/api/v1/health",
    },
  });
});

app.use("/api/v1/health", healthRouter);

app.use(notFoundHandler);
app.use(errorHandler);
