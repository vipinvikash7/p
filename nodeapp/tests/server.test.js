const request = require("supertest");
const express = require("express");
const plantRoutes = require("../../nodeapp/routers/plantRoutes");

// ✅ Proper mock of Plant model
jest.mock("../models/Plant", () => {
  function Plant(data) {
    Object.assign(this, data);
  }
  Plant.prototype.save = jest.fn();
  Plant.find = jest.fn();
  Plant.findById = jest.fn();
  Plant.findByIdAndUpdate = jest.fn();
  Plant.findByIdAndDelete = jest.fn();
  return Plant;
});

const Plant = require("../../nodeapp/models/Plant");

const app = express();
app.use(express.json());
app.use("/api/plants", plantRoutes);

describe("Plant API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // 1. Add plant
  test("POST /api/plants - success", async () => {
    Plant.prototype.save.mockResolvedValue({
      id: "1",
      name: "Rose",
      wateringFrequency: "Daily",
      lastWateredDate: "2025-09-01"
    });

    const res = await request(app).post("/api/plants").send({
      name: "Rose",
      wateringFrequency: "Daily",
      lastWateredDate: "2025-09-01"
    });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Rose");
  });

  // 2. Get all plants
  test("GET /api/plants - returns list", async () => {
    Plant.find.mockResolvedValue([{ id: "1", name: "Tulip" }]);

    const res = await request(app).get("/api/plants");

    expect(res.status).toBe(200);
    expect(res.body[0].name).toBe("Tulip");
  });

  // 3. Get plant by ID - found
  test("GET /api/plants/:id - found", async () => {
    Plant.findById.mockResolvedValue({ id: "1", name: "Lily" });

    const res = await request(app).get("/api/plants/1");

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Lily");
  });

  // 4. Get plant by ID - not found
  test("GET /api/plants/:id - not found", async () => {
    Plant.findById.mockResolvedValue(null);

    const res = await request(app).get("/api/plants/99");

    expect(res.status).toBe(404);
  });

  // 5. Update plant - success
  test("PUT /api/plants/:id - success", async () => {
    Plant.findByIdAndUpdate.mockResolvedValue({
      id: "1",
      name: "Updated Plant"
    });

    const res = await request(app).put("/api/plants/1").send({ name: "Updated Plant" });

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Updated Plant");
  });

  // 6. Update plant - not found
  test("PUT /api/plants/:id - not found", async () => {
    Plant.findByIdAndUpdate.mockResolvedValue(null);

    const res = await request(app).put("/api/plants/99").send({ name: "Missing" });

    expect(res.status).toBe(404);
  });

  // 7. Delete plant - success
  test("DELETE /api/plants/:id - success", async () => {
    Plant.findByIdAndDelete.mockResolvedValue({ id: "1" });

    const res = await request(app).delete("/api/plants/1");

    expect(res.status).toBe(204);
  });

  // 8. Delete plant - not found
  test("DELETE /api/plants/:id - not found", async () => {
    Plant.findByIdAndDelete.mockResolvedValue(null);

    const res = await request(app).delete("/api/plants/99");

    expect(res.status).toBe(404);
  });

  // 9. Add plant - validation error
  test("POST /api/plants - validation error", async () => {
    Plant.prototype.save.mockRejectedValue(new Error("Validation error"));

    const res = await request(app).post("/api/plants").send({});

    expect(res.status).toBe(400);
  });

  // 10. Internal error on GET
  test("GET /api/plants - internal server error", async () => {
    Plant.find.mockRejectedValue(new Error("DB error"));

    const res = await request(app).get("/api/plants");

    expect(res.status).toBe(500);
  });
});
