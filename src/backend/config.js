const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/crypto-portfolio',
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-here',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  
  // Exchange API configurations
  exchanges: {
    // binance: {
    //   apiKey: process.env.BINANCE_API_KEY,
    //   secretKey: process.env.BINANCE_SECRET_KEY,
    //   baseUrl: 'https://api.binance.com'
    // },
    coinbase: {
      apiKey: process.env.COINBASE_API_KEY,
      secretKey: process.env.COINBASE_SECRET_KEY,
      passphrase: process.env.COINBASE_PASSPHRASE,
      baseUrl: 'https://api.coinbase.com'
    }
  },
  
  // Rate limiting
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
  },
  
  // CORS configuration
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
  }
};

module.exports = config;
