const axios = require("axios");

class PriceService {
  constructor() {
    this.baseUrls = {
      binance: "https://api.binance.com/api/v3",
      coinbase: "https://api.coinbase.com/v2",
      coingecko: "https://api.coingecko.com/api/v3",
    };
  }

  // Get current price for a symbol
  async getCurrentPrice(symbol, currency = "USD") {
    try {
      // Try Binance first
      const binanceSymbol = `${symbol}USDT`;
      const binanceResponse = await axios.get(
        `${this.baseUrls.binance}/ticker/price?symbol=${binanceSymbol}`
      );

      if (binanceResponse.data && binanceResponse.data.price) {
        return parseFloat(binanceResponse.data.price);
      }
    } catch (error) {
      console.log(`Binance API failed for ${symbol}, trying CoinGecko...`);
    }

    try {
      // Fallback to CoinGecko
      const coingeckoResponse = await axios.get(
        `${
          this.baseUrls.coingecko
        }/simple/price?ids=${symbol.toLowerCase()}&vs_currencies=${currency.toLowerCase()}`
      );

      const data = coingeckoResponse.data;
      if (data && data[symbol.toLowerCase()]) {
        return data[symbol.toLowerCase()][currency.toLowerCase()];
      }
    } catch (error) {
      console.log(`CoinGecko API failed for ${symbol}`);
    }

    // Return a default price if APIs fail
    return 0;
  }

  // Get historical prices
  async getHistoricalPrices(symbol, days = 30) {
    try {
      const response = await axios.get(
        `${this.baseUrls.coingecko}/coins/${symbol.toLowerCase()}/market_chart`,
        {
          params: {
            vs_currency: "usd",
            days: days,
            interval: "daily",
          },
        }
      );

      if (response.data && response.data.prices) {
        return response.data.prices.map(([timestamp, price]) => ({
          date: new Date(timestamp),
          price: price,
        }));
      }
    } catch (error) {
      console.error("Error fetching historical prices:", error);
    }

    return [];
  }

  // Get multiple prices at once
  async getMultiplePrices(symbols, currency = "USD") {
    const prices = {};

    for (const symbol of symbols) {
      try {
        prices[symbol] = await this.getCurrentPrice(symbol, currency);
      } catch (error) {
        console.error(`Error fetching price for ${symbol}:`, error);
        prices[symbol] = 0;
      }
    }

    return prices;
  }

  // Get market data
  async getMarketData(symbol) {
    try {
      const response = await axios.get(
        `${this.baseUrls.coingecko}/coins/markets`,
        {
          params: {
            vs_currency: "usd",
            ids: symbol.toLowerCase(),
            order: "market_cap_desc",
            per_page: 1,
            page: 1,
            sparkline: false,
          },
        }
      );

      if (response.data && response.data.length > 0) {
        const data = response.data[0];
        return {
          symbol: data.symbol.toUpperCase(),
          name: data.name,
          currentPrice: data.current_price,
          marketCap: data.market_cap,
          volume24h: data.total_volume,
          priceChange24h: data.price_change_24h,
          priceChangePercentage24h: data.price_change_percentage_24h,
          image: data.image,
        };
      }
    } catch (error) {
      console.error("Error fetching market data:", error);
    }

    return null;
  }
}

module.exports = new PriceService();
