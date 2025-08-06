const Trade = require("../models/Trade");
const Portfolio = require("../models/Portfolio");
const priceService = require("./priceService");

class AnalyticsService {
  // Calculate portfolio performance metrics
  async calculatePortfolioPerformance(portfolioId, period = 30) {
    try {
      const portfolio = await Portfolio.findById(portfolioId);
      if (!portfolio) return null;

      const trades = await Trade.find({ portfolioId }).sort({ date: 1 });

      const startDate = new Date();
      startDate.setDate(startDate.getDate() - period);

      const periodTrades = trades.filter((trade) => trade.date >= startDate);

      // Calculate performance metrics
      let totalInvested = 0;
      let totalValue = portfolio.totalValue;
      let totalProfitLoss = 0;

      periodTrades.forEach((trade) => {
        if (trade.type === "buy") {
          totalInvested += trade.totalValue;
        } else {
          totalInvested -= trade.totalValue;
        }
      });

      totalProfitLoss = totalValue - totalInvested;

      return {
        totalInvested,
        totalValue,
        totalProfitLoss,
        profitLossPercentage:
          totalInvested > 0 ? (totalProfitLoss / totalInvested) * 100 : 0,
        period,
      };
    } catch (error) {
      console.error("Error calculating portfolio performance:", error);
      throw error;
    }
  }

  // Calculate asset allocation
  async getAssetAllocation(portfolioId) {
    try {
      const portfolio = await Portfolio.findById(portfolioId);
      if (!portfolio) return null;

      const allocation = portfolio.holdings.map((holding) => ({
        symbol: holding.symbol,
        name: holding.name,
        quantity: holding.quantity,
        value: holding.totalValue,
        allocation: holding.allocationPercentage,
        profitLoss: holding.profitLoss,
        profitLossPercentage: holding.profitLossPercentage,
      }));

      return allocation.sort((a, b) => b.value - a.value);
    } catch (error) {
      console.error("Error calculating asset allocation:", error);
      throw error;
    }
  }

