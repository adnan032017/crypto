const express = require("express");
const router = express.Router();
const tradeController = require("../controllers/tradeController");
const { authenticateToken } = require("../utils/jwt");

// All routes require authentication
router.use(authenticateToken);

// Trade routes
router.post("/", tradeController.createTrade);
router.get("/trades", tradeController.getTrades);
router.get("/:id", tradeController.getTrade);
router.put("/:id", tradeController.updateTrade);
router.delete("/:id", tradeController.deleteTrade);
router.get("/:id/analytics", tradeController.getTradeStats);

// ✅ Only export the router (not the functions)
module.exports = router;
