const mongoose = require("mongoose");
const { mongoUri } = require("./env");

const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log("MONGODB CONNECTED SUCCESSFULLY!");
  } catch (error) {
    throw new Error("Database connection failed", { cause: error });
  }
};

module.exports = { connectDB };