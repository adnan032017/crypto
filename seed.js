const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./src/backend/models/User");
const Trade = require("./src/backend/models/Trade");
const Portfolio = require("./src/backend/models/Portfolio");

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/crypto-trading";

// Sample data
const seedData = {
  users: [
    {
      username: "admin",
      email: "admin@cryptotrading.com",
      password: "admin123",
      firstName: "Admin",
      lastName: "User",
      role: "admin",
      isVerified: true,
      preferences: {
        currency: "USD",
        theme: "dark",
        notifications: {
          email: true,
          priceAlerts: true,
        },
      },
      apiKeys: [
        {
          exchange: "binance",
          apiKey: "demo_binance_key_123",
          secretKey: "demo_binance_secret_456",
          isActive: true,
        },
      ],
    },
    {
      username: "cryptotrader",
      email: "trader@example.com",
      password: "trader123",
      firstName: "John",
      lastName: "Doe",
      role: "user",
      isVerified: true,
      preferences: {
        currency: "USD",
        theme: "light",
        notifications: {
          email: true,
          priceAlerts: false,
        },
      },
      apiKeys: [
        {
          exchange: "coinbase",
          apiKey: "demo_coinbase_key_789",
          secretKey: "demo_coinbase_secret_012",
          isActive: true,
        },
      ],
    },
    {
      username: "bitcoinlover",
      email: "bitcoin@example.com",
      password: "bitcoin123",
      firstName: "Alice",
      lastName: "Smith",
      role: "user",
      isVerified: true,
      preferences: {
        currency: "USD",
        theme: "dark",
        notifications: {
          email: false,
          priceAlerts: true,
        },
      },
    },
  ],
  portfolios: [
    {
      name: "Main Portfolio",
      description: "My primary cryptocurrency investment portfolio",
      currency: "USD",
      holdings: [
        {
          symbol: "BTC",
          name: "Bitcoin",
          quantity: 0.5,
          averageBuyPrice: 45000,
          currentPrice: 52000,
          totalValue: 26000,
          profitLoss: 3500,
          profitLossPercentage: 15.56,
          allocationPercentage: 50,
          lastUpdated: new Date(),
        },
        {
          symbol: "ETH",
          name: "Ethereum",
          quantity: 5,
          averageBuyPrice: 3000,
          currentPrice: 3400,
          totalValue: 17000,
          profitLoss: 2000,
          profitLossPercentage: 13.33,
          allocationPercentage: 32.69,
          lastUpdated: new Date(),
        },
        {
          symbol: "ADA",
          name: "Cardano",
          quantity: 1000,
          averageBuyPrice: 1.2,
          currentPrice: 1.5,
          totalValue: 1500,
          profitLoss: 300,
          profitLossPercentage: 25,
          allocationPercentage: 2.88,
          lastUpdated: new Date(),
        },
      ],
      totalValue: 44500,
      totalProfitLoss: 5800,
      totalProfitLossPercentage: 15.0,
      isActive: true,
    },
    {
      name: "DeFi Portfolio",
      description: "Decentralized finance focused investments",
      currency: "USD",
      holdings: [
        {
          symbol: "UNI",
          name: "Uniswap",
          quantity: 100,
          averageBuyPrice: 25,
          currentPrice: 30,
          totalValue: 3000,
          profitLoss: 500,
          profitLossPercentage: 20,
          allocationPercentage: 60,
          lastUpdated: new Date(),
        },
        {
          symbol: "AAVE",
          name: "Aave",
          quantity: 10,
          averageBuyPrice: 300,
          currentPrice: 350,
          totalValue: 3500,
          profitLoss: 500,
          profitLossPercentage: 16.67,
          allocationPercentage: 70,
          lastUpdated: new Date(),
        },
      ],
      totalValue: 6500,
      totalProfitLoss: 1000,
      totalProfitLossPercentage: 18.18,
      isActive: true,
    },
  ],
  trades: [
    // Bitcoin trades
    {
      symbol: "BTC",
      name: "Bitcoin",
      type: "buy",
      quantity: 0.3,
      price: 45000,
      fees: 15,
      exchange: "binance",
      notes: "Initial Bitcoin investment",
      totalValue: 13515,
      date: new Date("2024-01-15"),
    },
    {
      symbol: "BTC",
      name: "Bitcoin",
      type: "buy",
      quantity: 0.2,
      price: 48000,
      fees: 10,
      exchange: "coinbase",
      notes: "DCA purchase",
      totalValue: 9610,
      date: new Date("2024-02-01"),
    },
    // Ethereum trades
    {
      symbol: "ETH",
      name: "Ethereum",
      type: "buy",
      quantity: 3,
      price: 3000,
      fees: 12,
      exchange: "binance",
      notes: "First ETH purchase",
      totalValue: 9012,
      date: new Date("2024-01-20"),
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      type: "buy",
      quantity: 2,
      price: 3200,
      fees: 8,
      exchange: "kraken",
      notes: "Added more ETH",
      totalValue: 6408,
      date: new Date("2024-02-10"),
    },
    // Cardano trades
    {
      symbol: "ADA",
      name: "Cardano",
      type: "buy",
      quantity: 500,
      price: 1.2,
      fees: 5,
      exchange: "binance",
      notes: "ADA investment",
      totalValue: 605,
      date: new Date("2024-01-25"),
    },
    {
      symbol: "ADA",
      name: "Cardano",
      type: "buy",
      quantity: 500,
      price: 1.3,
      fees: 5,
      exchange: "binance",
      notes: "DCA into ADA",
      totalValue: 655,
      date: new Date("2024-02-05"),
    },
    // DeFi trades
    {
      symbol: "UNI",
      name: "Uniswap",
      type: "buy",
      quantity: 50,
      price: 25,
      fees: 3,
      exchange: "uniswap",
      notes: "DeFi portfolio addition",
      totalValue: 1253,
      date: new Date("2024-02-15"),
    },
    {
      symbol: "UNI",
      name: "Uniswap",
      type: "buy",
      quantity: 50,
      price: 28,
      fees: 3,
      exchange: "uniswap",
      notes: "Added more UNI",
      totalValue: 1403,
      date: new Date("2024-02-20"),
    },
    // Sell example
    {
      symbol: "BTC",
      name: "Bitcoin",
      type: "sell",
      quantity: 0.1,
      price: 55000,
      fees: 8,
      exchange: "coinbase",
      notes: "Taking some profits",
      totalValue: 5492,
      date: new Date("2024-03-01"),
    },
  ],
};

