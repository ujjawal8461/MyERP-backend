import { Router } from "express";
import { z } from "zod";
import { validateRequest } from "../common/middleware/validate.js";
import { sendSuccess } from "../common/utils/response.js";

const router = Router();

const testBodySchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
});

router.get("/test", (_req, res) => {
  sendSuccess(res, { message: "API is working" });
});

router.post("/test", validateRequest({ body: testBodySchema }), (req, res) => {
  sendSuccess(res, {
    statusCode: 201,
    message: "Test payload validated",
    data: req.body,
  });
});

router.get("/test/error", () => {
  throw new Error("Simulated unexpected failure");
});

export default router;
