const axios = require("axios");
const crypto = require("crypto");

class ExchangeService {
  constructor() {
    this.exchanges = {
      binance: {
        baseUrl: "https://api.binance.com",
        endpoints: {
          account: "/api/v3/account",
          order: "/api/v3/order",
          openOrders: "/api/v3/openOrders",
          allOrders: "/api/v3/allOrders",
          myTrades: "/api/v3/myTrades",
          ticker: "/api/v3/ticker/24hr",
        },
      },
      coinbase: {
        baseUrl: "https://api.exchange.coinbase.com",
        endpoints: {
          accounts: "/accounts",
          orders: "/orders",
          fills: "/fills",
          products: "/products",
        },
      },
    };
  }

  // Binance API methods
  async getBinanceAccount(apiKey, secretKey) {
    try {
      const timestamp = Date.now();
      const queryString = `timestamp=${timestamp}`;
      const signature = crypto
        .createHmac("sha256", secretKey)
        .update(queryString)
        .digest("hex");

      const response = await axios.get(
        `${this.exchanges.binance.baseUrl}${this.exchanges.binance.endpoints.account}?${queryString}&signature=${signature}`,
        {
          headers: {
            "X-MBX-APIKEY": apiKey,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Binance API error:", error);
      throw error;
    }
  }

  async placeBinanceOrder(
    apiKey,
    secretKey,
    symbol,
    side,
    type,
    quantity,
    price = null
  ) {
    try {
      const timestamp = Date.now();
      let queryString = `symbol=${symbol}&side=${side}&type=${type}&quantity=${quantity}&timestamp=${timestamp}`;

      if (price && type === "LIMIT") {
        queryString += `&price=${price}`;
      }

      const signature = crypto
        .createHmac("sha256", secretKey)
        .update(queryString)
        .digest("hex");

      const response = await axios.post(
        `${this.exchanges.binance.baseUrl}${this.exchanges.binance.endpoints.order}?${queryString}&signature=${signature}`,
        {},
        {
          headers: {
            "X-MBX-APIKEY": apiKey,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Binance order error:", error);
      throw error;
    }
  }

  async getBinanceTrades(apiKey, secretKey, symbol) {
    try {
      const timestamp = Date.now();
      const queryString = `symbol=${symbol}&timestamp=${timestamp}`;
      const signature = crypto
        .createHmac("sha256", secretKey)
        .update(queryString)
        .digest("hex");

      const response = await axios.get(
        `${this.exchanges.binance.baseUrl}${this.exchanges.binance.endpoints.myTrades}?${queryString}&signature=${signature}`,
        {
          headers: {
            "X-MBX-APIKEY": apiKey,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Binance trades error:", error);
      throw error;
    }
  }

  // Coinbase API methods
  async getCoinbaseAccounts(apiKey, secretKey, passphrase) {
    try {
      const timestamp = Date.now() / 1000;
      const method = "GET";
      const requestPath = this.exchanges.coinbase.endpoints.accounts;
      const body = "";

      const message = timestamp + method + requestPath + body;
      const signature = crypto
        .createHmac("sha256", Buffer.from(secretKey, "base64"))
        .update(message)
        .digest("base64");

      const response = await axios.get(
        `${this.exchanges.coinbase.baseUrl}${requestPath}`,
        {
          headers: {
            "CB-ACCESS-KEY": apiKey,
            "CB-ACCESS-SIGN": signature,
            "CB-ACCESS-TIMESTAMP": timestamp,
            "CB-ACCESS-PASSPHRASE": passphrase,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Coinbase API error:", error);
      throw error;
    }
  }

  async placeCoinbaseOrder(
    apiKey,
    secretKey,
    passphrase,
    productId,
    side,
    type,
    size,
    price = null
  ) {
    try {
      const timestamp = Date.now() / 1000;
      const method = "POST";
      const requestPath = this.exchanges.coinbase.endpoints.orders;

      const orderData = {
        side,
        type,
        product_id: productId,
        size: size.toString(),
      };

      if (type === "limit" && price) {
        orderData.price = price.toString();
      }

      const body = JSON.stringify(orderData);
      const message = timestamp + method + requestPath + body;

      const signature = crypto
        .createHmac("sha256", Buffer.from(secretKey, "base64"))
        .update(message)
        .digest("base64");

      const response = await axios.post(
        `${this.exchanges.coinbase.baseUrl}${requestPath}`,
        orderData,
        {
          headers: {
            "CB-ACCESS-KEY": apiKey,
            "CB-ACCESS-SIGN": signature,
            "CB-ACCESS-TIMESTAMP": timestamp,
            "CB-ACCESS-PASSPHRASE": passphrase,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Coinbase order error:", error);
      throw error;
    }
  }

  // Generic method to sync trades from exchanges
  async syncTradesFromExchange(
    userId,
    exchange,
    apiKey,
    secretKey,
    passphrase = null
  ) {
    try {
      let trades = [];

      switch (exchange) {
        case "binance":
          // Get all symbols from user's portfolio
          const symbols = ["BTCUSDT", "ETHUSDT", "ADAUSDT"]; // This should be dynamic

          for (const symbol of symbols) {
            const binanceTrades = await this.getBinanceTrades(
              apiKey,
              secretKey,
              symbol
            );
            trades = trades.concat(
              binanceTrades.map((trade) => ({
                symbol: trade.symbol.replace("USDT", ""),
                name: trade.symbol.replace("USDT", ""),
                type: trade.isBuyer ? "buy" : "sell",
                quantity: parseFloat(trade.qty),
                price: parseFloat(trade.price),
                fees: parseFloat(trade.commission),
                date: new Date(trade.time),
                exchange: "binance",
                orderId: trade.orderId,
              }))
            );
          }
          break;

        case "coinbase":
          const coinbaseAccounts = await this.getCoinbaseAccounts(
            apiKey,
            secretKey,
            passphrase
          );
          // Process Coinbase trades
          break;

        default:
          throw new Error("Unsupported exchange");
      }

      return trades;
    } catch (error) {
      console.error("Sync trades error:", error);
      throw error;
    }
  }
}

module.exports = new ExchangeService();
