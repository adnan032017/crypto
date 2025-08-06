const Portfolio = require("../models/Portfolio");
const Trade = require("../models/Trade");
const priceService = require("../services/priceService");

// Get all portfolios for a user
const getPortfolios = async (req, res) => {
  try {
    const portfolios = await Portfolio.find({ userId: req.userId })
      .populate("userId", "username email")
      .sort({ createdAt: -1 });

    res.json(portfolios);
  } catch (error) {
    console.error("Get portfolios error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Get single portfolio with details
const getPortfolio = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await Portfolio.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!portfolio) {
      return res.status(404).json({ error: "Portfolio not found" });
    }

    res.json(portfolio);
  } catch (error) {
    console.error("Get portfolio error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Create new portfolio
const createPortfolio = async (req, res) => {
  try {
    const { name, description, currency } = req.body;

    const portfolio = new Portfolio({
      userId: req.userId,
      name,
      description,
      currency: currency || "USD",
    });

    await portfolio.save();

    res.status(201).json({
      message: "Portfolio created successfully",
      portfolio,
    });
  } catch (error) {
    console.error("Create portfolio error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Update portfolio
const updatePortfolio = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, currency } = req.body;

    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { name, description, currency },
      { new: true }
    );

    if (!portfolio) {
      return res.status(404).json({ error: "Portfolio not found" });
    }

    res.json({
      message: "Portfolio updated successfully",
      portfolio,
    });
  } catch (error) {
    console.error("Update portfolio error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Delete portfolio
const deletePortfolio = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await Portfolio.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!portfolio) {
      return res.status(404).json({ error: "Portfolio not found" });
    }

    // Delete associated trades
    await Trade.deleteMany({ portfolioId: id });

    res.json({ message: "Portfolio deleted successfully" });
  } catch (error) {
    console.error("Delete portfolio error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Get portfolio analytics
const getPortfolioAnalytics = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await Portfolio.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!portfolio) {
      return res.status(404).json({ error: "Portfolio not found" });
    }

    // Get all trades for this portfolio
    const trades = await Trade.find({ portfolioId: id }).sort({ date: -1 });

    // Calculate analytics
    const totalTrades = trades.length;
    const totalBuyTrades = trades.filter((t) => t.type === "buy").length;
    const totalSellTrades = trades.filter((t) => t.type === "sell").length;

    // Calculate profit/loss
    let totalInvested = 0;
    let totalRealized = 0;

    trades.forEach((trade) => {
      if (trade.type === "buy") {
        totalInvested += trade.totalValue;
      } else {
        totalRealized += trade.totalValue;
      }
    });

    const realizedProfitLoss = totalRealized - totalInvested;

    // Get top holdings by value
    const topHoldings = portfolio.holdings
      .sort((a, b) => b.totalValue - a.totalValue)
      .slice(0, 10);

    // Calculate portfolio diversity
    const uniqueAssets = new Set(portfolio.holdings.map((h) => h.symbol)).size;

    const analytics = {
      totalValue: portfolio.totalValue,
      totalProfitLoss: portfolio.totalProfitLoss,
      totalProfitLossPercentage: portfolio.totalProfitLossPercentage,
      totalTrades,
      totalBuyTrades,
      totalSellTrades,
      realizedProfitLoss,
      topHoldings,
      uniqueAssets,
      holdingsCount: portfolio.holdings.length,
    };

    res.json(analytics);
  } catch (error) {
    console.error("Get portfolio analytics error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Update portfolio holdings with current prices
const updatePortfolioHoldings = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await Portfolio.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!portfolio) {
      return res.status(404).json({ error: "Portfolio not found" });
    }

    // Update prices for all holdings
    for (let holding of portfolio.holdings) {
      try {
        const currentPrice = await priceService.getCurrentPrice(holding.symbol);
        holding.currentPrice = currentPrice;
        holding.totalValue = holding.quantity * currentPrice;
        holding.profitLoss =
          (currentPrice - holding.averageBuyPrice) * holding.quantity;
        holding.profitLossPercentage =
          ((currentPrice - holding.averageBuyPrice) / holding.averageBuyPrice) *
          100;
        holding.lastUpdated = new Date();
      } catch (error) {
        console.error(`Error updating price for ${holding.symbol}:`, error);
      }
    }

    // Calculate portfolio totals
    portfolio.totalValue = portfolio.holdings.reduce(
      (sum, h) => sum + h.totalValue,
      0
    );
    portfolio.totalProfitLoss = portfolio.holdings.reduce(
      (sum, h) => sum + h.profitLoss,
      0
    );

    if (portfolio.totalValue > 0) {
      portfolio.totalProfitLossPercentage =
        (portfolio.totalProfitLoss /
          (portfolio.totalValue - portfolio.totalProfitLoss)) *
        100;
    }

    // Update allocation percentages
    portfolio.holdings.forEach((holding) => {
      holding.allocationPercentage =
        (holding.totalValue / portfolio.totalValue) * 100;
    });

    await portfolio.save();

    res.json({
      message: "Portfolio holdings updated successfully",
      portfolio,
    });
  } catch (error) {
    console.error("Update portfolio holdings error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = {
  getPortfolios,
  getPortfolio,
  createPortfolio,
  updatePortfolio,
  deletePortfolio,
  getPortfolioAnalytics,
  updatePortfolioHoldings,
};
