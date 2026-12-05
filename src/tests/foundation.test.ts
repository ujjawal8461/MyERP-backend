import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../app.js";

describe("Phase 3 shared foundation", () => {
  it("GET /health returns 200 and success JSON", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      status: "Success",
      message: "Server is running",
    });
  });

  it("GET /api/test returns 200 and sets Helmet security headers", async () => {
    const res = await request(app).get("/api/test");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      status: "Success",
      message: "API is working",
    });
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
  });

  it("POST /api/test validates and returns 201 for valid payload", async () => {
    const res = await request(app).post("/api/test").send({ name: "  MyERP  " });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      status: "Success",
      message: "Test payload validated",
      data: { name: "MyERP" },
    });
  });

  it("POST /api/test returns 400 VALIDATION_ERROR for invalid payload", async () => {
    const res = await request(app).post("/api/test").send({ name: "" });
    expect(res.status).toBe(400);
    expect(res.body.status).toBe("Error");
    expect(res.body.code).toBe("VALIDATION_ERROR");
    expect(Array.isArray(res.body.details)).toBe(true);
  });

  it("returns 404 NOT_FOUND for unknown routes", async () => {
    const res = await request(app).get("/api/does-not-exist");
    expect(res.status).toBe(404);
    expect(res.body.status).toBe("Error");
    expect(res.body.code).toBe("NOT_FOUND");
  });

  it("handles unexpected errors with 500 INTERNAL_ERROR", async () => {
    const res = await request(app).get("/api/test/error");
    expect(res.status).toBe(500);
    expect(res.body).toEqual({
      status: "Error",
      code: "INTERNAL_ERROR",
      message: "Internal server error",
    });
  });
});
