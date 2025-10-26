const Plant = require("../models/Plant");

// POST /api/plants — Add a new plant
exports.addPlant = async (req, res) => {
 try {
  const { plantName, wateringFrequency, sunlightHours, fertilizingFrequency } = req.body;

  if (!plantName || wateringFrequency == null || sunlightHours == null || fertilizingFrequency == null) {
   return res.status(400).json({ error: "All fields are required." });
  }

  const plant = new Plant({ plantName, wateringFrequency, sunlightHours, fertilizingFrequency });
  const saved = await plant.save();

  res.status(200).json(saved);
 } catch (error) {
  console.error("addPlant error:", error);
  res.status(500).json({ error: "Internal server error." });
 }
};

// GET /api/plants — Get all plants
exports.getPlants = async (req, res) => {
 try {
  const plants = await Plant.find().sort({ createdAt: -1 });
  res.status(200).json(plants);
 } catch (error) {
  console.error("getPlants error:", error);
  res.status(500).json({ error: "Internal server error." });
 }
};

// GET /api/plants/plan?method=water|sunlight — Get care plan
exports.getCarePlan = async (req, res) => {
 try {
  const method = (req.query.method || "").toLowerCase();
  let plants;

  if (method === "water") {
   plants = await Plant.find().sort({ wateringFrequency: 1 }); // frequent watering first
  } else if (method === "sunlight") {
   plants = await Plant.find().sort({ sunlightHours: -1 }); // more sunlight first
  } else {
   return res.status(400).json({ error: "Invalid method. Use ?method=water or ?method=sunlight" });
  }

  res.status(200).json(plants);
 } catch (error) {
  console.error("getCarePlan error:", error);
  res.status(500).json({ error: "Internal server error." });
 }
};

// DELETE /api/plants/:id — Delete a plant
exports.deletePlant = async (req, res) => {
 try {
  const removed = await Plant.findByIdAndDelete(req.params.id);
  if (!removed) return res.status(404).json({ error: "Plant not found." });
  res.status(200).json({ message: "Plant deleted successfully." });
 } catch (error) {
  console.error("deletePlant error:", error);
  res.status(500).json({ error: "Internal server error." });
 }
};

