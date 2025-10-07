const mongoose = require("mongoose");

async function connect() {
  const dbUri = process.env.MONGO_URI;
  try {
    await mongoose.connect(dbUri);
    console.log("Database connection successful");
  } catch (error) {
    console.error("Database connection error:", error);
    process.exit(1);
  }
}
module.exports = { connect };