// Seed function
async function seedDatabase() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB successfully");

    // Clear existing data
    console.log("Clearing existing data...");
    await User.deleteMany({});
    await Portfolio.deleteMany({});
    await Trade.deleteMany({});
    console.log("Existing data cleared");

    // Create users
    console.log("Creating users...");
    const createdUsers = [];
    for (const userData of seedData.users) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = new User({
        ...userData,
        password: hashedPassword,
      });
      const savedUser = await user.save();
      createdUsers.push(savedUser);
      console.log(`Created user: ${savedUser.username}`);
    }

    // Create portfolios for users
    console.log("Creating portfolios...");
    const createdPortfolios = [];
    for (let i = 0; i < seedData.portfolios.length; i++) {
      const portfolioData = seedData.portfolios[i];
      const user = createdUsers[i % createdUsers.length];

      const portfolio = new Portfolio({
        ...portfolioData,
        userId: user._id,
      });
      const savedPortfolio = await portfolio.save();
      createdPortfolios.push(savedPortfolio);
      console.log(
        `Created portfolio: ${savedPortfolio.name} for user: ${user.username}`
      );
    }

    // Create trades for users and portfolios
    console.log("Creating trades...");
    for (let i = 0; i < seedData.trades.length; i++) {
      const tradeData = seedData.trades[i];
      const user = createdUsers[i % createdUsers.length];
      const portfolio = createdPortfolios[i % createdPortfolios.length];

      const trade = new Trade({
        ...tradeData,
        userId: user._id,
        portfolioId: portfolio._id,
      });
      await trade.save();
      console.log(
        `Created trade: ${trade.type} ${trade.quantity} ${trade.symbol} for user: ${user.username}`
      );
    }

    console.log("Database seeded successfully!");
    console.log(`Created ${createdUsers.length} users`);
    console.log(`Created ${createdPortfolios.length} portfolios`);
    console.log(`Created ${seedData.trades.length} trades`);
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

// Run seed function
if (require.main === module) {
  seedDatabase();
}

module.exports = seedData;
