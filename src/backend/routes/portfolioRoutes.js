const express = require("express");
const router = express.Router();
const portfolioController = require("../controllers/portfolioController");
const { authenticateToken } = require("../utils/jwt");

// All routes require authentication
router.use(authenticateToken);

// Portfolio routes
router.get("/", portfolioController.getPortfolios);
router.post("/", portfolioController.createPortfolio);
router.get("/:id", portfolioController.getPortfolio);
router.put("/:id", portfolioController.updatePortfolio);
router.delete("/:id", portfolioController.deletePortfolio);
router.get("/:id/analytics", portfolioController.getPortfolioAnalytics);
router.post("/:id/update-prices", portfolioController.updatePortfolioHoldings);

module.exports = router;
