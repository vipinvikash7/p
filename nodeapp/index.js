// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const plantRoutes = require("./routes/plantRoutes");

const app = express();
const PORT = process.env.PORT || 8080;

// Allow frontend origin
app.use(cors({
 origin: [
  "http://localhost:8081",
  "https://8081-your-environment.premiumproject.examly.io"
 ],
 methods: ["GET", "POST", "DELETE"]
}));

app.use(express.json());
app.use("/api/plants", plantRoutes);

const MONGO_URL = "mongodb://127.0.0.1:27017/plant_scheduler";

mongoose.connect(MONGO_URL, {
 useNewUrlParser: true,
 useUnifiedTopology: true
})
.then(() => {
 console.log("✅ Connected to MongoDB");
 app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
})
.catch(err => console.error("MongoDB connection error:", err));


