import mongoose from "mongoose";

const connectDb = async () => {
  const mongoUrl = process.env.MONGODB_URL;

  if (!mongoUrl) {
    throw new Error("MONGODB_URL is missing. Add it in server/.env");
  }

  try {
    await mongoose.connect(mongoUrl, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log("db connected");
  } catch (error) {
    console.error("db error:", error.message);
    throw error;
  }
};

export default connectDb;
