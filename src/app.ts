import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import {
  errorHandler,
  notFoundHandler,
} from "./common/middleware/errorHandler.js";
import { apiRateLimiter } from "./common/middleware/rateLimiter.js";
import { sendSuccess } from "./common/utils/response.js";
import apiRouter from "./routes/index.js";

const app: Express = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  sendSuccess(res, { message: "Server is running:" });
});

app.use("/api", apiRateLimiter, apiRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
