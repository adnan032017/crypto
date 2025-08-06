const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { authenticateToken } = require("../utils/jwt");

// Public routes
router.post("/register", authController.register);
router.post("/login", authController.login);

// Protected routes
router.get("/me", authenticateToken, authController.getCurrentUser);
router.put("/profile", authenticateToken, authController.updateProfile);

module.exports = router;
