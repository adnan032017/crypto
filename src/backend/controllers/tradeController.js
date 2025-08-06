const Trade = require("../models/Trade");
const Portfolio = require("../models/Portfolio");
const priceService = require("../services/priceService");

// Get all trades for a user
const getTrades = async (req, res) => {
  try {
    const { portfolioId, symbol, type, startDate, endDate } = req.query;

    let query = { userId: req.userId };

    if (portfolioId) query.portfolioId = portfolioId;
    if (symbol) query.symbol = symbol.toUpperCase();
    if (type) query.type = type;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const trades = await Trade.find(query)
      .populate("portfolioId", "name")
      .sort({ date: -1 });

    res.json(trades);
  } catch (error) {
    console.error("Get trades error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Get single trade
const getTrade = async (req, res) => {
  try {
    const { id } = req.params;

    const trade = await Trade.findOne({
      _id: id,
      userId: req.userId,
    }).populate("portfolioId", "name");

    if (!trade) {
      return res.status(404).json({ error: "Trade not found" });
    }

    res.json(trade);
  } catch (error) {
    console.error("Get trade error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Create new trade
const createTrade = async (req, res) => {
  try {
    const {
      portfolioId,
      symbol,
      name,
      type,
      quantity,
      price,
      fees,
      date,
      notes,
      exchange,
    } = req.body;

    const portfolio = await Portfolio.findOne({
      _id: portfolioId,
      userId: req.userId,
    });

    if (!portfolio) {
      return res.status(404).json({ error: "Portfolio not found" });
    }

    const trade = new Trade({
      userId: req.userId,
      portfolioId,
      symbol: symbol.toUpperCase(),
      name,
      type,
      quantity,
      price,
      fees: fees || 0,
      date: date || new Date(),
      notes,
      exchange: exchange || "manual",
    });

    await trade.save();

    res.status(201).json({
      message: "Trade created successfully",
      trade,
    });
  } catch (error) {
    console.error("Create trade error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Update trade
const updateTrade = async (req, res) => {
  try {
    const { id } = req.params;
    const { symbol, name, type, quantity, price, fees, date, notes } = req.body;

    const trade = await Trade.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { symbol, name, type, quantity, price, fees, date, notes },
      { new: true }
    );

    if (!trade) {
      return res.status(404).json({ error: "Trade not found" });
    }

    res.json({
      message: "Trade updated successfully",
      trade,
    });
  } catch (error) {
    console.error("Update trade error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// Delete trade
const deleteTrade = async (req, res) => {
  try {
    const { id } = req.params;

    const trade = await Trade.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    if (!trade) {
      return res.status(404).json({ error: "Trade not found" });
    }

    res.json({ message: "Trade deleted successfully" });
  } catch (error) {
    console.error("Delete trade error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ Analytics route: get trade stats
const getTradeStats = async (req, res) => {
  try {
    const { portfolioId } = req.query;

    let query = { userId: req.userId };
    if (portfolioId) query.portfolioId = portfolioId;

    const trades = await Trade.find(query);

    const totalTrades = trades.length;
    const buyTrades = trades.filter((t) => t.type === "buy");
    const sellTrades = trades.filter((t) => t.type === "sell");

    const totalBuyValue = buyTrades.reduce(
      (sum, t) => sum + t.price * t.quantity,
      0
    );
    const totalSellValue = sellTrades.reduce(
      (sum, t) => sum + t.price * t.quantity,
      0
    );

    const avgBuyPrice =
      buyTrades.length > 0 ? totalBuyValue / buyTrades.length : 0;
    const avgSellPrice =
      sellTrades.length > 0 ? totalSellValue / sellTrades.length : 0;

    const stats = {
      totalTrades,
      buyTrades: buyTrades.length,
      sellTrades: sellTrades.length,
      totalBuyValue,
      totalSellValue,
      avgBuyPrice,
      avgSellPrice,
    };

    res.json(stats);
  } catch (error) {
    console.error("Get trade stats error:", error);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ Export all functions
module.exports = {
  getTrades,
  getTrade,
  createTrade,
  updateTrade,
  deleteTrade,
  getTradeStats,
};
