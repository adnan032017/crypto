const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
});

userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);

const hashedPassword = await bcrypt.hash("bitcoin123", 10);
const user = new User({
  email: "bitcoin@example.com",
  password: hashedPassword,
});
await user.save();
