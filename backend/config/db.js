import mongoose from "mongoose";

// Enable helpful settings for local development
mongoose.set("strictQuery", true);
if (process.env.NODE_ENV === "development") {
  mongoose.set("debug", true); // Log all Mongo queries
}

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }

    await mongoose.connect(uri);

    const { host, name, port } = mongoose.connection;
    console.log(`MongoDB Connected Successfully -> ${host}:${port}/${name}`);

    // Connection event listeners for better diagnostics
    mongoose.connection.on("error", (err) => {
      console.error("MongoDB connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected");
    });

    mongoose.connection.on("reconnected", () => {
      console.log("MongoDB reconnected");
    });
  } catch (error) {
    console.error("MongoDB Connection Failed:", error?.message || error);
    throw error;
  }
};

export default connectDB;
