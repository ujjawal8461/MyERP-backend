import express, { type Express, type Request, type Response } from "express";
import cors from "cors";

const app: Express = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "Success",
    message: "Server is running",
  });
});

export default app;
