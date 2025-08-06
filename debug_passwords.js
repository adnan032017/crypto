const mongoose = require("mongoose");
const User = require("./src/backend/models/User");
const bcrypt = require("bcryptjs");

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/crypto-trading";

// Test credentials from seed data
const testCredentials = [
  { email: "admin@cryptotrading.com", password: "admin123", username: "admin" },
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

async function debugPasswords() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB successfully");

    // Check actual password hashes
    console.log("\nChecking actual password hashes...");
    for (const cred of testCredentials) {
      const user = await User.findOne({ email: cred.email });
      if (user) {
        console.log(`\nUser: ${cred.username}`);
        console.log(`Email: ${user.email}`);
        console.log(`Stored password hash: ${user.password}`);
        console.log(`Expected password: ${cred.password}`);

        // Test the comparison
        const isMatch = await user.comparePassword(cred.password);
        console.log(`Password match: ${isMatch}`);

        // Test with bcrypt directly
        const directMatch = await bcrypt.compare(cred.password, user.password);
        console.log(`Direct bcrypt compare: ${directMatch}`);

        // Test with wrong password
        const wrongMatch = await bcrypt.compare("wrongpassword", user.password);
        console.log(`Wrong password test: ${wrongMatch}`);
      }
    }

    // Test creating a new user with the same password
    console.log("\nTesting password hashing...");
    const testPassword = "test123";
    const hashed = await bcrypt.hash(testPassword, 10);
    console.log(`Plain: ${testPassword}`);
    console.log(`Hashed: ${hashed}`);

    const verify = await bcrypt.compare(testPassword, hashed);
    console.log(`Verification: ${verify}`);
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB");
  }
}

debugPasswords();
