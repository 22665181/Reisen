import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

// VERY IMPORTANT (body parser)
app.use(express.json());

// ROUTES
app.use("/api/users", userRoutes);

// TEST ROUTE (add this temporarily)
app.get("/", (req, res) => {
  res.send("API is working");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error", err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

app.post("/test", (req, res) => {
  res.send("TEST WORKING");
});