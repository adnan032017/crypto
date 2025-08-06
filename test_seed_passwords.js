const bcrypt = require("bcryptjs");

// Test the exact passwords from seed data
const testPasswords = ["admin123", "trader123", "bitcoin123"];

async function testHashing() {
  console.log("Testing bcrypt hashing with seed passwords...");

  for (const password of testPasswords) {
    const hashed = await bcrypt.hash(password, 10);
    const verify = await bcrypt.compare(password, hashed);
    console.log(`Password: ${password}`);
    console.log(`Hash: ${hashed}`);
    console.log(`Verification: ${verify}`);
    console.log("---");
  }
}

testHashing();
