const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500,
  },
  holdings: [
    {
      symbol: {
        type: String,
        required: true,
        uppercase: true,
      },
      name: {
        type: String,
        required: true,
      },
      quantity: {
        type: Number,
        required: true,
        min: 0,
      },
      averageBuyPrice: {
        type: Number,
        required: true,
        min: 0,
      },
      currentPrice: {
        type: Number,
        required: true,
        min: 0,
      },
      totalValue: {
        type: Number,
        required: true,
        min: 0,
      },
      profitLoss: {
        type: Number,
        default: 0,
      },
      profitLossPercentage: {
        type: Number,
        default: 0,
      },
      allocationPercentage: {
        type: Number,
        default: 0,
      },
      lastUpdated: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  totalValue: {
    type: Number,
    default: 0,
  },
  totalProfitLoss: {
    type: Number,
    default: 0,
  },
  totalProfitLossPercentage: {
    type: Number,
    default: 0,
  },
  currency: {
    type: String,
    default: "USD",
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update updatedAt on save
portfolioSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Portfolio", portfolioSchema);
