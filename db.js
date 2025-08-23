import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const MONGO_URI = "your_mongodb_connection_string_here"; // Replace with your actual MongoDB URI
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
