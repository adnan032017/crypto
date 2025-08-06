const mongoose = require("mongoose");
const User = require("./src/backend/models/User");

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/crypto-trading";

// Test credentials from seed data
const testCredentials = [
  {
    email: "admin@cryptotrading.com",
    password: "admin123",
    username: "admin"
  },
  {
    email: "trader@example.com",
    password: "trader123",
    username: "cryptotrader",
  },
  {
    email: "bitcoin@example.com",
    password: "bitcoin123",
    username: "bitcoinlover",
  },
];

async function verifyLogin() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB successfully");

    // Check if users exist
    console.log("\nChecking database for users...");
    const users = await User.find({});
    console.log(`Found ${users.length} users in database`);

    if (users.length === 0) {
      console.log("❌ No users found! Please run: npm run seed");
      return;
    }

    // Verify each test credential
    console.log("\nVerifying login credentials...");
    for (const cred of testCredentials) {
      const user = await User.findOne({ email: cred.email });
      if (user) {
        const isMatch = await user.comparePassword(cred.password);
        if (isMatch) {
          console.log(`✅ ${cred.username}: Login successful`);
        } else {
          console.log(`❌ ${cred.username}: Password mismatch`);
        }
      } else {
        console.log(`❌ ${cred.username}: User not found`);
      }
    }

    // List all users for reference
    console.log("\nAll users in database:");
    const allUsers = await User.find({}, "username email isVerified");
    allUsers.forEach((user) => {
      console.log(
        `- ${user.username} (${user.email}) - Verified: ${user.isVerified}`
      );
    });
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB");
  }
}

// Run verification
if (require.main === module) {
  verifyLogin();
}

module.exports = verifyLogin;
