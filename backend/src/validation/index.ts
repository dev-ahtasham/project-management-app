import "dotenv/config";

import express, { Request, Response } from "express";
import cors from "cors";
import session from "cookie-session";

import { config } from "../config/app.config";
import { connect } from "http2";
import connectDatabase from "../config/database.config";
import { errorhandler } from "../middlewares/globalErrorHandlingMiddleware";
const app = express();
const BASE_PATH = config.BASE_PATH;

// Parse incoming request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware
app.use(
  session({
    name: "session",
    keys: [config.SESSION_SECRET],
    maxAge: 24 * 60 * 60 * 1000,
    secure: config.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
  })
);

// CORS middleware
app.use(
  cors({
    origin: config.FRONTEND_ORIGIN,
    credentials: true,
  })
);

// Test route
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Hello",
  });
});
app.use(errorhandler);
// Start server
app.listen(Number(config.PORT), async () => {
  try {
    await connectDatabase();
    console.log(`Server is listening on port ${config.PORT} in ${config.NODE_ENV}`);
  } catch (error) {
    console.error("Failed to connect to database:", error);
    process.exit(1);
  }
});