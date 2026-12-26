
import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";

import { env } from "./config/env.js";
import { prisma } from "./config/prisma.js";
import { categoryRouter } from "./routes/category.routes.js";

export const app = express();

app.use(helmet());
app.use(compression());
app.use(cookieParser());

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: env.frontendUrl,
    credentials: true,
  })
);

// Category routes
app.use(env.apiPrefix, categoryRouter);

// Server health check
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
  });
});

// Database health check
app.get("/health/ready", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: "ready",
    });
  } catch {
    res.status(503).json({
      status: "database unavailable",
    });
  }
});

// Handle unknown routes
app.use((_req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});