  // Get trading statistics
  async getTradingStats(userId, period = 30) {
    try {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - period);

      const trades = await Trade.find({
        userId,
        date: { $gte: startDate },
      }).sort({ date: 1 });

      const stats = {
        totalTrades: trades.length,
        buyTrades: trades.filter((t) => t.type === "buy").length,
        sellTrades: trades.filter((t) => t.type === "sell").length,
        totalVolume: trades.reduce((sum, t) => sum + t.totalValue, 0),
        averageTradeSize:
          trades.length > 0
            ? trades.reduce((sum, t) => sum + t.totalValue, 0) / trades.length
            : 0,
        mostTradedSymbol: this.getMostTradedSymbol(trades),
        bestPerformingTrade: this.getBestPerformingTrade(trades),
        worstPerformingTrade: this.getWorstPerformingTrade(trades),
      };

      return stats;
    } catch (error) {
      console.error("Error calculating trading stats:", error);
      throw error;
    }
  }

  // Get price trends
  async getPriceTrends(symbols, days = 30) {
    try {
      const trends = {};

      for (const symbol of symbols) {
        const historicalData = await priceService.getHistoricalPrices(
          symbol,
          days
        );
        trends[symbol] = {
          symbol,
          currentPrice: historicalData[historicalData.length - 1]?.price || 0,
          priceChange: this.calculatePriceChange(historicalData),
          priceChangePercentage:
            this.calculatePriceChangePercentage(historicalData),
          volatility: this.calculateVolatility(historicalData),
          trend: this.determineTrend(historicalData),
        };
      }

      return trends;
    } catch (error) {
      console.error("Error getting price trends:", error);
      throw error;
    }
  }

  // Calculate portfolio diversification
  async getPortfolioDiversification(portfolioId) {
    try {
      const portfolio = await Portfolio.findById(portfolioId);
      if (!portfolio) return null;

      const holdings = portfolio.holdings;

      const diversification = {
        totalAssets: holdings.length,
        top5Allocation: this.calculateTopNAllocation(holdings, 5),
        top10Allocation: this.calculateTopNAllocation(holdings, 10),
        sectorAllocation: this.calculateSectorAllocation(holdings),
        riskScore: this.calculateRiskScore(holdings),
      };

      return diversification;
    } catch (error) {
      console.error("Error calculating diversification:", error);
      throw error;
    }
  }

  // Helper methods
  getMostTradedSymbol(trades) {
    const symbolCounts = {};
    trades.forEach((trade) => {
      symbolCounts[trade.symbol] = (symbolCounts[trade.symbol] || 0) + 1;
    });

    const sorted = Object.entries(symbolCounts).sort(([, a], [, b]) => b - a);

    return sorted.length > 0 ? sorted[0][0] : null;
  }

  getBestPerformingTrade(trades) {
    // This would need actual profit calculation
    return trades.reduce((best, trade) => {
      // Simplified - in reality would need to track actual P&L
      return trade;
    }, null);
  }

  getWorstPerformingTrade(trades) {
    // This would need actual profit calculation
    return trades.reduce((worst, trade) => {
      // Simplified - in reality would need to track actual P&L
      return trade;
    }, null);
  }

  calculatePriceChange(historicalData) {
    if (historicalData.length < 2) return 0;
    const firstPrice = historicalData[0].price;
    const lastPrice = historicalData[historicalData.length - 1].price;
    return lastPrice - firstPrice;
  }

  calculatePriceChangePercentage(historicalData) {
    if (historicalData.length < 2) return 0;
    const firstPrice = historicalData[0].price;
    const lastPrice = historicalData[historicalData.length - 1].price;
    return ((lastPrice - firstPrice) / firstPrice) * 100;
  }

  calculateVolatility(historicalData) {
    if (historicalData.length < 2) return 0;

    const prices = historicalData.map((d) => d.price);
    const mean = prices.reduce((sum, price) => sum + price, 0) / prices.length;

    const variance =
      prices.reduce((sum, price) => {
        return sum + Math.pow(price - mean, 2);
      }, 0) / prices.length;

    return Math.sqrt(variance);
  }

  determineTrend(historicalData) {
    if (historicalData.length < 2) return "neutral";

    const change = this.calculatePriceChange(historicalData);
    const changePercentage =
      this.calculatePriceChangePercentage(historicalData);

    if (changePercentage > 5) return "bullish";
    if (changePercentage < -5) return "bearish";
    return "neutral";
  }

  calculateTopNAllocation(holdings, n) {
    const sorted = holdings.sort((a, b) => b.totalValue - a.totalValue);
    const topN = sorted.slice(0, n);
    return topN.reduce((sum, h) => sum + h.allocationPercentage, 0);
  }

  calculateSectorAllocation(holdings) {
    // This would need sector mapping for cryptocurrencies
    // Simplified implementation
    return {
      Bitcoin: holdings
        .filter((h) => h.symbol === "BTC")
        .reduce((sum, h) => sum + h.allocationPercentage, 0),
      Ethereum: holdings
        .filter((h) => h.symbol === "ETH")
        .reduce((sum, h) => sum + h.allocationPercentage, 0),
      Altcoins: holdings
        .filter((h) => !["BTC", "ETH"].includes(h.symbol))
        .reduce((sum, h) => sum + h.allocationPercentage, 0),
    };
  }

  calculateRiskScore(holdings) {
    // Simplified risk score calculation
    // In reality, would use more sophisticated risk metrics
    const concentration = this.calculateTopNAllocation(holdings, 3);
    const volatility =
      holdings.reduce((sum, h) => sum + Math.abs(h.profitLossPercentage), 0) /
      holdings.length;

    return Math.min(100, concentration * 0.6 + volatility * 0.4);
  }
}

module.exports = new AnalyticsService();
