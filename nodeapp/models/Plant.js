const mongoose = require("mongoose");

const plantSchema = new mongoose.Schema(
 {
  plantName: { type: String, required: true, trim: true },
  wateringFrequency: { type: Number, required: true }, // in days
  sunlightHours: { type: Number, required: true },  // hours per day
  fertilizingFrequency: { type: Number, required: true }, // in days
 },
 { timestamps: true }
);

module.exports = mongoose.model("Plant", plantSchema);

