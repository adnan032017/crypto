// const mongoose = require("mongoose");

// const tradeSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true,
//   },
//   portfolioId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Portfolio",
//     required: true,
//   },
//   symbol: {
//     type: String,
//     required: true,
//     uppercase: true,
//   },
//   name: {
//     type: String,
//     required: true,
//   },
//   type: {
//     type: String,
//     enum: ["buy", "sell"],
//     required: true,
//   },
//   quantity: {
//     type: Number,
//     required: true,
//   },
//   price: {
//     type: Number,
//     required: true,
//   },
//   fees: {
//     type: Number,
//     default: 0,
//   },
//   date: {
//     type: Date,
//     default: Date.now,
//   },
//   notes: {
//     type: String,
//   },
//   exchange: {
//     type: String,
//     enum: ["manual", "binance", "coinbase", "kraken"],
//     lowercase: true,
//     required: true,
//   },
//   totalValue: {
//     type: Number,
//     required: true,
//   },
// });

// module.exports = mongoose.model("Trade", tradeSchema);

const mongoose = require("mongoose");

const tradeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  portfolioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Portfolio",
    required: true,
  },
  symbol: {
    type: String,
    required: true,
    uppercase: true,
  },
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ["buy", "sell"],
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  fees: {
    type: Number,
    default: 0,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  notes: {
    type: String,
  },
  exchange: {
    type: String,
    enum: ["manual", "binance", "coinbase", "kraken", "uniswap"], // ✅ updated
    lowercase: true,
    required: true,
  },
  totalValue: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model("Trade", tradeSchema);
