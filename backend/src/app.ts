import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";
import healthRoutes from "./modules/health/health.routes.js";
import converterRoutes from "./modules/image-to-pdf/converter.routes.js";
import pdfToImageRoutes from "./modules/pdf-to-image/pdf-to-image.routes.js";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

const app: Express = express();

// Security headers
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: env.FRONTEND_URL,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  }),
);

// Request body parsing
app.use(express.json({ limit: "1mb" }));

app.use(express.urlencoded({ extended: true }));

// Application routes
app.use("/api/health", healthRoutes);
app.use("/api/converter", converterRoutes);
app.use("/api/converter", pdfToImageRoutes);

// Handle unknown routes
app.use(notFoundMiddleware);

// Centralized error handling
app.use(errorMiddleware);

export default app;