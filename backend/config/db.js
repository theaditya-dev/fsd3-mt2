const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;
  const dbName = process.env.DB_NAME || "CampusComplaintDB";

  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI is not defined. Please configure it in backend/.env"
    );
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName,
  });

  console.log(
    `MongoDB connected: ${conn.connection.host} (database: ${conn.connection.name})`
  );
  return conn;
};

module.exports = connectDB;
