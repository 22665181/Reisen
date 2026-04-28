import express from "express";
import { registerUser, loginUser } from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";

router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Profile accessed",
    userId: req.user
  });
});

console.log("User routes loaded");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;