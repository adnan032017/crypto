const mongoose = require("mongoose");
const User = require("./src/backend/models/User");

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/crypto-trading";

async function testUserModel() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB successfully");

    // Find the admin user
    const user = await User.findOne({ email: "admin@cryptotrading.com" });
    if (user) {
      console.log("Found admin user");
      console.log("Username:", user.username);
      console.log("Email:", user.email);
      console.log("Password hash:", user.password);

      // Test the comparePassword method
      console.log("\nTesting comparePassword method:");
      const test1 = await user.comparePassword("admin123");
      console.log("admin123:", test1);

      const test2 = await user.comparePassword("wrongpassword");
      console.log("wrongpassword:", test2);

      // Test creating a new user and comparing
      console.log("\nTesting new user creation...");
      const newUser = new User({
        username: "testuser",
        email: "test@example.com",
        password: "test123",
        firstName: "Test",
        lastName: "User",
      });

      await newUser.save();
      console.log("New user created");

      const test3 = await newUser.comparePassword("test123");
      console.log("test123 (new user):", test3);

      const test4 = await newUser.comparePassword("wrong");
      console.log("wrong (new user):", test4);

      // Clean up
      await User.deleteOne({ email: "test@example.com" });
      console.log("Test user cleaned up");
    } else {
      console.log("Admin user not found");
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("\nDisconnected from MongoDB");
  }
}

testUserModel();
